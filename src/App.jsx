import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SongCard from "./components/SongCard";
import "./App.css";

function App() {
  const [songs, setSongs] = useState([]);

  return (
    <div className="app">
      <Navbar />

      <Hero setSongs={setSongs} />

      <div className="songs-container">
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
          />
        ))}
      </div>
    </div>
  );
}

export default App;