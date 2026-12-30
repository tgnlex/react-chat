import type { ChatMessage } from './types/chat';
import { useState, useEffect, type FormEvent } from 'react';
import { socket } from './lib/socket';
import { DEFAULT_ROOMS } from './lib/constants';
import { formatTypingText } from './utils/format';
import JoinForm from './components/JoinForm'
import MessageList from './components/MessageList';
import MessageForm from './components/MessageForm';
import RoomSelector from './components/RoomSelector';
import UserList from './components/UserList';

export default function App() {
  const [username, setUsername] = useState<string>('');
  const [currentRoom, setCurrentRoom] = useState<string>('general');
  const [messagesByRoom, setMessagesByRoom] = useState<Record<string, ChatMessage[]>>({});
  const [usersByRoom, setUsersByRoom] = useState<Record<string, string[]>>({});
  const [typingUsersByRoom, setTypingUsersByRoom] = useState<Record<string, string[]>>({});
  const [joinError, setJoinError] = useState<string>('');
  const [rooms, setRooms] = useState<string[]>(DEFAULT_ROOMS);

  useEffect(() => {
    const handleReceive = (data: ChatMessage) => {
      setMessagesByRoom((prev) => ({ ...prev, [data.room]: [...(prev[data.room] || []), data],}));
    };

    const handleHistory = ({room, messages}: {room: string, messages: ChatMessage[]}) => {
      setMessagesByRoom((prev) => ({...prev, [room]: messages }));
    }
    
    const handleUsers = ({ room, users}: { room: string; users: string[]}) => {
      setUsersByRoom((prev) => ({ ...prev, [room]: users}));
    }
    const handleUserTyping = ({ room, username: typingUser}: { room: string, username: string}) => {
      setTypingUsersByRoom((prev) => {
        const existing = prev[room] || [];
        if (existing.includes(typingUser)) return prev;
        return { ...prev, [room]: [...existing, typingUser] };
      });
    };

    const handleUserStopTyping = ({ room, username: typingUser}: { room: string; username: string }) => {
      setTypingUsersByRoom((prev) => ({
        ...prev,
        [room]: (prev[room] || []).filter((u) => u !== typingUser),
      }));
    };
    const handleRoomList = (updatedRooms: string[]) => {
      setRooms(updatedRooms);
    }

    socket.on('user_typing', handleUserTyping);
    socket.on('user_stop_typing', handleUserStopTyping);
    socket.on('receive_message', handleReceive);
    socket.on('room_history', handleHistory);
    socket.on('room_users', handleUsers);
    socket.on('room_list', handleRoomList);
    return () => {
      socket.off('user_typing', handleUserTyping);
      socket.off('user_stop_typing', handleUserStopTyping);
      socket.off('receive_message', handleReceive);
      socket.off('room_history', handleHistory);
      socket.off('room_users', handleUsers);
      socket.off('room_list', handleRoomList);
    };
  }, []);

  const handleTypingChange = (isTyping: boolean) => {
    socket.emit(isTyping ? 'typing': 'stop_typing', {
      room: currentRoom,
      username: username
    });
  };

  const handleJoin = (name: string) => {
    socket.emit('join_room', { room: currentRoom, username: name }, (response) => {
      if (response.ok) {
        setJoinError('');
        setUsername(name);
      } else {
        setJoinError(response.error || 'Unable to join chat.');
      }
    });
  }

  const handleRoomChange = (newRoom: string) => {
    if (newRoom === currentRoom) return;
    socket.emit('leave_room', currentRoom);
    socket.emit('join_room', { room: newRoom, username });
    setCurrentRoom(newRoom);
  }

  const handleCreateRoom = (roomName: string, onSuccess: () => void, onError: (msg: string) => void) => {
    const normalized = roomName.trim().toLowerCase().replace(/^#+/, '').replace(/\s+/g, '-');

    socket.emit('create_room', normalized, (response) => {
      if (response.ok) {
        onSuccess();
        handleRoomChange(normalized);
      } else {
        onError(response.error || 'Could not create room');
      }
    });
  }
  const handleLeave = () => {
    socket.emit('leave_room', currentRoom);
    setUsername('');
    setCurrentRoom('general');
    setJoinError('');
  };

  const sendMessage = (text: string) => {
    const payload: ChatMessage = {
      id: Date.now(),
      room: currentRoom,
      author: username,
      text: text,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    };

    socket.emit('send_message', payload);
  };

  if (!username) {
    return (<JoinForm onJoin={handleJoin} error={joinError} />)
  }

  const currentMessages = messagesByRoom[currentRoom] || [];
  const currentUsers = usersByRoom[currentRoom] || [];
  const typingUsers = typingUsersByRoom[currentRoom] || [];
  return (
    <div className="chat-container">
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <h2>Channels</h2>
        </div>
        <RoomSelector currentRoom={currentRoom} rooms={rooms} onSelectRoom={handleRoomChange} onCreateRoom={handleCreateRoom} />
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <h2>#{currentRoom} ({username})</h2>
          <button type="button" className="leave-button" onClick={handleLeave}>
            Logout
          </button>
        </header>
        <MessageList messages={currentMessages} />
        <div className="typing-indicator">{formatTypingText(typingUsers)}</div>
        <MessageForm onSendMessage={sendMessage} onTypingChange={handleTypingChange} />
      </main>
      <UserList users={currentUsers} currentUser={username} />
    </div>
  )
}
