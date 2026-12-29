import type { ChatMessage } from '../types/chat';
import { useEffect, useRef } from 'react';

interface MessageListProps {
  messages: ChatMessage[];
}

function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages])

  return (
    <div className="message-list">
        {messages.map((msg) => (
          <div key={msg.id} className="message-item">
            <strong className="message-author">{msg.author}</strong> <small className="message-time">{msg.time}</small>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
        <div ref={bottomRef}></div>
    </div>
  )
}

export default MessageList;
