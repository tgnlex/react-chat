import type { ChatMessage } from './types/chat';
import { useState, useEffect, type FormEvent } from 'react';
import { socket } from './lib/socket';
import { DEFAULT_ROOMS } from './lib/constants';
import JoinForm from './components/JoinForm'
import MessageList from './components/MessageList';
import MessageForm from './components/MessageForm';
import RoomSelector from './components/RoomSelector';


export default function App() {
  const [username, setUsername] = useState<string>('');
  const [currentRoom, setCurrentRoom] = useState<string>('general');
  const [messagesByRoom, setMessagesByRoom] = useState<Record<string, ChatMessage[]>>({});
  

  useEffect(() => {
    const handleReceive = (data: ChatMessage) => {
      setMessagesByRoom((prev) => ({ ...prev, [data.room]: [...(prev[data.room] || []), data],}));
    };

    const handleHistory = ({room, messages}: {room: string, messages: ChatMessage[]}) => {
      setMessagesByRoom((prev) => ({...prev, [room]: messages }));
    }

    socket.on('receive_message', handleReceive);
    socket.on('room_history', handleHistory);
    return () => {
      socket.off('receive_message', handleReceive);
      socket.off('room_history', handleHistory);
    };
  }, []);
  
  const handleJoin = (name: string) => {
    setUsername(name);
    socket.emit('join_room', currentRoom);
  }

  const handleRoomChange = (newRoom: string) => {
    if (newRoom === currentRoom) return;
    socket.emit('leave_room', currentRoom);
    socket.emit('join_room', currentRoom);
    setCurrentRoom(newRoom);
  }

  const sendMessage = (text: string) => {
    const payload: ChatMesage = {
      id: Date.now(),
      room: currentRoom,
      author: username,
      text: text,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    };

    socket.emit('send_message', payload);
  };

  if (!username) {
    return (<JoinForm onJoin={handleJoin} />)
  }
  const currentMessages = messagesByRoom[currentRoom] || [];
  return (
    <div className="chat-container">
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <h2>Channels</h2>
        </div>
        <RoomSelector currentRoom={currentRoom} rooms={DEFAULT_ROOMS} onSelectRoom={handleRoomChange} />
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <h2>#{currentRoom} ({username})</h2>
        </header>
        <MessageList messages={currentMessages} />
        <MessageForm onSendMessage={sendMessage} />
      </main>
    </div>
  )
}
