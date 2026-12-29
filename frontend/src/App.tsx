import type { ChatMessage } from './types/chat';
import { useState, useEffect, type FormEvent } from 'react';
import { socket } from './lib/socket';
import JoinForm from './components/JoinForm'
import MessageList from './components/MessageList';
import MessageForm from './components/MessageForm';


export default function App() {
  const [username, setUsername] = useState<string>('');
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
  

  const sendMessage = (text: string) => {
    const payload: ChatMesage = {
      id: Date.now(),
      author: username,
      text: text,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    };

    socket.emit('send_message', payload);
  };

  if (!username) {
    return (<JoinForm onJoin={setUsername} />)
  }

  return (
    <div className="chat">
      <h2>Room Chat ({username})</h2>
      <MessageList messages={chatLog} />
      <MessageForm onSendMessage={sendMessage} />
    </div>
  )
}
