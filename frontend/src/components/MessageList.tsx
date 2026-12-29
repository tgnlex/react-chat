import type { ChatMessage } from '../types/chat';

interface MessageListProps {
  messages: ChatMessage[];
}

function MessageList({ messages }: MessageListProps) {
  return (
    <div className="message-list">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <strong className="message-author">{msg.author}</strong> <small className="message-time">{msg.time}</small>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
    </div>
  )
}

export default MessageList;
