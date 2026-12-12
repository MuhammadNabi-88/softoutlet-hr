import { createContext, useContext, useState, type ReactNode } from 'react';
import { SEED_MESSAGES, type Message } from '../data/seed';

interface InboxState {
  messages: Message[];
  unread: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
}

const Ctx = createContext<InboxState | null>(null);

export function InboxProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);
  const value: InboxState = {
    messages,
    unread: messages.filter((m) => !m.read).length,
    markRead: (id) => setMessages((all) => all.map((m) => (m.id === id ? { ...m, read: true } : m))),
    markAllRead: () => setMessages((all) => all.map((m) => ({ ...m, read: true }))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useInbox(): InboxState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useInbox muss innerhalb von InboxProvider verwendet werden.');
  return v;
}
