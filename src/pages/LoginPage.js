import React, { useState, useContext } from "react";
import LoginModal from "../components/LoginModal";
import Navbar from "../components/Navbar";
import "../styles/LoginPage.css";
import { LanguageContext } from "../context/LanguageContext";
import translations from "../translations";

const LoginPage = () => {
  const [showLogin, setShowLogin] = useState(false);

  const { lang } = useContext(LanguageContext);
  const t = translations[lang];

  return (
    <>
      <div className="app-container">

        <Navbar onLoginClick={() => {
          console.log("Clicked");
          setShowLogin(true);
        }} />

        <h1 className="title" style={{ opacity: showLogin ? 0.5 : 1 }}>
          {t.jayguru}
        </h1>

      </div>

      {showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)} 
          t={t} 
        />
      )}
    </>
  );
};

export default LoginPage;