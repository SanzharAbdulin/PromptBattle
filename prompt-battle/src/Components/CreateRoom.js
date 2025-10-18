import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateRoom() {
  const navigate = useNavigate();
  const [numParticipants, setNumParticipants] = useState("");
  const [nickname, setNickname] = useState("");
  const [step, setStep] = useState(1); // 1 = room setup, 2 = nickname entry
  const [error, setError] = useState("");

  const handleRoomSetup = (e) => {
    e.preventDefault();
    if (!numParticipants || parseInt(numParticipants) <= 0) {
      setError("Please enter a valid number of participants.");
      return;
    }
    setError("");
    setStep(2); // go to nickname entry
  };

  const handleCreateClick = () => {
    if (nickname.trim() === "") {
      setError("Please enter your nickname.");
      return;
    }
    setError("");
    // You can add logic here to actually create the room on a server
    const roomId = Math.random().toString(36).substring(2, 8); // example random room ID
    navigate("/game", { state: { roomId, nickname, numParticipants } });
  };

  return (
    <div style={styles.container}>
      <h2>Create a Room</h2>

      <button style={styles.backButton} onClick={() => navigate("/")}>
        Back
      </button>

      {step === 1 && (
        <form onSubmit={handleRoomSetup} style={styles.form}>
          <input
            type="number"
            placeholder="Number of Participants"
            value={numParticipants}
            onChange={(e) => setNumParticipants(e.target.value)}
            style={styles.input}
            min="1"
            required
          />
          <button type="submit" style={styles.button}>
            Next
          </button>
        </form>
      )}

      {step === 2 && (
        <div style={styles.form}>
          <input
            type="text"
            placeholder="Enter Your Nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleCreateClick} style={styles.button}>
            Create Room
          </button>
        </div>
      )}

      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  backButton: {
    marginBottom: "20px",
    backgroundColor: "#ccc",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #aaa",
  },
  button: {
    padding: "10px",
    fontSize: "1.1rem",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#6200ea",
    color: "white",
    cursor: "pointer",
  },
  error: {
    marginTop: "15px",
    color: "red",
  },
};

export default CreateRoom;
