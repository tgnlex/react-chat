import type { ChatMessage } from '../types/chat';
import { useEffect, useRef } from 'react';

interface MessageListProps {
  messages: ChatMessage[];
}

function MessageList(props: MessageListProps) {
  const { messages } = props;
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages])

  return (
    <div className="message-list">
        {messages.map((msg) =>
          msg.isSystem ? (
            <div key={msg.id} className="system-message">
              <span className="system-message-text">{msg.text}</span>
              <small className="system-message-time">{msg.time}</small>
            </div>
          ) : (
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
