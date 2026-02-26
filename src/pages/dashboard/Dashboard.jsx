import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

const forms = [
  {
    id: 1,
    category: "চারিত্রিক সনদ",
    categoryEn: "Character Certificate",
    icon: "🏅",
    color: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    forms: [
      { name: "চারিত্রিক সনদ (ইউনিয়ন)", desc: "Union Parishad Character Certificate", time: "3-5 days" },
      { name: "চারিত্রিক সনদ (সিটি কর্পোরেশন)", desc: "City Corporation Character Certificate", time: "5-7 days" },
    ],
  },
  {
    id: 2,
    category: "টিন সার্টিফিকেট",
    categoryEn: "TIN Certificate",
    icon: "📋",
    color: "from-blue-500 to-indigo-600",
    bgLight: "bg-blue-50",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    forms: [
      { name: "নতুন টিন আবেদন", desc: "New TIN Registration Application", time: "7 days" },
      { name: "টিন সংশোধন", desc: "TIN Correction/Update", time: "5-7 days" },
    ],
  },
  {
    id: 3,
    category: "জন্ম নিবন্ধন",
    categoryEn: "Birth Registration",
    icon: "👶",
    color: "from-pink-500 to-rose-600",
    bgLight: "bg-pink-50",
    border: "border-pink-200",
    badge: "bg-pink-100 text-pink-700",
    forms: [
      { name: "জন্ম নিবন্ধন সনদ", desc: "Birth Registration Certificate", time: "3-5 days" },
      { name: "জন্ম নিবন্ধন সংশোধন", desc: "Birth Certificate Correction", time: "7-10 days" },
    ],
  },
  {
    id: 4,
    category: "মৃত্যু নিবন্ধন",
    categoryEn: "Death Registration",
    icon: "📜",
    color: "from-slate-500 to-gray-600",
    bgLight: "bg-slate-50",
    border: "border-slate-200",
    badge: "bg-slate-100 text-slate-700",
    forms: [
      { name: "মৃত্যু নিবন্ধন সনদ", desc: "Death Registration Certificate", time: "3-5 days" },
    ],
  },
  {
    id: 5,
    category: "নাগরিকত্ব সনদ",
    categoryEn: "Citizenship Certificate",
    icon: "📌",
    color: "from-green-600 to-emerald-700",
    bgLight: "bg-green-50",
    border: "border-green-200",
    badge: "bg-green-100 text-green-700",
    forms: [
      { name: "নাগরিকত্ব সনদ", desc: "Citizenship Certificate", time: "3-5 days" },
      { name: "স্থায়ী বাসিন্দা সনদ", desc: "Permanent Resident Certificate", time: "5-7 days" },
    ],
  },
  {
    id: 6,
    category: "ভূমি সংক্রান্ত",
    categoryEn: "Land & Property",
    icon: "🏠",
    color: "from-amber-500 to-orange-600",
    bgLight: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    forms: [
      { name: "খতিয়ান আবেদন", desc: "Land Record (Khatian) Application", time: "10-15 days" },
      { name: "নামজারি আবেদন", desc: "Mutation Application", time: "15-30 days" },
      { name: "দাখিলা", desc: "Land Tax Receipt", time: "1-2 days" },
    ],
  },
  {
    id: 7,
    category: "পাসপোর্ট সংক্রান্ত",
    categoryEn: "Passport Services",
    icon: "✈️",
    color: "from-violet-500 to-purple-600",
    bgLight: "bg-violet-50",
    border: "border-violet-200",
    badge: "bg-violet-100 text-violet-700",
    forms: [
      { name: "পাসপোর্ট আবেদন (নতুন)", desc: "New Passport Application (MRP)", time: "21-30 days" },
      { name: "পাসপোর্ট নবায়ন", desc: "Passport Renewal", time: "21-30 days" },
    ],
  },
  {
    id: 8,
    category: "ট্রেড লাইসেন্স",
    categoryEn: "Trade License",
    icon: "🏢",
    color: "from-cyan-500 to-sky-600",
    bgLight: "bg-cyan-50",
    border: "border-cyan-200",
    badge: "bg-cyan-100 text-cyan-700",
    forms: [
      { name: "ট্রেড লাইসেন্স (নতুন)", desc: "New Trade License Application", time: "7-10 days" },
      { name: "ট্রেড লাইসেন্স নবায়ন", desc: "Trade License Renewal", time: "3-5 days" },
    ],
  },
];

const stats = [
  { labelKey: "stat1", value: "24+",  icon: "📋" },
  { labelKey: "stat2", value: "8",    icon: "🗂️" },
  { labelKey: "stat3", value: "100%", icon: "🌐" },
  { labelKey: "stat4", value: "7",    icon: "⏱️" },
];

