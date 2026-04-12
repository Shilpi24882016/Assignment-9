import { useState } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleUsername = (e) => {
    const value = e.target.value;
    setUsername(value);

    if (value.length < 3) {
      setErrors((prev) => ({
        ...prev,
        username: "Username must be at least 3 characters."
      }));
    } else {
      setErrors((prev) => ({ ...prev, username: "" }));
    }
  };

  const handleEmail = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value.includes("@")) {
      setErrors((prev) => ({
        ...prev,
        email: 'Please enter a valid email containing "@"'
      }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 8) {
      setErrors((prev) => ({
        ...prev,
        password: `Password is too short (${value.length}/8 characters)`
      }));
    } else {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
  };

  return (
    <div className="container">
      <h2>Create an Account</h2>

      <label>Username:</label>
      <input
        type="text"
        value={username}
        onChange={handleUsername}
        className={errors.username ? "input error-border" : "input"}
      />
      {errors.username && <p className="error">{errors.username}</p>}

      <label>Email:</label>
      <input
        type="text"
        value={email}
        onChange={handleEmail}
        className={errors.email ? "input error-border" : "input"}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label>Password:</label>
      <input
        type="password"
        value={password}
        onChange={handlePassword}
        className={errors.password ? "input error-border" : "input"}
      />
      {errors.password && <p className="error">{errors.password}</p>}

      <button className="btn">Register</button>
    </div>
  );
}