import React, { useState } from "react";
import { User, Lock, Mail, Eye, EyeOff } from "lucide-react";
import SocialButtons from "./SocialButtons";

export default function RegisterForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="auth-card">
      <h2 className="auth-title">Sign up</h2>

      <div className="auth-field">
        <Mail size={16} className="auth-field-icon" />
        <input type="email" placeholder="E-mail address" />
      </div>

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

      <p className="auth-terms">
        By signing up, you confirm that you've read and accepted our{" "}
        <a href="#" className="auth-link">
          User Notice
        </a>{" "}
        and <a href="#" className="auth-link">Privacy Policy</a>.
      </p>

      <button type="button" className="auth-submit">
        Register
      </button>

      <SocialButtons label="or sign up with" />

      <p className="auth-footer">
        Already have an account?{" "}
        <a href="#" className="auth-link" onClick={onSwitch}>
          Sign In
        </a>
      </p>
    </div>
  );
}
