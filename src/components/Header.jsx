import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

const languages = [
  { code: "bn", label: "বাংলা", sublabel: "Bangla" },
  { code: "en", label: "English", sublabel: "ইংরেজি" },
];

export default function Header({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (code) => {
    if (code !== lang) toggle();
    setDropdownOpen(false);
  };

  const currentLang = languages.find((l) => l.code === lang);

  return (
    <nav className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-3">
          {setSidebarOpen && (
            <button className="md:hidden text-white text-2xl leading-none" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-red-600 border-2 border-white flex items-center justify-center flex-shrink-0">
              <div className="w-3.5 h-3.5 rounded-full bg-green-400"></div>
            </div>
            <div>
              <div className="font-bold text-base leading-tight">{t("header.title")}</div>
              <div className="text-green-200 text-xs hidden sm:block">{t("header.subtitle")}</div>
            </div>
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:flex items-center gap-5 text-sm mr-2">
            <Link to="/"          className="hover:text-green-200 transition">{t("header.home")}</Link>
            <Link to="/forms"     className="hover:text-green-200 transition">{t("header.myApps")}</Link>
            <Link to="/help"      className="hover:text-green-200 transition">{t("header.help")}</Link>
          </div>

          {/* Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{ backgroundColor: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.35)" }}
              className="flex items-center gap-1.5 text-white text-xs font-bold px-3 py-2 rounded-full hover:opacity-90 transition-all"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="1.8"/>
                <path strokeWidth="1.8" d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
              </svg>
              <span>{currentLang.label}</span>
              <svg className={`w-3 h-3 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-2xl overflow-hidden z-50"
                style={{ animation: "fadeSlideIn 0.15s ease-out forwards" }}>
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{t("header.selectLang")}</p>
                </div>
                {languages.map((language) => {
                  const isActive = language.code === lang;
                  return (
                    <button key={language.code} onClick={() => handleSelect(language.code)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${isActive ? "bg-green-50" : "hover:bg-gray-50"}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${isActive ? "bg-green-700 text-white" : "bg-gray-100 text-gray-600"}`}>
                        {language.code === "bn" ? "বা" : "EN"}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-bold leading-tight ${isActive ? "text-green-700" : "text-gray-800"}`}>{language.label}</div>
                        <div className="text-xs text-gray-400">{language.sublabel}</div>
                      </div>
                      {isActive && (
                        <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button onClick={() => navigate("/login")} className="text-white font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-green-600 transition hidden md:block">
            {t("header.login")}
          </button>
          <button onClick={() => navigate("/signup")} className="bg-white text-green-700 font-semibold px-4 py-1.5 rounded-full text-sm hover:bg-green-50 transition">
            {t("header.register")}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}