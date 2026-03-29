import { useState } from 'react';
import './index.css';

const JoinRoomForm = () => {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');

  const handleJoin = () => {
    if (!name || !roomCode) return alert("Fill all fields");

    // later → connect to backend/socket
    alert(`Joining Room: ${roomCode}`);
  };

  return (
    <div className="box">
      <h2>Join Room</h2>

      <input
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Enter room code"
        value={roomCode}
        onChange={(e) => setRoomCode(e.target.value)}
      />

      <button className="main-btn" onClick={handleJoin}>
        Join Room
      </button>
    </div>
  );
};

export default JoinRoomForm;