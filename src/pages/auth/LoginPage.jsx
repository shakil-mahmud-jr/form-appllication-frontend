import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [form, setForm] = useState({ nid: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: replace with real API call
    setTimeout(() => {
      localStorage.setItem("auth_token", "demo_token");
      setLoading(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50 flex flex-col">
      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-red-600 border-2 border-green-700 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="font-bold text-green-700 text-sm">{t("header.title")}</span>
          </Link>
          <Link to="/" className="text-gray-500 hover:text-green-700 text-sm transition">{t("login.backHome")}</Link>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-700 to-teal-600 px-8 py-8 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl">🔐</div>
              <h1 className="text-2xl font-black mb-1">{t("login.welcome")}</h1>
              <p className="text-green-100 text-sm">{t("login.subtitle")}</p>
            </div>

            <div className="px-8 py-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("login.nidLabel")}</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🪪</span>
                    <input type="text" placeholder={t("login.nidPlaceholder")} value={form.nid}
                      onChange={(e) => setForm({ ...form, nid: e.target.value })} required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{t("login.nidHint")}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("login.passLabel")}</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔑</span>
                    <input type={showPass ? "text" : "password"} placeholder={t("login.passPlaceholder")} value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })} required
                      className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      {showPass ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="button" className="text-xs text-green-600 hover:text-green-800 font-medium">{t("login.forgot")}</button>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full bg-gradient-to-r from-green-700 to-teal-600 text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition shadow-lg disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading
                    ? (<><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>{t("login.loggingIn")}</>)
                    : t("login.loginBtn")}
                </button>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-200"/>
                  <span className="text-xs text-gray-400">{t("login.orText")}</span>
                  <div className="flex-1 h-px bg-gray-200"/>
                </div>

                <button type="button" className="w-full border-2 border-green-200 text-green-700 font-semibold py-3 rounded-xl hover:bg-green-50 transition text-sm flex items-center justify-center gap-2">
                  {t("login.otpBtn")}
                </button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-6">
                {t("login.noAccount")}{" "}
                <Link to="/signup" className="text-green-700 font-bold hover:underline">{t("login.signupLink")}</Link>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-400">
            <span>🔒 {t("login.ssl")}</span>
            <span>🇧🇩 {t("login.verified")}</span>
            <span>✅ {t("login.trusted")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}