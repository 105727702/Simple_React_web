import React from "react";
import "../styles/AboutPages.css";

const members = [
  { name: "Someone famous", role: "team leader" },
  { name: "Member 2", role: "developer" },
  { name: "Member 3", role: "designer" },
  { name: "Member 4", role: "tester" },
  { name: "Member 5", role: "analyst" },
];

export default function AboutPages() {
  return (
    <div className="about-cards-row">
      {members.map((m, idx) => (
        <div className="card-aboutpage" key={idx}>
          <div className="image-aboutpage">
            <img src="" alt={m.name} />
          </div>
          <div className="details-aboutpage">
            <div className="center-aboutpage">
              <h1 className="about-name">{m.name}</h1>
              <h2 className="about-role">{m.role}</h2>
              <p>Lorem ipsum is simple dummy text on the printing and typesetting industry.</p>
            </div>
          </div>
        </div>
      ))}
    </div>

    
  );
}