import { useState, useEffect, type FormEvent } from 'react';
import { socket } from './lib/socket.ts';




export default function App() {
  const [username, setUsername] = useState<string>('');
  const [joined, setJoined] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const handleReceive = (data: ChatMessage) => {
      setChatLog((prev) => [...prev, data]);
    };
    socket.on('receive_message', handleReceive);
    return () => {
      socket.off('receive_message', handleReceive);
    };
  }, []);
  
  const joinChat = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (username.trim()) setJoined(true);
  }

  const sendMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim()) return;

    const payload: ChatMesage = {
      id: Date.now(),
      author: username,
      text: message,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    };

    socket.emit('send_message', payload);
    setMessage('')
  };

  if (!joined) {
    return (
      <form onSubmit={joinChat} className="join-form">
        <h2>Join Chat</h2>
        <input placeholder="Enter your name..." value={username} onChange={(e) => setUsername(e.target.value)} />
        <button type="submit">Join</button>
      </form>
    );
  }

  return (
    <div className="chat">
      <h2>Room Chat ({username})</h2>
      <div className="chat-logs">
        {chatLog.map((msg) => (
          <div key={msg.id} className="message">
            <strong className="message-author">{msg.author}</strong> <small className="message-time">{msg.time}</small>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="message-form">
        <input className="message-input" placeholder="Type a message.." value={message} onChange={(e) => setMessage(e.target.value)} />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}
