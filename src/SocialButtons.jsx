import React from "react";
import { FacebookIcon, GoogleIcon } from "./SocialIcons";

export default function SocialButtons({ label }) {
  return (
    <>
      <div className="auth-divider">
        <span>{label}</span>
      </div>
      <div className="auth-social-row">
        <button type="button" className="auth-social-btn">
          <FacebookIcon />
          <span>Facebook</span>
        </button>
        <button type="button" className="auth-social-btn">
          <GoogleIcon />
          <span>Google</span>
        </button>
      </div>
    </>
  );
}
