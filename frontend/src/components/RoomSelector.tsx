
interface RoomSelectorProps {
  currentRoom: string;
  rooms: string[];
  onSelectRoom: (room: string) => void;
}

function RoomSelector({ currentRoom, rooms, onSelectRoom }: RoomSelectorProps) {
  return (
    <div className="room-selector">
    {rooms.map((room) => (
      <button key={room} type="button" className={room === currentRoom ? 'active-room' : 'inactive-room'} onClick={() => onSelectRoom(room)}>
        # {room}
      </button>
    ))}
    </div>
  );
}

export default RoomSelector;
