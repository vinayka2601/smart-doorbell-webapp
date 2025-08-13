import { useState } from 'react';
import { sendEmail } from '../utils/email';

export default function MessageForm({ toEmail }) {
  const [message, setMessage] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendEmail({ to_email: toEmail, message });
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
      <button type="submit">Send</button>
    </form>
  );
}
