import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = ({ onNavClick }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark", !darkMode);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">EduFlow</div>

        <nav className="nav-links">
          <ul>
            <li onClick={() => onNavClick("info")}>Malumot</li>
            <li onClick={() => onNavClick("panels")}>Panellar</li>
            <li onClick={() => onNavClick("stats")}>Statistika</li>
            <li onClick={() => onNavClick("price")}>Narxlar</li>
            <li onClick={() => onNavClick("chance")}>Imkoniyatlar</li>
            <li onClick={() => onNavClick("contact")}>Bog'lanish</li>
          </ul>
        </nav>

        <div className="right-section">
          <button className="mode-switch" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="icon" /> : <Moon className="icon" />}
          </button>

          <Link to={"/register"} className="demo-badge">
            Demo versiya
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
