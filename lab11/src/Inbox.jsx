import { useState } from 'react';
import { INBOX } from './data.js';

export default function Inbox() {
  const [messages, setMessages] = useState(INBOX);
  const [deleted, setDeleted] = useState(null);

  function handleDelete(id) {
    const index = messages.findIndex((message) => message.id === id);
    setDeleted({ message: messages[index], index });
    setMessages(messages.filter((message) => message.id !== id));
  }

  function handleUndo() {
    const restored = [...messages];
    restored.splice(deleted.index, 0, deleted.message);
    setMessages(restored);
    setDeleted(null);
  }

  return (
    <div className="stack">
      <ul className="inbox">
        {messages.map((message) => (
          <li key={message.id}>
            <div><strong>{message.from}</strong><span>{message.subject}</span></div>
            <button type="button" className="icon" aria-label={`Delete ${message.subject}`}
              onClick={() => handleDelete(message.id)}>🗑</button>
          </li>
        ))}
      </ul>
      <div className="undo-row">
        <p className="status" role="status">{deleted ? 'Message deleted' : ''}</p>
        {deleted && <button type="button" onClick={handleUndo}>Undo</button>}
      </div>
    </div>
  );
}
