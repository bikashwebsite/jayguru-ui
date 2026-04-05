import React, { useState } from "react";
import ReactDOM from "react-dom";

const LoginModal = ({ onClose, t }) => {
  const [user, setUser] = useState({
    userType: "personal",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log(user);
    alert("Login clicked (backend later)");
  };

  return ReactDOM.createPortal(
    <div className="modal">
      <div className="custom-modal-content">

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

        {/* 🔥 UPDATED LINKS SECTION */}
        <div className="auth-links">
          <a href="#">{t.forgot}</a>
          <span>|</span>
          <a href="#">{t.register || "Register"}</a>
        </div>

      </div>
    </div>,
    document.body
  );
};

export default LoginModal;