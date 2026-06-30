import React from "react";

export default function Navbar({ mode, onModeChange }) {
  return (
    <div className="auth-nav">
      <div className="auth-brand">
        <div className="auth-brand-logo">
          <span>◇</span>
        </div>
        <div className="auth-brand-text">
          <strong>Admin</strong>
          <small>ecommerce</small>
        </div>
      </div>
      <div className="auth-nav-links">
        <a>Home</a>
        <a>Help</a>
        <a
          className={mode === "login" ? "active" : ""}
          onClick={() => onModeChange("login")}
        >
          Login
        </a>
        <a
          className={mode === "register" ? "active" : ""}
          onClick={() => onModeChange("register")}
        >
          Register
        </a>
      </div>
    </div>
  );
}
