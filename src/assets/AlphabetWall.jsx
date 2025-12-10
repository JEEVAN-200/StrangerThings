import React, { useState } from "react";
import "./AlphabetWall.css";

const AlphabetWall = () => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const [selectedText, setSelectedText] = useState("");
  const Clearr = () => {
    setSelectedText("");
    setActiveLetter(null);
  }
  // Track which bulb should glow
  const [activeLetter, setActiveLetter] = useState(null);

  const handleClick = (letter) => {
    setActiveLetter(letter);
    setSelectedText((prev) => prev + letter); // Append letters one after one
  };

  return (
    <div className="st-wall">
      <div className="letters-wrap">
        {alphabet.map((letter, index) => (
          <div className="letter-block" key={index}>
            
            {/* Bulb */}
            <div
              className={`bulb ${activeLetter === letter ? "glow" : ""}`}
            ></div>

            {/* Letter */}
            <span
              className="wall-letter"
              onClick={() => handleClick(letter)}
            >
              {letter}
            </span>
          </div>
        ))}
      </div>

      {/* Continuous Typed Output */}
      <div className="typed-output">
        <p>{selectedText}</p>
      </div>
      <button className="clear" onClick={Clearr}>Clear</button>
    </div>
  );
};

export default AlphabetWall;
