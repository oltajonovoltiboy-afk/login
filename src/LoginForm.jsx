
import React, { useState } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import SocialButtons from "./SocialButtons";

export default function LoginForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="auth-card">
      <h2 className="auth-title">Log In</h2>

      <div className="auth-field">
        <User size={16} className="auth-field-icon" />
        <input type="text" placeholder="Username" />
      </div>

      <div className="auth-field">
        <Lock size={16} className="auth-field-icon" />
        <input type={showPw ? "text" : "password"} placeholder="Password" />
        <button
          type="button"
          className="auth-field-toggle"
          onClick={() => setShowPw((v) => !v)}
        >
          {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      <div className="auth-row">
        <label className="auth-checkbox">
          <input type="checkbox" />
          <span>Remember me</span>
        </label>
        <a href="#" className="auth-link">
          Forgot Password
        </a>
      </div>

      <button type="button" className="auth-submit">
        Log In
      </button>

      <SocialButtons label="or login with" />

      <p className="auth-footer">
        Don't have an account?{" "}
        <a href="#" className="auth-link" onClick={onSwitch}>
          Sign Up
        </a>
      </p>
    </div>
  );
}