export default function Dashboard() {
  const { t, lang } = useLang();
  const bn = lang === "bn";

  const [search, setSearch] = useState("");

  // activeCategory is driven by Sidebar inside AppLayout via Outlet context
  const outletCtx = useOutletContext() || {};
  const activeCategory    = outletCtx.activeCategory    ?? "all";
  const setActiveCategory = outletCtx.setActiveCategory ?? (() => {});

  const filtered = forms.filter((cat) => {
    const matchCategory = activeCategory === "all" || cat.id === activeCategory;
    const matchSearch =
      search === "" ||
      cat.category.includes(search) ||
      cat.categoryEn.toLowerCase().includes(search.toLowerCase()) ||
      cat.forms.some(
        (f) =>
          f.name.includes(search) ||
          f.desc.toLowerCase().includes(search.toLowerCase())
      );
    return matchCategory && matchSearch;
  });

  return (
    // No wrapper div with min-h-screen — AppLayout provides that
    // No Header / Footer / Sidebar — AppLayout provides those
    <div className="w-full">

      {/* ── Hero Banner ── */}
      <div className="bg-gradient-to-r from-green-700 via-green-600 to-teal-600 text-white py-10 px-4 -mx-4 md:-mx-0 rounded-b-3xl mb-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-black mb-2">
            {t("dashboard.heroTitle")}
          </h1>
          <p className="text-green-100 text-sm mb-6">
            {t("dashboard.heroSub")}
          </p>
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("dashboard.searchPlaceholder")}
              className="w-full pl-12 pr-10 py-3 rounded-full text-gray-800 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-green-300"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">✕</button>
            )}
          </div>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <div className="text-lg font-black text-green-700">{s.value}</div>
                <div className="text-xs text-gray-500">{t(`dashboard.${s.labelKey}`)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile Category Pills ── */}
      <div className="flex gap-2 overflow-x-auto pb-3 md:hidden">
        <button
          onClick={() => setActiveCategory("all")}
          className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
            activeCategory === "all"
              ? "bg-green-700 text-white border-green-700"
              : "bg-white text-gray-600 border-gray-200"
          }`}
        >
          {t("dashboard.all")}
        </button>
        {forms.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
              activeCategory === cat.id
                ? "bg-green-700 text-white border-green-700"
                : "bg-white text-gray-600 border-gray-200"
            }`}
          >
            {cat.icon} {bn ? cat.category : cat.categoryEn}
          </button>
        ))}
      </div>

      {/* ── Empty State ── */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-lg font-medium">{t("dashboard.noFound")}</p>
          <p className="text-sm">{t("dashboard.noFoundSub")}</p>
          <button
            onClick={() => { setSearch(""); setActiveCategory("all"); }}
            className="mt-4 bg-green-700 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-green-800 transition"
          >
            {bn ? "সব দেখুন" : "Show All"}
          </button>
        </div>
      )}

      {/* ── Form Cards ── */}
      <div className="space-y-6">
        {filtered.map((cat) => (
          <div key={cat.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Category Header */}
            <div className={`bg-gradient-to-r ${cat.color} px-5 py-4 flex items-center gap-3`}>
              <span className="text-3xl">{cat.icon}</span>
              <div>
                <h2 className="text-white font-bold text-lg leading-tight">
                  {bn ? cat.category : cat.categoryEn}
                </h2>
                <p className="text-white/80 text-xs">
                  {bn ? cat.categoryEn : cat.category}
                </p>
              </div>
              <span className={`ml-auto ${cat.badge} text-xs font-semibold px-3 py-1 rounded-full`}>
                {cat.forms.length} {t("dashboard.forms")}
              </span>
            </div>

            {/* Form Items */}
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cat.forms.map((form, idx) => (
                <div
                  key={idx}
                  className={`${cat.bgLight} ${cat.border} border rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm leading-snug group-hover:text-green-700 transition">
                      {form.name}
                    </h3>
                    <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                      ⏱ {form.time}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{form.desc}</p>
                  <div className="flex gap-2">
                    <button className={`flex-1 bg-gradient-to-r ${cat.color} text-white text-xs font-semibold py-2 rounded-lg hover:opacity-90 transition`}>
                      {t("dashboard.applyBtn")}
                    </button>
                    <button className="px-3 py-2 bg-white border border-gray-200 text-gray-600 text-xs rounded-lg hover:bg-gray-50 transition">
                      {t("dashboard.detailsBtn")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Notice Banner ── */}
      {filtered.length > 0 && (
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start">
          <span className="text-2xl flex-shrink-0">⚠️</span>
          <div>
            <p className="font-semibold text-amber-800 text-sm">{t("dashboard.notice")}</p>
            <p className="text-amber-700 text-xs mt-1">{t("dashboard.noticeText")}</p>
          </div>
        </div>
      )}

    </div>
  );
}