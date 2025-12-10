import React from "react";
// import "./About.css";

export default function About() {
  return (
    <div className="about-container">

      <h2 className="section-title">The Upsid Down</h2>

      <p className="story-text">
        A dark mirror dimension filled with toxic air, vines, monsters and secrets.
      </p>

      <div className="info-grid">
        <div className="info-card">
          <h3>Hawkins Lab</h3>
          <p>Where Eleven was experimented on, and portals were opened.</p>
        </div>

        <div className="info-card">
          <h3>The Party</h3>
          <p>Mike, Dustin, Lucas, Will — and Eleven. Stronger together.</p>
        </div>
      </div>
    </div>
  );
}
