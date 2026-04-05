import React, { useEffect, useState, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import translations from "../translations";

const Navbar = ({ onLoginClick }) => {
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("...");

  const { lang, setLang } = useContext(LanguageContext);
  const t = translations[lang];

  // 🔥 Map language → locale
  const localeMap = {
    en: "en-IN",
    hi: "hi-IN",
    od: "or-IN" // Odia locale
  };

  // ⏱ Date Time (Dynamic Language)
  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(
        new Date().toLocaleString(localeMap[lang], {
          dateStyle: "medium",
          timeStyle: "medium"
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [lang]); // 🔥 update when language changes

  // 📍 Location → Area Name
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );
        const data = await res.json();

        const area =
          data.address.suburb ||
          data.address.neighbourhood ||
          data.address.hamlet ||
          data.address.quarter ||
          "Unknown";

        setLocation(area);
      } catch {
        setLocation("Unavailable");
      }
    });
  }, []);

  return (
    <div className="navbar">
      <div className="left">
        {/* 🔥 FULLY TRANSLATED */}
        <span>📅 {t.date}: {dateTime}</span>

        <span>📍 {t.location}: {location}</span>

        <span>📌 {t.nearestSV}</span>

        <span>🕉 {t.prayerTime}</span>
      </div>

      <div className="right">
        {/* 🔥 Language Selector */}
        <select
          className="lang-dropdown"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="en">English</option>
          <option value="od">ଓଡ଼ିଆ</option>
          <option value="hi">हिंदी</option>
        </select>

        {/* 🔥 Login Button */}
        <button className="login-btn" onClick={onLoginClick}>
          {t.login}
        </button>
      </div>
    </div>
  );
};

export default Navbar;