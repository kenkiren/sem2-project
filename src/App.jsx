import { useState } from "react";
import "./App.css";

function App() {
  const moods = {
    happy: {
  emoji: "😊",
  title: "Happy",
  quote: "Happiness is a direction, not a place.",
  songs: ["Happy - Pharrell", "Good Life", "Walking on Sunshine"],
  background: "linear-gradient(135deg, #f59e0b, #f97316)",
},
    chill: {
  emoji: "😌",
  title: "Chill",
  quote: "Peace comes from within.",
  songs: ["Lofi Girl", "Coffee Jazz", "Chillhop Beats"],
  background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
},

    sad: {
  emoji: "😢",
  title: "Sad",
  quote: "Every storm runs out of rain.",
  songs: ["Someone Like You", "Fix You", "Let Her Go"],
  background: "linear-gradient(135deg, #1e3a8a, #172554)",
},

    energetic: {
  emoji: "⚡",
  title: "Energetic",
  quote: "Energy and persistence conquer all things.",
  songs: ["Believer", "Stronger", "Eye of the Tiger"],
  background: "linear-gradient(135deg, #dc2626, #7e22ce)",
},

   night: {
  emoji: "🌙",
  title: "Night",
  quote: "The night is more alive and richly colored.",
  songs: ["Night Vibes", "Midnight City", "Moonlight"],
  background: "linear-gradient(135deg, #312e81, #111827)",
},
  };
  const [currentMood, setCurrentMood] = useState(moods.chill);

  return (
    <div className="container" style={{ background: currentMood.background }}>

      
      <h1>Mood Dashboard</h1>

      <div className="mood-buttons">
        {Object.keys(moods).map((moodKey) => (
          <button
            key={moodKey}
            onClick={() => setCurrentMood(moods[moodKey])}
          >
            {moods[moodKey].emoji}
          </button>
        ))}
      </div>

      <div className="card">
        <h2>
          Current Mood: {currentMood.title}
        </h2>

        <p className="quote">
          "{currentMood.quote}"
        </p>

        <h3>Recommended Music</h3>

        <ul>
          {currentMood.songs.map((song, index) => (
            <li key={index}>{song}</li>
          ))}
        </ul>
      </div>
      <p className="footer">
  Made with React ❤️
</p>
    </div>
  );
}

export default App;