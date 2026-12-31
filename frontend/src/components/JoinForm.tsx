import { useState, type FormEvent } from 'react';
interface JoinFormProps {
  onJoin: (username: string) => void;
  error?: string;
}

function JoinForm(props: JoinFormProps) {
  const [nameInput, setNameInput] = useState<string>('');
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      props.onJoin(trimmed);
    }
  }
   return (
      <form onSubmit={handleSubmit} className="join-form">
        <h2>Join Chat</h2>
        <input placeholder="Enter your name..." value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
        {props.error && <p className="join-error">{props.error}</p>}
        <button type="submit">Join</button>
      </form>
    );

}

export default JoinForm;
