import React, { createContext, useContext, useMemo, useState } from "react";

export type NotificationKind = "success" | "error" | "info";

interface Notification {
  id: number;
  message: string;
  kind: NotificationKind;
}

interface NotificationContextValue {
  notify: (message: string, kind?: NotificationKind) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

type NotificationProviderProps = React.PropsWithChildren;

export const NotificationProvider = ({ children }: NotificationProviderProps) => {
  const [messages, setMessages] = useState<Notification[]>([]);

  const value = useMemo<NotificationContextValue>(
    () => ({
      notify: (message: string, kind: NotificationKind = "info") => {
        const id = Date.now();
        setMessages((prev: Notification[]) => [...prev, { id, message, kind }]);
        setTimeout(
          () => setMessages((prev: Notification[]) => prev.filter((msg) => msg.id !== id)),
          4000
        );
      }
    }),
    []
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="toast-host">
        {messages.map((msg: Notification) => (
          <div key={msg.id} className={`toast ${msg.kind}`}>
            {msg.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = (): NotificationContextValue => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return ctx;
};
