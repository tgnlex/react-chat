import { useState, type FormEvent } from 'react';

interface MessageFormProps {
  onSendMessage: (text: string) => void;
}

function MessageForm({ onSendMessage }: MessageFormProps) {
  const [text, setText] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setText('');
  };
  return (
    <form onSubmit={handleSubmit} className="message-form">
        <input className="message-input" placeholder="Type a message.." value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Send</button>
    </form>
  )
}

export default MessageForm;
