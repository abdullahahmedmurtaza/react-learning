import { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [passwordShow, setPasswordShow] = useState(false);

  function handleShow() {
    setPasswordShow((prev) => !prev);
  }

  return (
    <div className="login-box">
      <h1 className="header-text">Hello, welcome to my website</h1>

      <input type="text" placeholder="Email" className="input-field" />

      <div className="password-row">
        <input
          type={passwordShow ? "text" : "password"}
          placeholder="Password"
          className="input-field"
        />
        <button type="button" onClick={handleShow} className="toggle-btn">
          {passwordShow ? "Hide" : "Show"}
        </button>
      </div>

      <button type="button" className="button">Login</button>
      <button type="button" className="button">Sign Up</button>
    </div>
  );
}

export default LoginForm;