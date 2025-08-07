import React from "react";
import logo from "../public/assets/stocky-logo.png";

function App() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <img src={logo} alt="StockyAI Logo" width="120" />
      <h1>Welcome to StockyAI</h1>
      <p>Your AI-powered finance assistant.</p>
    </div>
  );
}

export default App;