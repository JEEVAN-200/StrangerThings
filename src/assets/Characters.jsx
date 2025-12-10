import React from "react";
import "./Characters.css";

export default function Characters() {
  const list = [
    {
      name: "Eleven",
      img: "https://i.pinimg.com/736x/85/2e/80/852e8085286700eefe1b4249e7fb75eb.jpg",
      desc: "A girl with telekinetic powers who escapes from Hawkins Lab. Brave, intense, and fiercely loyal."
    },
    {
      name: "Mike Wheeler",
      img: "https://i.redd.it/which-season-had-your-favorite-mike-wheeler-v0-f5n7jj7ay9i91.jpg?width=1200&format=pjpg&auto=webp&s=014a5cf276c17b1af9ecbf69e43df8d3e693c415  ",
      desc: "The emotional leader of the group. Intelligent, determined, and deeply supportive of his friends."
    },
    {
      name: "Dustin Henderson",
      img: "https://i.pinimg.com/736x/25/28/00/252800cf03de2e91fc5ce01257a124d8.jpg",
      desc: "Bright, funny, and resourceful. Known for his creativity and scientific thinking."
    },
    {
      name: "Lucas Sinclair",
      img: "https://strangerthingsttu.weebly.com/uploads/1/1/4/5/114552629/lucas-2_2_orig.jpg",
      desc: "Logical and strategic thinker. Brings caution and bravery to the group."
    },
    {
      name: "Will Byers",
      img: "https://res.cloudinary.com/dawj9itih/image/upload/v1765389009/145e2ffe-c20c-454d-9ca8-7fb8df9cd5f8.png",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    },
    {
      name: "Max Mayfield",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH4VPp-0Ega4y-wWIauh15c33YlkLZH-YInA&s",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    },
    {
      name: "Steve Harrington",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkVRbnZbv3ir-lz-4bn_PmiiNnBnjafyG8Cg&s",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    },
    {
      name: "Hopper",
      img: "https://hips.hearstapps.com/hmg-prod/images/hopper-stranger-things-3-1562101073.jpg?crop=0.5xw:1xh;center,top&resize=1200:*",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    },
    {
      name: "Nancy Wheeler",
      img: "https://i.pinimg.com/736x/44/d2/1a/44d21a76c93731753573646847634d17.jpg",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    },
    {
      name: "Steve Harrington",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvRpk-uOmUzLmCymYLyLb-KhFTnCGbrnY7LA&s",
      desc: "Quiet and sensitive. Has a mysterious connection to the Upside Down."
    }
  ];

  return (
    <div className="characters-container">
      <h2 className="title">Characters</h2>

      <div className="char-grid">
        {list.map((c, i) => (
          <div key={i} className="char-card slide-up">
            <img src={c.img} alt={c.name} className="char-img" />
            <h3>{c.name}</h3>
            <p className="description">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
