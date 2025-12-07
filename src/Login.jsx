import React, { useState } from "react";
import { login } from "./api/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await login(username, password);
      localStorage.setItem("token", response.token);
      alert("Logged in!");
      window.location.href = "/todos"; 
    } catch (err) {
      setError(err.message || "login failed");
    }
  };
  return (
    <div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />

            <input 
            type="password"
            placeholder="paswword"
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            />
            <button type="submit">Login</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
