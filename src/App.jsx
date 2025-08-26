import React from "react";
import Counter from "./Counter";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">Ekunola Paul </div>
        <ul className="nav-links">
          <li>
            <a href="#counter">Counter</a>
          </li>
        </ul>
      </nav>

      <Counter />

      <footer className="footer">
        <p>
          Designed by:{" "}
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            Ekunola Paul
          </a>{" "}
          © 2023
        </p>
        <div className="footer-icons">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-twitter"></i>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
