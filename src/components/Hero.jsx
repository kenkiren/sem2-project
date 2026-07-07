

import { useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";

function Hero({ setSongs }) {
  const [search, setSearch] = useState("");

const quickSearch = async (term) => {
  setSearch(term);

  try {
    const response = await axios.get(
      `https://itunes.apple.com/search?term=${term}&entity=song&limit=12`
    );

    setSongs(response.data.results);
  } catch (error) {
    console.log(error);
  }
};

  const handleSearch = async () => {
  if (search.trim() === "") {
    alert("Please enter something!");
    return;
  }

  try {
    const response = await axios.get(
      `https://itunes.apple.com/search?term=${search}&entity=song&limit=12`
    );

    setSongs(response.data.results);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <section className="hero">
      <h1>Moodify</h1>

      <p>
        Find the perfect soundtrack for every emotion.
      </p>

      <div className="search-box">
       <input
  type="text"
  placeholder="Describe your mood..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }}
/>

        <button onClick={handleSearch}>
          <FaSearch />
          Find Music
        </button>
      </div>

      <div className="tags">
  <span onClick={() => quickSearch("top hits")}>🔥 Trending</span>

  <span onClick={() => quickSearch("chill")}>😌 Chill</span>

  <span onClick={() => quickSearch("study")}>🎧 Focus</span>

  <span onClick={() => quickSearch("rain")}>🌧 Rain</span>

  <span onClick={() => quickSearch("night drive")}>🌙 Night Drive</span>
</div>
    </section>
  );
}

export default Hero;