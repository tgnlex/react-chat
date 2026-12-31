import { useState, useRef, useEffect, type FormEvent } from 'react';

interface MessageFormProps {
  onSendMessage: (text: string) => void;
  onTypingChange: (isTyping: boolean) => void;
}

function MessageForm(props: MessageFormProps) {
  const [text, setText] = useState<string>('');
  const { onSendMessage, onTypingChange } = props;
  const isTypingRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }
  })

  const handleChange = (e: ChangeEvent<HTMLInputElements>) => {
    const value = e.target.value;
    setText(value);

    if (value.trim() && !isTypingRef.current) {
      isTypingRef.current = true;
      onTypingChange(true);
    }
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!value.trim()) {
      isTypingRef.current = false;
      onTypingChange(false);
      return;
    }
    
    timeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      onTypingChange(false);
    }, 1500);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (isTypingRef.current) {
      isTypingRef.current = false;
      onTypingChange(false);
    }

    onSendMessage(text)
    setText('');
  };
  return (
    <form onSubmit={handleSubmit} className="message-form">
        <input className="message-input" placeholder="Type a message.." value={text} onChange={handleChange} />
        <button type="submit">Send</button>
    </form>
  )
}

export default MessageForm;
