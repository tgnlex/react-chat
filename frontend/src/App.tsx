import { formatTypingText } from './utils/format'; 
import useTheme from './hooks/useTheme';
import useChat from './hooks/useChat';
import JoinForm from './components/JoinForm'
import ChatHeader from './components/ChatHeader';
import ChatSidebar from './components/ChatSidebar';
import MessageList from './components/MessageList';
import MessageForm from './components/MessageForm';
import UserList from './components/UserList';

export default function App() {
  const { username, currentRoom, rooms, joinError, messages, users, typingUsers, joinRoom, changeRoom, createRoom, sendMessage, setTyping, leaveRoom } = useChat();
  const { theme, toggleTheme } = useTheme();



  if (!username) {
    return (<JoinForm onJoin={joinRoom} error={joinError} />)
  }

  return (
    <div className="chat-container">
      <ChatSidebar currentRoom={currentRoom} rooms={rooms} onSelectRoom={changeRoom} onCreateRoom={createRoom} />
      <main className="chat-main">
        <ChatHeader currentRoom={currentRoom} username={username} theme={theme} onToggleTheme={toggleTheme} onLeave={leaveRoom} />
        <MessageList messages={messages} />
        <div className="typing-indicator">{formatTypingText(typingUsers)}</div>
        <MessageForm onSendMessage={sendMessage} onTypingChange={setTyping} />
      </main>
      <UserList users={users} currentUser={username} />
    </div>
  )
}
