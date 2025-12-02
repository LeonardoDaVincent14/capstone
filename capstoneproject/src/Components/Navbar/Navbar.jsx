import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="FixedNavbarWrapper">
      <ul className="nav-list">
        {/* Navbar Buttons para sa BrowseRouting */}
        <Link to="/Home">
          <button>Home</button>
        </Link>
        <Link to="/About">
          <button>About</button>
        </Link>
        <Link to="/Contact">
          <button>Contact</button>
        </Link>
      </ul>

      <div className="nav-buttons">
        <Link to="/PersonalAcademic">
          <button>Input Your Personal & Academic Info</button>
        </Link>

        {/* Button for Take a Test Button */}
        <Link to="/PersonalAcademic">
          <button
            type="button"
            onClick={() => {
              console.log("User will be redirect to Fill up form");
              alert("Fill up the form for more accurate result but you can skip it.");}}
              >Take a Test</button>
        </Link>

        <button
          type="button" onClick={() => {console.log("User logged out"); 
            alert("Are you sure you want to logout.");
            window.location.href = "/login";}}
            >Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
