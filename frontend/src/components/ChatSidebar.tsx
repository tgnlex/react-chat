import RoomSelector from './RoomSelector';

interface ChannelSidebarProps {
  currentRoom: string;
  rooms: string[];
  onSelectRoom: (room: string) => void;
  onCreateRoom: (roomName: string, onSuccess: () => void, onError: (msg: string) => void) => void;
}

function ChatSidebar(props: ChannelSidebarProps) {
  return (
    <aside className="chat-sidebar">
      <div className="sidebar-header">
        <h2>Channels</h2>
      </div>
      <RoomSelector currentRoom={props.currentRoom} rooms={props.rooms} onSelectRoom={props.onSelectRoom} onCreateRoom={props.onCreateRoom} />
    </aside>
  )
}

export default ChatSidebar;
