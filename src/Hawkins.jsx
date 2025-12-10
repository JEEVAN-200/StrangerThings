// import React, { useState } from "react";
// import "./Hawkins.css";
// import Characters from "./assets/Characters.jsx";
// import About from "./assets/About.jsx";
// import AlphabetWall from "./assets/AlphabetWall.jsx";

// export default function Hawkins() {
//   return (
//     <div 
//       className="hawkins-container"   
//     >
//       <h1 className="st-title">STRANGER THINGS</h1>

//       <p className="sub-text">
//         Welcome to Hawkins, Indiana. A small town where extraordinary things happen.
//       </p>

//       <div className="nav-buttons">
//         <button className="nav-btn active" >About</button>
//         <button className="nav-btn" onClick={() => setPage("characters")}>Characters</button>
//         <button className="nav-btn">Alphabet Wall</button>
//       </div>

//       <div className="content-box">
//         <h2>The Upside Down</h2>
//         <p>
//           In 1983, the quiet town of Hawkins, Indiana becomes the center of extraordinary events when a young boy vanishes under mysterious circumstances. His friends, family, and local authorities begin a search that uncovers a secret government experiment and a gateway to a dark parallel dimension.

// The Upside Down is a dark reflection of our world, a cold and toxic echo where creatures lurk in the shadows. It exists in parallel to the human world, and sometimes the barriers between these worlds grow thin.

// A group of kids discovers that friendship, courage, and determination are their greatest weapons against the darkness threatening to consume their town.
//         </p>

//         <div className="info-grid">
//           <div className="info-card">
//             <h3>Hawkins Lab</h3>
//             <p>A secretive government facility conducting experiments...</p>
//           </div>
//           <div className="info-card">
//             <h3>The Party</h3>
//             <p>A group of friends who use their knowledge of games...</p>
//           </div>
//         </div>
//       </div>
//       <hr/>
//       <footer className="footer">
//         Hawkins, Indiana • 1983 • "Friends don't lie"
//       </footer>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import "./Hawkins.css";
// import Characters from "./assets/Characters.jsx";
// import AlphabetWall from "./assets/AlphabetWall.jsx";

// export default function Hawkins() {

//   const [page, setPage] = useState("about");

//   return (
//     <div className="hawkins-container">
//       <h1 className="st-title">STRANGER THINGS</h1>
//       <p className="sub-text">
//         Welcome to Hawkins, Indiana. A small town where extraordinary things happen.
//       </p>

//       <div className="nav-buttons">
//         <button 
//           className={`nav-btn ${page === "about" ? "active" : ""}`} 
//           onClick={() => setPage("about")}
//         >
//           About
//         </button>

//         <button 
//           className={`nav-btn ${page === "characters" ? "active" : ""}`} 
//           onClick={() => setPage("characters")}
//         >
//           Characters
//         </button>

//         <button 
//           className={`nav-btn ${page === "alphabet" ? "active" : ""}`} 
//           onClick={() => setPage("alphabet")}
//         >
//           Alphabet Wall
//         </button>
//       </div>

//       {/* ABOUT SECTION */}
//       {page === "about" && (
//         <div className="content-box fade-in">
//           <h2>The Upside Down</h2>
//           <p>
//             In 1983, the quiet town of Hawkins, Indiana becomes the center of extraordinary events when a young boy vanishes under mysterious circumstances. His friends, family, and local authorities begin a search that uncovers a secret government experiment and a gateway to a dark parallel dimension.The Upside Down is a dark reflection of our world, a cold and toxic echo where creatures lurk in the shadows. It exists in parallel to the human world, and sometimes the barriers between these worlds grow thin.A group of kids discovers that friendship, courage, and determination are their greatest weapons against the darkness threatening to consume their town.            
//           </p>

//           <div className="info-grid">
//             <div className="info-card">
//               <h3>Hawkins Lab</h3>
//               <p>A secretive government facility conducting experiments...</p>
//             </div>
//             <div className="info-card">
//               <h3>The Party</h3>
//               <p>A group of friends who use their knowledge of games...</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* CHARACTERS SECTION */}
//       {page === "characters" && (
//         <div className="fade-in">
//           <Characters />
//         </div>
//       )}

//       {/* ALPHABET WALL SECTION */}
//       {page === "alphabet" && (
//         <div className="fade-in">
//           <AlphabetWall />
//         </div>
//       )}

//       <hr />
//       <footer className="footer">
//         Hawkins, Indiana • 1983 • "Friends don't lie"
//       </footer>
//     </div>
//   );
// }


import React, { useState } from "react";
import "./Hawkins.css";
import Characters from "./assets/Characters.jsx";
import AlphabetWall from "./assets/AlphabetWall.jsx";

export default function Hawkins() {

  const [page, setPage] = useState("about");
  const [isUpsideDown, setIsUpsideDown] = useState(false);

  return (
    <div className={`hawkins-container ${isUpsideDown ? "flip-mode" : ""}`}>

      {/* UPSIDE DOWN BUTTON */}
      <button 
        className="upside-btn"
        onClick={() => setIsUpsideDown(!isUpsideDown)}
      >
        Upside Down
      </button>

      <h1 className="st-title">STRANGER THINGS</h1>

      <p className="sub-text">
        Welcome to Hawkins, Indiana. A small town where extraordinary things happen.
      </p>

      <div className="nav-buttons">
        <button 
          className={`nav-btn ${page === "about" ? "active" : ""}`} 
          onClick={() => setPage("about")}
        >
          About
        </button>

        <button 
          className={`nav-btn ${page === "characters" ? "active" : ""}`} 
          onClick={() => setPage("characters")}
        >
          Characters
        </button>

        <button 
          className={`nav-btn ${page === "alphabet" ? "active" : ""}`} 
          onClick={() => setPage("alphabet")}
        >
          Alphabet Wall
        </button>
      </div>

      {/* ABOUT SECTION */}
      {page === "about" && (
        <div className="content-box fade-in">
          <h2>The Upside Down</h2>
          <p>
            In 1983, the quiet town of Hawkins, Indiana becomes the center of extraordinary events when a young boy vanishes under mysterious circumstances. His friends, family, and local authorities begin a search that uncovers a secret government experiment and a gateway to a dark parallel dimension.The Upside Down is a dark reflection of our world, a cold and toxic echo where creatures lurk in the shadows. It exists in parallel to the human world, and sometimes the barriers between these worlds grow thin.A group of kids discovers that friendship, courage, and determination are their greatest weapons against the darkness threatening to consume their town.
          </p>

          <div className="info-grid">
            <div className="info-card">
              <h3>Hawkins Lab</h3>
              <p>A secretive government facility...</p>
            </div>
            <div className="info-card">
              <h3>The Party</h3>
              <p>A group of friends who use their knowledge...</p>
            </div>
          </div>
        </div>
      )}

      {/* CHARACTERS */}
      {page === "characters" && (
        <div className="fade-in">
          <Characters />
        </div>
      )}

      {/* ALPHABET WALL */}
      {page === "alphabet" && (
        <div className="fade-in">
          <AlphabetWall />
        </div>
      )}

      <hr />
      <footer className="footer">
        Hawkins, Indiana • 1983 • "Friends don't lie"
      </footer>
    </div>
  );
}
