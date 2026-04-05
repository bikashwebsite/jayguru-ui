import React, { useState } from "react";
import ReactDOM from "react-dom";

const LoginModal = ({ onClose, t }) => {
  const [isRegister, setIsRegister] = useState(false);

  const [user, setUser] = useState({
    userType: "personal",
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (isRegister) {
      console.log("Register Data:", user);
      alert("Register clicked");
    } else {
      console.log("Login Data:", user);
      alert("Login clicked");
    }
  };

  return ReactDOM.createPortal(
    <div className="modal">

      <div className={`flip-container ${isRegister ? "flipped" : ""}`}>
        <div className="flip-card">

          {/* ================= LOGIN SIDE ================= */}
          <div className="custom-modal-content front">
            <h3>{t.login}</h3>

            <select name="userType" onChange={handleChange}>
              <option value="personal">{t.personal}</option>
              <option value="sv">{t.sv}</option>
            </select>

            <input
              type="email"
              name="email"
              placeholder={t.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder={t.password}
              onChange={handleChange}
            />

            <div className="btn-group">
              <button onClick={handleSubmit}>{t.submit}</button>
              <button onClick={onClose}>{t.cancel}</button>
            </div>

            <div className="auth-links">
              <a href="#">{t.forgot}</a>
              <span>|</span>
              <a href="#" onClick={() => setIsRegister(true)}>
                {t.register || "Register"}
              </a>
            </div>
          </div>

          {/* ================= REGISTER SIDE ================= */}
          <div className="custom-modal-content back">
            <h3>{t.register || "Register"}</h3>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
            />

            <div className="btn-group">
              <button onClick={handleSubmit}>Register</button>
              <button onClick={() => setIsRegister(false)}>Back</button>
            </div>

            <div className="auth-links">
              <a href="#" onClick={() => setIsRegister(false)}>
                Back to Login
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>,
    document.body
  );
};

export default LoginModal;