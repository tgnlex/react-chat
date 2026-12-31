import { useState, type FormEvent, type ChangeEvent } from 'react';
interface RoomSelectorProps {
  currentRoom: string;
  rooms: string[];
  onSelectRoom: (room: string) => void;
  onCreateRoom: (roomName: string, onSuccess: () => void, onError: (msg: string) => void) => void;
}

function RoomSelector(props: RoomSelectorProps) {
  const [newRoom, setNewRoom] = useState('');
  const [error, setError] = useState('');
  const { currentRoom, rooms, onSelectRoom, onCreateRoom } = props;
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newRoom.trim()) return;

    onCreateRoom(newRoom, () => { 
      setNewRoom('');
      setError('');
    },
    (msg) => setError(msg)
    );
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewRoom(e.target.value);
    if (error) setError('');
  }

  return (
    <div className="room-selector-wrapper">
      <div className="room-selector">
      {rooms.map((room) => (
        <button key={room} type="button" className={room === currentRoom ? 'active-room' : 'inactive-room'} onClick={() => onSelectRoom(room)}>
          # {room}
        </button>
      ))}
      </div>

      <form onSubmit={handleSubmit} className="create-room-form">
        <input placeholder="New channel..." value={newRoom} onChange={handleChange} />
        <button type="submit" aria-label="Create room">+</button>
      </form>
      {error && <p className="room-error">{error}</p>}
    </div>
  );
}

export default RoomSelector;
