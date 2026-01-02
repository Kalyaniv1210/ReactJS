import { useState } from "react";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function submitForm() {
    if (!name || !email || !message) {
      alert("Please fill out all fields.");
    } else {
      alert("Message sent successfully, thank you!");
    }
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Login Form</h2>

      <input 
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input 
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input 
        type="password"
        placeholder="Enter your password"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      /><br /><br />

      <button onClick={submitForm}>SEND</button>
       <p style={{ marginTop: "1rem" }}>
          New here? <a href="#">Create an account</a>
        </p>
    </div>
  );
}

