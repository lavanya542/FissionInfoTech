
import React, { useState } from "react";
import { Menu, X, Sun, Moon, Cookie } from "lucide-react";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <header className="header">
        <div className="logo-section">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="lion-logo"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z"
            />
          </svg>
          <span className="logo-text">Lion Agency</span>
        </div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <div className="header-controls">
          <div
            className="mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <Sun className="toggle-icon" />
            ) : (
              <Moon className="toggle-icon" />
            )}
            <span className="switch-text">
              {darkMode ? "Light" : "Dark"}
            </span>
          </div>
          <button
            className="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="geometric-lion">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 400"
            className="lion-svg"
          >
            <g className="background-particles">
              {[...Array(35)].map((_, i) => (
                <circle
                  key={i}
                  cx={50 + Math.random() * 300}
                  cy={50 + Math.random() * 300}
                  r="0.8"
                  fill="#ef4444"
                  opacity="0.4"
                  className="particle"
                />
              ))}
            </g>

            <circle cx="200" cy="80" r="6" fill="#ef4444" className="dot red" />
            <circle cx="320" cy="160" r="6" fill="#3b82f6" className="dot blue" />
            <circle cx="280" cy="300" r="6" fill="#8b5cf6" className="dot purple" />
            <circle cx="120" cy="300" r="6" fill="#1f2937" className="dot black" />
            <circle cx="80" cy="160" r="6" fill="#ef4444" className="dot red" />
            <circle cx="200" cy="200" r="6" fill="#3b82f6" className="dot blue" />
            <circle cx="200" cy="360" r="6" fill="#8b5cf6" className="dot purple" />

            <g className="connecting-lines" stroke="#9ca3af" strokeWidth="1">
              <line x1="200" y1="80" x2="320" y2="160" />
              <line x1="200" y1="80" x2="80" y2="160" />
              <line x1="80" y1="160" x2="120" y2="300" />
              <line x1="320" y1="160" x2="280" y2="300" />
              <line x1="120" y1="300" x2="200" y2="200" />
              <line x1="280" y1="300" x2="200" y2="200" />
              <line x1="200" y1="360" x2="120" y2="300" />
              <line x1="200" y1="360" x2="280" y2="300" />
            </g>
          </svg>
        </div>
      </main>

      <Cookie className="cookie-icon" />

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      )}
    </div>
  );
}



