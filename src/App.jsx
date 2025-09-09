// import './App.css'

// function App() {
//   return (
//     <div className="app">
//       {/* Header */}
//       <header className="header">
//         <div className="logo-section">
//           <div className="lion-logo">
//             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
//               <path d="M12 2C8 2 5 5 5 9C5 11 6 13 8 14C7 15 6 17 6 19C6 21 8 23 10 23C11 23 12 22 12 21C12 22 13 23 14 23C16 23 18 21 18 19C18 17 17 15 16 14C18 13 19 11 19 9C19 5 16 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
//             </svg>
//           </div>
//           <span className="logo-text">leo9</span>
//         </div>
//         <div className="header-controls">
//           <div className="mode-toggle">
//             <div className="toggle-icon">
//               <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//                 <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1"/>
//                 <circle cx="8" cy="4" r="1" fill="currentColor"/>
//                 <circle cx="8" cy="8" r="1" fill="currentColor"/>
//                 <circle cx="8" cy="12" r="1" fill="currentColor"/>
//               </svg>
//             </div>
//             <span className="switch-text">Switch Mode</span>
//           </div>
//           <div className="menu-toggle">
//             <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//               <line x1="2" y1="4" x2="18" y2="4" stroke="currentColor" strokeWidth="1.5"/>
//               <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5"/>
//               <line x1="2" y1="16" x2="18" y2="16" stroke="currentColor" strokeWidth="1.5"/>
//             </svg>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="main-content">
//         <div className="geometric-lion">
//           <svg width="100%" height="100%" viewBox="0 0 400 400" className="lion-svg">
//             {/* Background particles */}
//             <g className="background-particles">
//               {[...Array(35)].map((_, i) => (
//                 <circle
//                   key={i}
//                   cx={50 + Math.random() * 300}
//                   cy={50 + Math.random() * 300}
//                   r="0.8"
//                   fill="#ef4444"
//                   opacity="0.4"
//                   className="particle"
//                 />
//               ))}
//             </g>

//             {/* 7-pointed star structure */}
//             <g className="lion-structure">
//               {/* Outer star points - 7 corners with equal angles (51.43° apart) */}
//               <circle cx="200" cy="60" r="3.5" fill="#8b5cf6" className="dot purple"/> {/* Top */}
//               <circle cx="280" cy="100" r="3.5" fill="#3b82f6" className="dot blue"/> {/* Top-right */}
//               <circle cx="320" cy="180" r="3.5" fill="#3b82f6" className="dot blue"/> {/* Right */}
//               <circle cx="280" cy="260" r="3.5" fill="#3b82f6" className="dot blue"/> {/* Bottom-right */}
//               <circle cx="200" cy="300" r="3.5" fill="#8b5cf6" className="dot purple"/> {/* Bottom */}
//               <circle cx="120" cy="260" r="3.5" fill="#ef4444" className="dot red"/> {/* Bottom-left */}
//               <circle cx="80" cy="180" r="3.5" fill="#ef4444" className="dot red"/> {/* Left */}
//               <circle cx="120" cy="100" r="3.5" fill="#ef4444" className="dot red"/> {/* Top-left */}

//               {/* Inner star points - smaller radius */}
//               <circle cx="200" cy="100" r="3" fill="#8b5cf6" className="dot purple"/>
//               <circle cx="250" cy="120" r="3" fill="#3b82f6" className="dot blue"/>
//               <circle cx="280" cy="180" r="3" fill="#3b82f6" className="dot blue"/>
//               <circle cx="250" cy="240" r="3" fill="#3b82f6" className="dot blue"/>
//               <circle cx="200" cy="260" r="3" fill="#8b5cf6" className="dot purple"/>
//               <circle cx="150" cy="240" r="3" fill="#ef4444" className="dot red"/>
//               <circle cx="120" cy="180" r="3" fill="#ef4444" className="dot red"/>
//               <circle cx="150" cy="120" r="3" fill="#ef4444" className="dot red"/>

//               {/* Center area - lion face features */}
//               <circle cx="200" cy="180" r="2.5" fill="#1f2937" className="dot black"/> {/* Center */}
              
