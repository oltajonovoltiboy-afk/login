import React, { useState } from "react";
import Navbar from "./Navbar";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./auth-forms.css";

export default function AuthForms() {
  const [mode, setMode] = useState("login"); // "login" | "register"

  return (
    <div className="auth-page">
      <Navbar mode={mode} onModeChange={setMode} />

      <div className="auth-wrap">
        {mode === "login" ? (
          <LoginForm onSwitch={() => setMode("register")} />
        ) : (
          <RegisterForm onSwitch={() => setMode("login")} />
        )}
      </div>
    </div>
  );
}
