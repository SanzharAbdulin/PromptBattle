import logo from './logo.svg';
import './App.css';

import Lobby from './Components/Lobby';
import BattleRoom from './Components/BattleRoom';
import Leaderboard from './Components/LeaderBoard';
import React, { useState, useEffect } from 'react';

function App() {
  // Global states
  const [nickname, setNickname] = useState("");
  const [users, setUsers] = useState([]);
  const [roomId, setRoomId] = useState(null);
  const [players, setPlayers] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [currentRound, setCurrentRound] = useState(null);   // {theme, prompts, results}
  const [votes, setVotes] = useState({});
  const [leaderboard, setLeaderboard] = useState([]);

  // Room menu state
  const [showRoomMenu, setShowRoomMenu] = useState(true);
  const [roomAction, setRoomAction] = useState(""); // "enter" or "create"

  // Handle entering nickname and joining room (simulate for now)
  const joinRoom = (name) => {
    setNickname(name);
    setRoomId("room-123");  // static room ID for now
    setPlayers([{ id: 1, nickname: name }, { id: 2, nickname: "Opponent" }]); // sample players
  };

  // For now, createRoom can just call joinRoom with different id or logic
  const createRoom = (name) => {
    setNickname(name);
    setRoomId("room-456");  // static room ID for now
    setPlayers([{ id: 1, nickname: name }, { id: 2, nickname: "Opponent" }]); // sample players
  };

  // Go Back to Main Menu
  const handleBackToMenu = () => {
    setShowRoomMenu(true);
    setRoomAction("");
    setNickname("");
    setRoomId(null);
    setPlayers([]);
    setIsReady(false);
    setCurrentRound(null);
    setVotes({});
    setLeaderboard([]);
  };

  // Example effect: when room and players set, reset ready state and round
  useEffect(() => {
    if (roomId) {
      setIsReady(false);
      setCurrentRound(null);
      setVotes({});
      setShowRoomMenu(false); // hide menu when room is joined
    }
  }, [roomId]);

  return (
    <div className="app-container">
      <header style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "40px",
        marginBottom: "42px"
      }}>
        <h1 style={{
          fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif",
          fontWeight: 800,
          fontSize: "4.5rem",
          color: "#3f51b5",
          letterSpacing: "0.08em",
          textShadow: "0 2px 12px #c5cae9"
        }}>
          Mega Puk Puk
        </h1>
      </header>
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "16px",
        marginBottom: "40px"
      }}>
        {showRoomMenu && (
          <>
            <button onClick={() => { setShowRoomMenu(false); setRoomAction("enter"); }}>
              Enter Room
            </button>
            <button onClick={() => { setShowRoomMenu(false); setRoomAction("create"); }}>
              Create Room
            </button>
          </>
        )}
      </div>
      <div style={{ marginTop: 70 }}>
        {showRoomMenu ? (
          <div>
            {/* Welcome or instructions go here */}
          </div>
        ) : !roomId ? (
          roomAction === "enter" ? (
            <Lobby onJoin={joinRoom} mode="enter" onBack={handleBackToMenu} />
          ) : roomAction === "create" ? (
            <Lobby onJoin={createRoom} mode="create" onBack={handleBackToMenu} />
          ) : null
        ) : (
          <>
            <Leaderboard users={leaderboard.length ? leaderboard : players} />
            <BattleRoom
              nickname={nickname}
              roomId={roomId}
              players={players}
              isReady={isReady}
              setIsReady={setIsReady}
              currentRound={currentRound}
              setCurrentRound={setCurrentRound}
              votes={votes}
              setVotes={setVotes}
              leaderboard={leaderboard}
              setLeaderboard={setLeaderboard}
            />
            {/* Optional: Add a "Back to Main Menu" in-game too if desired */}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
