"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { env } from "@/constants/env";
import { useAuth } from "@/providers/auth-provider";
import { startDemoRealtimeSimulator } from "@/services/realtime/demo-realtime-simulator";
import {
  parseRealtimeEventPayload,
  REALTIME_EVENTS,
  type RealtimeConnectionStatus,
  type RealtimeEventName,
  type RealtimeEventPayload,
} from "@/services/realtime/realtime-events";
import { handleRealtimeEvent } from "@/services/realtime/realtime-handlers";
import {
  connectSocket,
  disconnectSocket,
  getActiveSocket,
} from "@/services/realtime/socket-client";

const REALTIME_SOCKET_EVENT = "realtime:event";

type RealtimeContextValue = {
  isConnected: boolean;
  connectionStatus: RealtimeConnectionStatus;
  isFallbackMode: boolean;
  canReconnect: boolean;
  reconnect: () => void;
};

const RealtimeContext = createContext<RealtimeContextValue | null>(null);

function isDevelopmentEnvironment(): boolean {
  return process.env.NODE_ENV === "development";
}

function shouldSimulateRealtimeEvents(isDemoMode: boolean, isFallbackMode: boolean): boolean {
  if (isDemoMode) return true;
  return isDevelopmentEnvironment() && isFallbackMode;
}

function attachSocketListeners(onPayload: (payload: RealtimeEventPayload) => void): () => void {
  const socket = getActiveSocket();
  if (!socket) return () => undefined;

  const handleNamedEvent = (eventName: RealtimeEventName) => (data: unknown) => {
    const parsed =
      parseRealtimeEventPayload(data) ??
      parseRealtimeEventPayload({ event: eventName, data: data as Record<string, unknown> });

    if (parsed) onPayload(parsed);
  };

  const handleEnvelope = (raw: unknown) => {
    const parsed = parseRealtimeEventPayload(raw);
    if (parsed) onPayload(parsed);
  };

  socket.on(REALTIME_SOCKET_EVENT, handleEnvelope);

  const namedHandlers = Object.values(REALTIME_EVENTS).map((eventName) => {
    const handler = handleNamedEvent(eventName);
    socket.on(eventName, handler);
    return { eventName, handler };
  });

  return () => {
    socket.off(REALTIME_SOCKET_EVENT, handleEnvelope);
    for (const { eventName, handler } of namedHandlers) {
      socket.off(eventName, handler);
    }
  };
}

export function RealtimeProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const { user, isInitializing, tokens, isDemoMode } = useAuth();
  const [socketStatus, setSocketStatus] = useState<RealtimeConnectionStatus>("offline");

  const detachListenersRef = useRef<(() => void) | null>(null);
  const stopSimulatorRef = useRef<(() => void) | null>(null);

  const isAuthenticated = Boolean(user) && !isInitializing;

  const connectionStatus = useMemo((): RealtimeConnectionStatus => {
    if (!env.isWsUrlConfigured) return "disabled";
    if (!isAuthenticated) return "offline";
    return socketStatus;
  }, [isAuthenticated, socketStatus]);

  const isFallbackMode = !env.isWsUrlConfigured || connectionStatus !== "online";
  const canReconnect = env.isWsUrlConfigured && connectionStatus === "offline";

  const dispatchEvent = useCallback(
    (payload: RealtimeEventPayload) => {
      handleRealtimeEvent(queryClient, payload);
    },
    [queryClient],
  );

  const teardownSocket = useCallback(() => {
    detachListenersRef.current?.();
    detachListenersRef.current = null;
    disconnectSocket();
  }, []);

  const connect = useCallback(() => {
    if (!env.isWsUrlConfigured || !isAuthenticated) {
      return;
    }

    const token = tokens?.accessToken;
    if (!token) {
      return;
    }

    const socket = connectSocket({
      url: env.wsUrl,
      auth: { token },
    });

    detachListenersRef.current?.();
    detachListenersRef.current = attachSocketListeners(dispatchEvent);

    const handleConnect = () => setSocketStatus("online");
    const handleDisconnect = () => setSocketStatus("offline");
    const handleReconnectAttempt = () => setSocketStatus("reconnecting");
    const handleConnectError = () => setSocketStatus("offline");

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("reconnect_attempt", handleReconnectAttempt);
    socket.on("connect_error", handleConnectError);

    if (socket.connected) {
      handleConnect();
    } else {
      void Promise.resolve().then(() => setSocketStatus("reconnecting"));
      socket.connect();
    }
  }, [dispatchEvent, isAuthenticated, tokens?.accessToken]);

  const reconnect = useCallback(() => {
    if (!env.isWsUrlConfigured) return;

    teardownSocket();
    connect();
  }, [connect, teardownSocket]);

  useEffect(() => {
    if (!isAuthenticated || !env.isWsUrlConfigured) {
      teardownSocket();
      return;
    }

    connect();

    return () => {
      teardownSocket();
    };
  }, [connect, isAuthenticated, teardownSocket]);

  useEffect(() => {
    stopSimulatorRef.current?.();
    stopSimulatorRef.current = null;

    if (!isAuthenticated) return;

    if (!shouldSimulateRealtimeEvents(isDemoMode, isFallbackMode)) return;

    stopSimulatorRef.current = startDemoRealtimeSimulator(dispatchEvent);

    return () => {
      stopSimulatorRef.current?.();
      stopSimulatorRef.current = null;
    };
  }, [dispatchEvent, isAuthenticated, isDemoMode, isFallbackMode]);

  const value = useMemo<RealtimeContextValue>(
    () => ({
      isConnected: connectionStatus === "online",
      connectionStatus,
      isFallbackMode,
      canReconnect,
      reconnect,
    }),
    [canReconnect, connectionStatus, isFallbackMode, reconnect],
  );

  return <RealtimeContext.Provider value={value}>{children}</RealtimeContext.Provider>;
}

export function useRealtimeContext(): RealtimeContextValue {
  const context = useContext(RealtimeContext);

  if (!context) {
    throw new Error("useRealtimeContext deve ser usado dentro de RealtimeProvider.");
  }

  return context;
}
