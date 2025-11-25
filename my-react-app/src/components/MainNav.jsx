import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="glass-radio-group">
      <input
        type="radio"
        name="plan"
        id="glass-silver"
        checked={location.pathname === "/home"}
        readOnly
      />
      <label
        htmlFor="glass-silver"
        onClick={() => navigate("/home")}
        style={{ cursor: "pointer" }}
      >
        Home
      </label>

      <input
        type="radio"
        name="plan"
        id="glass-gold"
        checked={location.pathname === "/about"}
        readOnly
      />
      <label
        htmlFor="glass-gold"
        onClick={() => navigate("/about")}
        style={{ cursor: "pointer" }}
      >
        About
      </label>

      <input
        type="radio"
        name="plan"
        id="glass-platinum"
        checked={location.pathname === "/library"}
        readOnly
      />
      <label
        htmlFor="glass-platinum"
        onClick={() => navigate("/library")}
        style={{ cursor: "pointer" }}
      >
        Our Projects
      </label>

      <input
        type="radio"
        name="plan"
        id="glass-upload"
        checked={location.pathname === "/upload"}
        readOnly
      />
      <label
        htmlFor="glass-upload"
        onClick={() => navigate("/upload")}
        style={{ cursor: "pointer" }}
      >
        Upload
      </label>

      <div className="glass-glider"></div>
    </div>
  );
}

export default NavBar;
