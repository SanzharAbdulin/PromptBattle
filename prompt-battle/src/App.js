import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EnterRoom from "./Components/EnterRoom";
import CreateRoom from "./Components/CreateRoom";

// 👇 Create a "Home" component for your main page
function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Prompt Battle</h1>
      <div style={styles.buttonContainer}>
        <Link to="/enter" style={{ textDecoration: "none" }}>
          <button style={styles.button}>Enter a Room</button>
        </Link>
        <Link to="/create" style={{ textDecoration: "none" }}>
          <button style={styles.button}>Create a Room</button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* 👇 This route shows your home page */}
        <Route path="/" element={<Home />} />

        {/* 👇 These show only when you navigate to them */}
        <Route path="/enter" element={<EnterRoom />} />
        <Route path="/create" element={<CreateRoom />} />
      </Routes>
    </Router>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "40px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  button: {
    backgroundColor: "#6200ea",
    border: "none",
    color: "white",
    padding: "15px 30px",
    textAlign: "center",
    fontSize: "1.2rem",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
};

export default App;