//               {/* Eye area */}
//               <circle cx="180" cy="160" r="2" fill="#1f2937" className="dot black"/>
//               <circle cx="220" cy="160" r="2" fill="#1f2937" className="dot black"/>
//               <circle cx="185" cy="165" r="1.5" fill="#1f2937" className="dot black"/>
//               <circle cx="215" cy="165" r="1.5" fill="#1f2937" className="dot black"/>

//               {/* Nose/mouth area */}
//               <circle cx="200" cy="190" r="2" fill="#1f2937" className="dot black"/>
//               <circle cx="195" cy="200" r="1.5" fill="#1f2937" className="dot black"/>
//               <circle cx="205" cy="200" r="1.5" fill="#1f2937" className="dot black"/>

//               {/* Additional inner structure dots */}
//               <circle cx="170" cy="140" r="2" fill="#8b5cf6" className="dot purple"/>
//               <circle cx="230" cy="140" r="2" fill="#3b82f6" className="dot blue"/>
//               <circle cx="170" cy="220" r="2" fill="#ef4444" className="dot red"/>
//               <circle cx="230" cy="220" r="2" fill="#3b82f6" className="dot blue"/>
//               <circle cx="200" cy="140" r="1.5" fill="#8b5cf6" className="dot purple"/>
//               <circle cx="200" cy="220" r="1.5" fill="#8b5cf6" className="dot purple"/>
//               <circle cx="160" cy="180" r="1.5" fill="#ef4444" className="dot red"/>
//               <circle cx="240" cy="180" r="1.5" fill="#3b82f6" className="dot blue"/>

//               {/* Connecting lines - star pattern */}
//               <g className="connecting-lines">
//                 {/* Outer star perimeter connections */}
//                 <line x1="200" y1="60" x2="280" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="280" y1="100" x2="320" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="320" y1="180" x2="280" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="280" y1="260" x2="200" y2="300" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="300" x2="120" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="120" y1="260" x2="80" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="80" y1="180" x2="120" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="120" y1="100" x2="200" y2="60" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Inner star connections */}
//                 <line x1="200" y1="100" x2="250" y2="120" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="250" y1="120" x2="280" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="280" y1="180" x2="250" y2="240" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="250" y1="240" x2="200" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="260" x2="150" y2="240" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="150" y1="240" x2="120" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="120" y1="180" x2="150" y2="120" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="150" y1="120" x2="200" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Radial connections from center to outer points */}
//                 <line x1="200" y1="180" x2="200" y2="60" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="280" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="320" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="280" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="200" y2="300" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="120" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="80" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="120" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Radial connections from center to inner points */}
//                 <line x1="200" y1="180" x2="200" y2="100" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="250" y2="120" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="280" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="250" y2="240" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="200" y2="260" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="150" y2="240" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="120" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="150" y2="120" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Cross connections for polygonal shapes */}
//                 <line x1="200" y1="100" x2="170" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="100" x2="230" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="250" y1="120" x2="230" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="280" y1="180" x2="240" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="250" y1="240" x2="230" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="260" x2="170" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="260" x2="230" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="150" y1="240" x2="170" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="120" y1="180" x2="160" y2="180" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="150" y1="120" x2="170" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Eye connections */}
//                 <line x1="200" y1="180" x2="180" y2="160" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="180" x2="220" y2="160" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="180" y1="160" x2="185" y2="165" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="220" y1="160" x2="215" y2="165" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Nose/mouth connections */}
//                 <line x1="200" y1="180" x2="200" y2="190" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="190" x2="195" y2="200" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="190" x2="205" y2="200" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>

//                 {/* Additional inner structure connections */}
//                 <line x1="200" y1="140" x2="170" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="140" x2="230" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="220" x2="170" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="200" y1="220" x2="230" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="160" y1="180" x2="170" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="160" y1="180" x2="170" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="240" y1="180" x2="230" y2="140" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//                 <line x1="240" y1="180" x2="230" y2="220" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="1.5,1.5"/>
//               </g>
//             </g>
//           </svg>
//         </div>
//       </main>

