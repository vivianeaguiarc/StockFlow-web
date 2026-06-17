import type { RealtimeConnectionStatus } from "@/services/realtime/realtime-events";

export function useRealtime() {
  return {
    isConnected: true,
    connectionStatus: "online" as RealtimeConnectionStatus,
    isFallbackMode: true,
    canReconnect: false,
    reconnect: () => {},
  };
}
