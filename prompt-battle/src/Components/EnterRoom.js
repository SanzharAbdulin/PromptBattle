import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EnterRoom() {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const [roomExists, setRoomExists] = useState(null); // null = unchecked, true or false after check
  const [error, setError] = useState("");

  // Mock function to check room existence
  const checkRoomExists = (id) => {
    // Replace this with your actual room existence logic (e.g., API call)
    const existingRooms = ["room1", "room2", "room3"]; // example room ids
    return existingRooms.includes(id);
  };

  const handleRoomIdSubmit = (e) => {
    e.preventDefault();
    setError("");
    const exists = checkRoomExists(roomId.trim());
    setRoomExists(exists);
    if (!exists) {
      setError("Room ID does not exist. Please try again.");
    }
  };

  const handleEnterClick = () => {
    // You could validate username here before navigating
    if (username.trim() === "") {
      setError("Please enter a username.");
      return;
    }
    // Pass roomId and username to Game.js route or via state/context as needed
    navigate("/game", { state: { roomId, username } });
  };

  return (
    <div style={styles.container}>
      <h2>Enter a Room</h2>

      <button style={styles.backButton} onClick={() => navigate("/")}>
        Back
      </button>

      {roomExists === null && (
        <form onSubmit={handleRoomIdSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Check Room
          </button>
        </form>
      )}

      {roomExists && (
        <div style={styles.form}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleEnterClick} style={styles.button}>
            Enter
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

export default EnterRoom;
