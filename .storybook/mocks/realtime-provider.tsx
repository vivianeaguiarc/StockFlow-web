import type { PropsWithChildren } from "react";

import type { RealtimeConnectionStatus } from "@/services/realtime/realtime-events";

const storybookRealtimeState = {
  isConnected: true,
  connectionStatus: "online" as RealtimeConnectionStatus,
  isFallbackMode: true,
  canReconnect: false,
  reconnect: () => {},
};

export function RealtimeProvider({ children }: PropsWithChildren) {
  return children;
}

export function useRealtimeContext() {
  return storybookRealtimeState;
}
