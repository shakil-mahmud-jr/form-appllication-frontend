import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const features = [
    { icon: "📋", title: t("landing.feat1Title"), desc: t("landing.feat1Desc") },
    { icon: "⚡", title: t("landing.feat2Title"), desc: t("landing.feat2Desc") },
    { icon: "🔔", title: t("landing.feat3Title"), desc: t("landing.feat3Desc") },
    { icon: "🔒", title: t("landing.feat4Title"), desc: t("landing.feat4Desc") },
  ];

  const stats = [
    { value: t("landing.stat1Val"), label: t("landing.stat1Label") },
    { value: t("landing.stat2Val"), label: t("landing.stat2Label") },
    { value: t("landing.stat3Val"), label: t("landing.stat3Label") },
    { value: t("landing.stat4Val"), label: t("landing.stat4Label") },
  ];

  const steps = [
    { num: "০১", title: t("landing.step1Title"), desc: t("landing.step1Desc") },
    { num: "০২", title: t("landing.step2Title"), desc: t("landing.step2Desc") },
    { num: "০৩", title: t("landing.step3Title"), desc: t("landing.step3Desc") },
    { num: "০৪", title: t("landing.step4Title"), desc: t("landing.step4Desc") },
  ];

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-red-600 border-2 border-green-700 flex items-center justify-center flex-shrink-0">
              <div className="w-3.5 h-3.5 rounded-full bg-green-600"></div>
            </div>
            <div>
              <div className="font-bold text-green-700 text-sm leading-tight">{t("header.title")}</div>
              <div className="text-gray-400 text-xs hidden sm:block">{t("header.subtitle")}</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <button onClick={() => navigate("/")}      className="hover:text-green-700 transition">{t("landing.navHome")}</button>
            <button onClick={() => navigate("/forms")} className="hover:text-green-700 transition">{t("landing.navForms")}</button>
            <a href="#help"                            className="hover:text-green-700 transition">{t("landing.navHelp")}</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/login")}  className="text-green-700 font-semibold text-sm px-4 py-2 rounded-full hover:bg-green-50 transition">
              {t("landing.login")}
            </button>
            <button onClick={() => navigate("/signup")} className="bg-green-700 text-white font-semibold text-sm px-4 py-2 rounded-full hover:bg-green-800 transition shadow">
              {t("landing.register")}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-32 -left-16 w-80 h-80 bg-white/5 rounded-full" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32 text-center">
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/30">
              {t("landing.badge")}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight mb-4">
              {t("landing.heroTitle1")}<br />
              <span className="text-yellow-300">{t("landing.heroTitle2")}</span>
            </h1>
            <p className="text-green-100 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              {t("landing.heroSub")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => navigate("/signup")} className="bg-yellow-400 text-green-900 font-bold px-8 py-3.5 rounded-full text-base hover:bg-yellow-300 transition shadow-xl">
                {t("landing.startFree")}
              </button>
              <button onClick={() => navigate("/forms")} className="bg-white/20 backdrop-blur text-white font-semibold px-8 py-3.5 rounded-full text-base hover:bg-white/30 transition border border-white/40">
                {t("landing.viewForms")}
              </button>
            </div>
          </div>
          <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {["📜 চারিত্রিক সনদ", "👶 জন্ম নিবন্ধন", "✈️ পাসপোর্ট", "🏠 ভূমি সেবা"].map((item, i) => (
              <div key={i} className="bg-white/15 backdrop-blur border border-white/25 rounded-2xl px-3 py-3 text-sm font-medium">{item}</div>
            ))}
          </div>
        </div>
        <div className="relative h-16 overflow-hidden">
          <svg viewBox="0 0 1440 64" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="p-4">
              <div className="text-3xl font-black text-green-700 mb-1">{s.value}</div>
              <div className="text-sm font-semibold text-gray-700">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">{t("landing.whyTitle")}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-800 text-base mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">{t("landing.howTitle")}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-green-100 z-0"/>
            {steps.map((s, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-700 text-white font-black text-lg flex items-center justify-center mx-auto mb-4 shadow-lg">{s.num}</div>
                <h3 className="font-bold text-gray-800 text-base mb-1">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-teal-600 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-3">{t("landing.ctaTitle")}</h2>
          <p className="text-green-100 text-sm mb-8">{t("landing.ctaSub")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => navigate("/signup")} className="bg-yellow-400 text-green-900 font-bold px-8 py-3.5 rounded-full hover:bg-yellow-300 transition shadow-xl">
              {t("landing.ctaBtn")}
            </button>
            <button onClick={() => navigate("/login")} className="bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/30 transition border border-white/40">
              {t("landing.ctaLogin")}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-bold text-base mb-2">🇧🇩 {t("footer.title")}</div>
            <p className="text-green-300 text-xs">{t("footer.govName")}<br/>{t("footer.govNameEn")}</p>
          </div>
          <div>
            <div className="font-semibold mb-2 text-green-200">{t("footer.quickLinks")}</div>
            <ul className="space-y-1 text-green-300 text-xs">
              <li><button onClick={() => navigate("/forms")}  className="hover:text-white transition">{t("landing.navForms")}</button></li>
              <li><button onClick={() => navigate("/login")}  className="hover:text-white transition">{t("landing.login")}</button></li>
              <li><button onClick={() => navigate("/signup")} className="hover:text-white transition">{t("landing.register")}</button></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2 text-green-200">{t("footer.contact")}</div>
            <p className="text-green-300 text-xs">{t("footer.helpline")}: 16555<br/>{t("footer.email")}: support@govt.bd</p>
          </div>
        </div>
        <div className="text-center text-green-500 text-xs mt-6 border-t border-green-800 pt-4">{t("footer.copyright")}</div>
      </footer>
    </div>
  );
}