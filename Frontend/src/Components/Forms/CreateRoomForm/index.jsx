import { useState } from 'react';
import './index.css';

const CreateRoomForm = () => {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');

  const generateCode = () => {
    const code = Math.random().toString(36).substring(2, 8);
    setRoomCode(code);
  };

  const handleCreate = () => {
    if (!name || !roomCode) return alert("Fill all fields");

    // later → send to backend
    alert(`Room Created: ${roomCode}`);
  };

  return (
    <div className="box">
      <h2>Create Room</h2>

      <input
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="row">
        <input value={roomCode} placeholder="Generate room code" readOnly />
        <button onClick={generateCode}>generate</button>
      </div>

      <button className="main-btn" onClick={handleCreate}>
        Generate Room
      </button>
    </div>
  );
};

export default CreateRoomForm;