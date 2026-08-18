"use client";

import type agoraChat from "agora-chat";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ChatConnection = InstanceType<typeof agoraChat.connection>;

export type ChatState =
  | "idle"
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

interface ChatContextValue {
  state: ChatState;
  error: string | null;
  connect: (user: string, password?: string, accessToken?: string) => Promise<void>;
  disconnect: () => void;
  sendTextMessage: (to: string, text: string) => Promise<unknown>;
  onMessage: (listener: (message: unknown) => void) => () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const connectionRef = useRef<ChatConnection | null>(null);
  const listenersRef = useRef<Set<(message: unknown) => void>>(new Set());
  const [state, setState] = useState<ChatState>("idle");
  const [error, setError] = useState<string | null>(null);

  const getConnection = useCallback(async () => {
    const existing = connectionRef.current;
    if (existing) return existing;

    const agoraChat = (await import("agora-chat")).default;
    const connection = new agoraChat.connection({
      appId: process.env.NEXT_PUBLIC_AGORA_APP_ID ?? "",
    });
    connection.listen({
      onOpened: () => {
        setState("connected");
        setError(null);
      },
      onClosed: () => setState("disconnected"),
      onError: (err: unknown) => {
        setState("error");
        setError(err instanceof Error ? err.message : String(err));
      },
      onTextMessage: (message: unknown) => {
        listenersRef.current.forEach((listener) => listener(message));
      },
    });
    connectionRef.current = connection;
    return connection;
  }, []);

  const connect = useCallback(
    async (user: string, password?: string, accessToken?: string) => {
      const connection = await getConnection();
      setState("connecting");
      setError(null);
      await connection.open(
        accessToken ? { user, accessToken } : { user, pwd: password },
      );
    },
    [getConnection],
  );

  const disconnect = useCallback(() => {
    connectionRef.current?.close();
    setState("disconnected");
  }, []);

  const sendTextMessage = useCallback(
    async (to: string, text: string) => {
      const connection = await getConnection();
      const agoraChat = (await import("agora-chat")).default;
      return connection.send(
        agoraChat.message.create({
          type: "txt",
          to,
          msg: text,
          chatType: "singleChat",
        }),
      );
    },
    [getConnection],
  );

  const onMessage = useCallback((listener: (message: unknown) => void) => {
    listenersRef.current.add(listener);
    return () => listenersRef.current.delete(listener);
  }, []);

  useEffect(() => {
    return () => {
      connectionRef.current?.close();
      connectionRef.current = null;
    };
  }, []);

  return (
    <ChatContext.Provider
      value={{
        state,
        error,
        connect,
        disconnect,
        sendTextMessage,
        onMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}