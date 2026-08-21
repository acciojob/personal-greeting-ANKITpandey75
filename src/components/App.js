import React, { useState } from "react";
import './../styles/App.css';

function PersonalizedGreeting() {
  const [name, setName] = useState("");

  return (
    <div>
      <label htmlFor="name">Enter your name:</label>
      <br />
      <input
        id="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      {name.trim() && <h2>Hello, {name}!</h2>}
    </div>
  );
}

export default PersonalizedGreeting;