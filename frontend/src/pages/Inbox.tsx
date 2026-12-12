import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useInbox } from '../context/InboxContext';

export default function Inbox() {
  const { messages, unread, markRead, markAllRead } = useInbox();
  const [selectedId, setSelectedId] = useState<number | null>(messages[0]?.id ?? null);
  const selected = messages.find((m) => m.id === selectedId) ?? null;

  const open = (id: number) => {
    setSelectedId(id);
    markRead(id);
  };

  return (
    <>
      <PageHeader title="Posteingang" subtitle={unread ? `${unread} ungelesene Mitteilungen` : 'Alles gelesen.'}>
        <button className="btn btn-ghost" onClick={markAllRead} disabled={!unread}>Alle als gelesen markieren</button>
      </PageHeader>
      <div className="mail">
        <ul className="mail-list" aria-label="Mitteilungen">
          {messages.map((m) => (
            <li key={m.id}>
              <button className={`mail-item${m.id === selectedId ? ' selected' : ''}${m.read ? '' : ' unread'}`} onClick={() => open(m.id)}>
                <i aria-hidden="true" />
                <span><b>{m.title}</b><small>{m.from}, {m.time}</small></span>
              </button>
            </li>
          ))}
        </ul>
        <article className="panel mail-view">
          {selected ? (
            <>
              <h2>{selected.title}</h2>
              <p className="muted small">Von {selected.from}, {selected.time}</p>
              <p className="mail-body">{selected.body}</p>
            </>
          ) : (
            <p className="empty">Wähle links eine Mitteilung aus.</p>
          )}
        </article>
      </div>
    </>
  );
}
