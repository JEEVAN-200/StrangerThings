import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import Hawkins from "./Hawkins.jsx";


// ------------------- MAIN HOME PAGE -------------------
export function RealHome() {
  const navigate = useNavigate();

  return (
    <div className="thunder-container">
      <h1 className="welcome">Welcome</h1>
      <button
        id="newhome"
        className="newhome"
        onClick={() => navigate("/hawkins")}
      >
        Enter to Hawkins
      </button>
      <div className="storm-clouds"></div>
      <div className="lightning-flash"></div>
      <div className="lightning-strike"></div>
      
    </div>
  );
}


// ------------------- APP ROUTING -------------------
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RealHome />} />
      {/* <Route path="/home" element={<Home />} /> */}
      <Route path="/hawkins" element={<Hawkins />} />
    </Routes>
  );
}