//       {/* Cookie icon */}
//       <div className="cookie-icon">
//         <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//           <path d="M10 2C6 2 3 5 3 9C3 13 6 16 10 16C14 16 17 13 17 9C17 5 14 2 10 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
//           <circle cx="7" cy="7" r="1" fill="currentColor"/>
//           <circle cx="13" cy="6" r="1" fill="currentColor"/>
//           <circle cx="8" cy="12" r="1" fill="currentColor"/>
//         </svg>
//       </div>
//       </div>
//   )
// }
// export default App;
// import "./App.css";



// import React, { useState } from "react";
// import { Menu, X, Sun, Moon, Cookie } from "lucide-react";

// export default function App() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <div className={`app ${darkMode ? "dark" : ""}`}>
//       {/* ================= HEADER ================= */}
//       <header className="header">
//         {/* Logo */}
//         <div className="logo-section">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="lion-logo"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z"
//             />
//           </svg>
//           <span className="logo-text">Lion Agency</span>
//         </div>

//         {/* Controls */}
//         <div className="header-controls">
//           {/* Mode toggle */}
//           <div
//             className="mode-toggle"
//             onClick={() => setDarkMode(!darkMode)}
//           >
//             {darkMode ? (
//               <Sun className="toggle-icon" />
//             ) : (
//               <Moon className="toggle-icon" />
//             )}
//             <span className="switch-text">
//               {darkMode ? "Light" : "Dark"}
//             </span>
//           </div>

//           {/* Hamburger Menu */}
//           <button
//             className="menu-icon"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <X /> : <Menu />}
//           </button>
//         </div>
//       </header>

//       {/* ================= HERO / MAIN ================= */}
//       <main className="main-content">
//         <div className="geometric-lion">
//           <svg
//             width="100%"
//             height="100%"
//             viewBox="0 0 400 400"
//             className="lion-svg"
//           >
//             {/* Background particles */}
//             <g className="background-particles">
//               {[...Array(35)].map((_, i) => (
//                 <circle
//                   key={i}
//                   cx={50 + Math.random() * 300}
//                   cy={50 + Math.random() * 300}
//                   r="0.8"
//                   fill="#ef4444"
//                   opacity="0.4"
//                   className="particle"
//                 />
//               ))}
//             </g>

//             {/* Dots */}
//             <circle cx="200" cy="80" r="6" fill="#ef4444" className="dot red" />
//             <circle cx="320" cy="160" r="6" fill="#3b82f6" className="dot blue" />
//             <circle cx="280" cy="300" r="6" fill="#8b5cf6" className="dot purple" />
//             <circle cx="120" cy="300" r="6" fill="#1f2937" className="dot black" />
//             <circle cx="80" cy="160" r="6" fill="#ef4444" className="dot red" />
//             <circle cx="200" cy="200" r="6" fill="#3b82f6" className="dot blue" />
//             <circle cx="200" cy="360" r="6" fill="#8b5cf6" className="dot purple" />

//             {/* Connecting lines */}
//             <g className="connecting-lines" stroke="#9ca3af" strokeWidth="1">
//               <line x1="200" y1="80" x2="320" y2="160" />
//               <line x1="200" y1="80" x2="80" y2="160" />
//               <line x1="80" y1="160" x2="120" y2="300" />
//               <line x1="320" y1="160" x2="280" y2="300" />
//               <line x1="120" y1="300" x2="200" y2="200" />
//               <line x1="280" y1="300" x2="200" y2="200" />
//               <line x1="200" y1="360" x2="120" y2="300" />
//               <line x1="200" y1="360" x2="280" y2="300" />
//             </g>
//           </svg>
//         </div>
//       </main>

//       {/* ================= COOKIE ICON ================= */}
//       <Cookie className="cookie-icon" />

//       {/* ================= MOBILE MENU ================= */}
//       {menuOpen && (
//         <div className="mobile-menu">
//           <a href="#">Home</a>
//           <a href="#">Services</a>
//           <a href="#">About</a>
//           <a href="#">Contact</a>
//         </div>
//       )}
//     </div>
//   );
// }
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



