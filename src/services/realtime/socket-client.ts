import { io, type Socket } from "socket.io-client";

export type SocketAuth = {
  token: string;
};

type ConnectSocketOptions = {
  url: string;
  auth: SocketAuth;
};

let activeSocket: Socket | null = null;
let activeSocketKey = "";

function buildSocketKey(url: string, token: string): string {
  return `${url}::${token}`;
}

export function connectSocket({ url, auth }: ConnectSocketOptions): Socket {
  const socketKey = buildSocketKey(url, auth.token);

  if (activeSocket && activeSocketKey === socketKey) {
    if (!activeSocket.connected && !activeSocket.active) {
      activeSocket.connect();
    }

    return activeSocket;
  }

  disconnectSocket();

  const socket = io(url, {
    auth,
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 8,
    reconnectionDelay: 1_500,
    reconnectionDelayMax: 10_000,
    timeout: 8_000,
    transports: ["websocket", "polling"],
  });

  activeSocket = socket;
  activeSocketKey = socketKey;

  return socket;
}

export function getActiveSocket(): Socket | null {
  return activeSocket;
}

export function disconnectSocket(): void {
  if (!activeSocket) return;

  activeSocket.removeAllListeners();
  activeSocket.disconnect();
  activeSocket = null;
  activeSocketKey = "";
}
