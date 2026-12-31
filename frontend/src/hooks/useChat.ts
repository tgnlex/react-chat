import { useState, useEffect } from 'react';
import { socket } from '../lib/socket';
import { DEFAULT_ROOMS } from '../lib/constants';
import { normalizeRoomName, formatTimestamp } from '../utils/format';
import type { ChatMessage } from '../types/chat';

function useChat() {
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

  const joinRoom = (name: string) => {
    socket.emit('join_room', { room: currentRoom, username: name }, (response) => {
      if (response.ok) {
        setJoinError('');
        setUsername(name);
      } else {
        setJoinError(response.error || 'Unable to join chat.');
      }
    });
  }
  
  const changeRoom = (newRoom: string) => {
    if (newRoom === currentRoom) return;
    socket.emit('leave_room', currentRoom);
    socket.emit('join_room', { room: newRoom, username });
    setCurrentRoom(newRoom);
  }

  const createRoom = (roomName: string, onSuccess: () => void, onError: (msg: string) => void) => {
    const normalized = normalizeRoomName(roomName);
    socket.emit('create_room', normalized, (response) => {
      if (response.ok) {
        onSuccess();
        changeRoom(normalized);
      } else {
        onError(response.error || 'Could not create room');
      }
    });
  }

  const sendMessage = (text: string) => {
    const payload: ChatMessage = {
      id: Date.now(),
      room: currentRoom,
      author: username,
      text: text,
      time: formatTimestamp()
    };

    socket.emit('send_message', payload);
  };
  const setTyping = (isTyping: boolean) => {
    socket.emit(isTyping ? 'typing': 'stop_typing', {
      room: currentRoom,
      username: username
    });
  };
const leaveRoom = () => {
    socket.emit('leave_room', currentRoom);
    setUsername('');
    setCurrentRoom('general');
    setJoinError('');
  };
  return {
    username,
    currentRoom,
    rooms,
    joinError,
    messages: messagesByRoom[currentRoom] || [],
    users: usersByRoom[currentRoom] || [],
    typingUsers: typingUsersByRoom[currentRoom] || [],
    joinRoom,
    changeRoom,
    createRoom,
    sendMessage,
    setTyping,
    leaveRoom,
  };
}

export default useChat;
