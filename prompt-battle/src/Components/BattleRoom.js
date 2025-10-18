import React,  { useState } from 'react';
function BattleRoom({
  nickname,
  players,
  isReady,
  setIsReady,
  currentRound,
  setCurrentRound,
  votes,
  setVotes,
  leaderboard,
  setLeaderboard,
}) {
  const [playerPrompt, setPlayerPrompt] = useState("");
  const [readyClicked, setReadyClicked] = useState(false);

  const handleReady = () => {
    setIsReady(true);
    setReadyClicked(true);
    // Trigger battle start in backend or simulate it
    setCurrentRound({
      theme: "Ancient forest battle",
      prompts: {},
      results: {},
    });
  };

   const submitPrompt = () => {
    if (playerPrompt.trim() && currentRound) {
      setCurrentRound((prev) => ({
        ...prev,
        prompts: { ...prev.prompts, [nickname]: playerPrompt.trim() },
      }));
      setPlayerPrompt("");
      // Call backend to start Higgsfield generation here...
    }
  };

  return (
    <div>
      <h2>Battle Room - Theme: {currentRound?.theme || "Waiting..."}</h2>
      
      {!isReady && (
        <button onClick={handleReady} disabled={readyClicked}>
          {readyClicked ? "Waiting for opponent..." : "I'm Ready"}
        </button>
      )}
      
      {isReady && currentRound && (
        <>
          <input
            type="text"
            value={playerPrompt}
            onChange={(e) => setPlayerPrompt(e.target.value)}
            placeholder="Enter your prompt"
          />
          <button onClick={submitPrompt}>Submit Prompt</button>
          <div>
            <h3>Your Prompt:</h3>
            <p>{currentRound.prompts[nickname]}</p>
          </div>
          {/* Add code for displaying generated results and voting here */}
        </>
      )}
    </div>
  );
}
export default BattleRoom;