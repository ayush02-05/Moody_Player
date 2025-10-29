import React, { useState } from "react";
import FaceDetection from "./components/FaceDetection";
import SongSuggestionList from "./components/SimpleSongList";
import "./App.css";

function App() {
  const [song, setsong] = useState([
    // { id: 1, title: "Sunrise Serenade" },
    // { id: 2, title: "Electric Groove" },
    // { id: 3, title: "Jazz Hour" },
    // { id: 4, title: "Acoustic Dreams" },
    // { id: 5, title: "Driving Rain" },
    // { id: 6, title: "Midnight Stroll" },
  ]);

  return (
    <div className="app">
      <FaceDetection setsong={setsong} />
      <SongSuggestionList song={song} />
    </div>
  );
}

export default App;
