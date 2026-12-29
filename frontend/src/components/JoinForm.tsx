import { useState, type FormEvent } from 'react';
interface JoinFormProps {
  onJoin: (username: string) => void;
}

function JoinForm({onJoin}: JoinFormProps) {
  const [nameInput, setNameInput] = useState<string>('');
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      onJoin(trimmed);
    }
  }
   return (
      <form onSubmit={handleSubmit} className="join-form">
        <h2>Join Chat</h2>
        <input placeholder="Enter your name..." value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
        <button type="submit">Join</button>
      </form>
    );

}

export default JoinForm;
