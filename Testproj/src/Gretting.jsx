import { useState } from "react";

// src/components/Greeting.jsx
function Greeting({ name, greeting = "Hello" }) {
    const[input,setInput] = useState("");
    
  return (
    <div>
      <h1>{greeting}, {name}</h1>
      <p data-testid="love">Welcome to our application</p>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter your name" />

      <p>I am a {input}</p>
      <button >Test Me</button>
    </div>
  );
}

export default Greeting;