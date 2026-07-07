function SongCard({ song }) {
  return (
    <div className="song-card">
      <img
        src={song.artworkUrl100}
        alt={song.trackName}
      />

      <h3>{song.trackName}</h3>

      <p>{song.artistName}</p>

      <a
        href={song.trackViewUrl}
        target="_blank"
        rel="noreferrer"
      >
        Listen
      </a>
    </div>
  );
}

export default SongCard;