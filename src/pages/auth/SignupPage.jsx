import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

const divisions = {
  bn: ["ঢাকা","চট্টগ্রাম","রাজশাহী","খুলনা","বরিশাল","সিলেট","রংপুর","ময়মনসিংহ"],
  en: ["Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh"],
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const [step, setStep] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName:"", nid:"", dob:"", phone:"", email:"", password:"", confirmPassword:"", division:"", otp:"", agree: false });
  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const steps = [t("signup.step1Label"), t("signup.step2Label"), t("signup.step3Label")];

  const nextStep = (e) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else {
      setLoading(true);
      // TODO: replace with real API call
      setTimeout(() => {
        localStorage.setItem("auth_token", "demo_token");
        setLoading(false);
        navigate("/dashboard");
      }, 1800);
    }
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
          <Link to="/" className="text-gray-500 hover:text-green-700 text-sm transition">{t("signup.backHome")}</Link>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-700 to-teal-600 px-8 py-7 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">📝</div>
                <div>
                  <h1 className="text-xl font-black">{t("signup.title")}</h1>
                  <p className="text-green-100 text-xs">{t("signup.subtitle")}</p>
                </div>
              </div>
              {/* Step Indicator */}
              <div className="flex items-center gap-2">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 flex-1">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= step ? "bg-yellow-400 text-green-900" : "bg-white/20 text-white/60"}`}>
                        {i < step ? "✓" : i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden sm:block ${i <= step ? "text-yellow-300" : "text-white/50"}`}>{s}</span>
                    </div>
                    {i < steps.length - 1 && <div className={`flex-1 h-0.5 rounded ${i < step ? "bg-yellow-400" : "bg-white/20"}`}/>}
                  </div>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="px-8 py-8">
              <form onSubmit={nextStep} className="space-y-4">

                {/* Step 1 */}
                {step === 0 && (
                  <>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">{t("signup.step1Heading")}</p>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.fullNameLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">👤</span>
                        <input type="text" placeholder={t("signup.fullNamePlaceholder")} value={form.fullName} onChange={(e) => update("fullName", e.target.value)} required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.nidLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🪪</span>
                        <input type="text" placeholder={t("signup.nidPlaceholder")} value={form.nid} onChange={(e) => update("nid", e.target.value)} required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.dobLabel")}</label>
                        <input type="date" value={form.dob} onChange={(e) => update("dob", e.target.value)} required
                          className="w-full px-3 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.divisionLabel")}</label>
                        <select value={form.division} onChange={(e) => update("division", e.target.value)} required
                          className="w-full px-3 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50">
                          <option value="">{t("signup.divisionPlaceholder")}</option>
                          {divisions[lang].map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {/* Step 2 */}
                {step === 1 && (
                  <>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">{t("signup.step2Heading")}</p>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.phoneLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">📱</span>
                        <input type="tel" placeholder={t("signup.phonePlaceholder")} value={form.phone} onChange={(e) => update("phone", e.target.value)} required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.emailLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">📧</span>
                        <input type="email" placeholder={t("signup.emailPlaceholder")} value={form.email} onChange={(e) => update("email", e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.passLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🔑</span>
                        <input type={showPass ? "text" : "password"} placeholder={t("signup.passPlaceholder")} value={form.password} onChange={(e) => update("password", e.target.value)} required minLength={8}
                          className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                          {showPass ? "🙈" : "👁️"}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.confirmPassLabel")}</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
                        <input type="password" placeholder={t("signup.confirmPassPlaceholder")} value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"/>
                      </div>
                      {form.confirmPassword && form.password !== form.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1">{t("signup.passMismatch")}</p>
                      )}
                    </div>
                  </>
                )}

                {/* Step 3 */}
                {step === 2 && (
                  <>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">{t("signup.step3Heading")}</p>
                    <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center mb-2">
                      <p className="text-sm font-semibold text-green-800 mb-1">📱 {t("signup.otpSent")}</p>
                      <p className="text-xs text-green-600">{t("signup.otpSentDesc")}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t("signup.otpLabel")}</label>
                      <input type="text" placeholder={t("signup.otpPlaceholder")} value={form.otp} onChange={(e) => update("otp", e.target.value)} required maxLength={6}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50 text-center text-lg tracking-widest font-bold"/>
                    </div>
                    <button type="button" className="text-xs text-green-600 hover:underline">{t("signup.resendOtp")}</button>
                    <div className="flex items-start gap-2 pt-2">
                      <input type="checkbox" id="agree" checked={form.agree} onChange={(e) => update("agree", e.target.checked)} required className="mt-0.5 accent-green-600"/>
                      <label htmlFor="agree" className="text-xs text-gray-500 leading-relaxed">
                        {t("signup.agreeText")}
                      </label>
                    </div>
                  </>
                )}

                {/* Nav Buttons */}
                <div className="flex gap-3 pt-2">
                  {step > 0 && (
                    <button type="button" onClick={() => setStep(step - 1)}
                      className="flex-1 border-2 border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition text-sm">
                      {t("signup.backBtn")}
                    </button>
                  )}
                  <button type="submit" disabled={loading || (step === 1 && form.password !== form.confirmPassword)}
                    className="flex-1 bg-gradient-to-r from-green-700 to-teal-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 text-sm">
                    {loading
                      ? (<><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>{t("signup.submitting")}</>)
                      : step < 2 ? t("signup.nextBtn") : t("signup.submitBtn")}
                  </button>
                </div>
              </form>

              <p className="text-center text-sm text-gray-500 mt-5">
                {t("signup.haveAccount")}{" "}
                <Link to="/login" className="text-green-700 font-bold hover:underline">{t("signup.loginLink")}</Link>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-400">
            <span>🔒 {t("signup.ssl")}</span>
            <span>🇧🇩 {t("signup.verified")}</span>
            <span>✅ {t("signup.trusted")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}