import type { Theme } from '../types/theme';

interface ChatHeaderProps {
  currentRoom: string;
  username: string;
  theme: Theme;
  onToggleTheme: () => void;
  onLeave: () => void;
}

function ChatHeader(props: ChatHeaderProps) {
  return (

    <header className="chat-header">
      <h2>#{props.currentRoom} ({props.username})</h2>
      <div className="header-actions">
        <button type="button" className="theme-toggle" onClick={props.onToggleTheme} aria-label={`Switch to ${props.theme} === 'dark` ? 'light': 'dark'}>
          {props.theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button type="button" className="leave-button" onClick={props.onLeave}>
            Logout
        </button>
      </div>
    </header>
  )
}

export default ChatHeader;
