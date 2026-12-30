import { useState, type FormEvent } from 'react';
interface JoinFormProps {
  onJoin: (username: string) => void;
  error?: string;
}

function JoinForm({onJoin, error}: JoinFormProps) {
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
        {error && <p className="join-error">{error}</p>}
        <button type="submit">Join</button>
      </form>
    );

}

export default JoinForm;
