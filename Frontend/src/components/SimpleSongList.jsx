import React, { useState } from "react";
import "./SimpleSongList.css";

const SimpleSongList = ({ song }) => {
  // const dummySongs = song;
  const detectedEmotion = song[0]?.mood;

  return (
    <div className="song-list-container">
      <header className="list-header">
        <h2>
          Suggestions for:{" "}
          <span className="emotion-tag">{detectedEmotion}</span>
        </h2>
        <p>Select a track to start listening.</p>
      </header>

      <ul className="song-list">
        {song.map((songItem) => (
          <li className="list" key={songItem._id}>
            <span className="song-title">{songItem.title}</span>
            <audio src={song[0].album} controls></audio>
          </li>
        ))}
        {/* Optional: Show a message if the list is empty */}
        {song.length === 0 && (
          <li className="no-songs-message">
            Waiting for face detection results...
          </li>
        )}
      </ul>
    </div>
  );
};

export default SimpleSongList;
