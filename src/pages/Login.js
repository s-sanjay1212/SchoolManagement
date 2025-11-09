import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUserAsync } from "../features/user/userSlice";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("admin@school.com");
  const [password, setPassword] = useState("admin123");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" | "error"

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    try {
      await dispatch(loginUserAsync({ email, password })).unwrap();
      setMessage("You successfully login");
      setMessageType("success");

      // Show success briefly before navigating
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      setMessage("User mail id or password is incorrect");
      setMessageType("error");
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="login-title">School Login</h2>
        <p className="login-subtitle">Enter your login password</p>

        {message && (
          <div className={`login-message ${messageType === "error" ? "error" : "success"}`}>
            {message}
          </div>
        )}

        <label className="login-label">Email</label>
        <input
          type="email"
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@school.com"
          required
        />

        <label className="login-label">Password</label>
        <input
          type="password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="admin123"
          required
        />

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
