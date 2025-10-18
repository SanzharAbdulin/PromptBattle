import React, { useState } from 'react';

function Lobby({ onJoin, mode, onBack }) {
  const [nickname, setNickname] = useState('');  // consistent naming

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nickname.trim()) {  // use nickname here
      onJoin(nickname.trim());
    }
  };

  return (
    <div>
      <button style={{
        marginBottom: '16px',
        background: '#fff',
        color: '#3f51b5',
        border: '1.5px solid #3f51b5',
        borderRadius: '7px',
        padding: '5px 14px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }} onClick={onBack}>← Back</button>
      <h2>Enter your nickname</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nickname}             // use nickname here
          onChange={(e) => setNickname(e.target.value)}  // use setNickname here
          placeholder="Nickname"
          required
        />
        <button type="submit">Join</button>
      </form>
      <p>Waiting for opponent after joining...</p>
    </div>
  );
}

export default Lobby;
