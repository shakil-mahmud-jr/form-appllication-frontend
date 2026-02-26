import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

// ── Data ──────────────────────────────────────────────────────────────────────
const allForms = [
  {
    id: 1,
    category: "চারিত্রিক সনদ",
    categoryEn: "Character Certificate",
    icon: "🏅",
    color: "from-emerald-500 to-teal-600",
    solidColor: "bg-emerald-600",
    bgLight: "bg-emerald-50",
    border: "border-emerald-200",
    textColor: "text-emerald-700",
    badgeBg: "bg-emerald-100",
    forms: [
      {
        name: "চারিত্রিক সনদ (ইউনিয়ন)",
        nameEn: "Character Certificate (Union)",
        desc: "ইউনিয়ন পরিষদ কর্তৃক প্রদত্ত চারিত্রিক সনদ।",
        descEn: "Character certificate issued by Union Parishad.",
        time: "৩-৫ দিন",
        timeEn: "3-5 Days",
        fee: "বিনামূল্যে",
        feeEn: "Free",
        docs: ["জাতীয় পরিচয়পত্র", "আবেদন ফর্ম"],
        docsEn: ["National ID Card", "Application Form"],
      },
      {
        name: "চারিত্রিক সনদ (সিটি কর্পোরেশন)",
        nameEn: "Character Certificate (City Corp.)",
        desc: "সিটি কর্পোরেশন কর্তৃক প্রদত্ত চারিত্রিক সনদ।",
        descEn: "Character certificate issued by City Corporation.",
        time: "৫-৭ দিন",
        timeEn: "5-7 Days",
        fee: "৫০ টাকা",
        feeEn: "BDT 50",
        docs: ["জাতীয় পরিচয়পত্র", "ওয়ার্ড কাউন্সিলর সনদ"],
        docsEn: ["National ID Card", "Ward Councilor Certificate"],
      },
    ],
  },
  {
    id: 2,
    category: "টিন সার্টিফিকেট",
    categoryEn: "TIN Certificate",
    icon: "📋",
    color: "from-blue-500 to-indigo-600",
    solidColor: "bg-blue-600",
    bgLight: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-700",
    badgeBg: "bg-blue-100",
    forms: [
      {
        name: "নতুন টিন আবেদন",
        nameEn: "New TIN Application",
        desc: "ব্যক্তি বা প্রতিষ্ঠানের জন্য নতুন কর শনাক্তকারী নম্বর।",
        descEn: "New Tax Identification Number for individuals or organizations.",
        time: "৭ দিন",
        timeEn: "7 Days",
        fee: "বিনামূল্যে",
        feeEn: "Free",
        docs: ["জাতীয় পরিচয়পত্র", "ছবি", "ঠিকানার প্রমাণ"],
        docsEn: ["National ID", "Photo", "Address Proof"],
      },
      {
        name: "টিন সংশোধন",
        nameEn: "TIN Correction",
        desc: "বিদ্যমান TIN তথ্য সংশোধন বা আপডেট।",
        descEn: "Correction or update of existing TIN information.",
        time: "৫-৭ দিন",
        timeEn: "5-7 Days",
        fee: "বিনামূল্যে",
        feeEn: "Free",
        docs: ["পুরাতন TIN সার্টিফিকেট", "জাতীয় পরিচয়পত্র"],
        docsEn: ["Old TIN Certificate", "National ID"],
      },
    ],
  },
  {
    id: 3,
    category: "জন্ম নিবন্ধন",
    categoryEn: "Birth Registration",
    icon: "👶",
    color: "from-pink-500 to-rose-600",
    solidColor: "bg-pink-600",
    bgLight: "bg-pink-50",
    border: "border-pink-200",
    textColor: "text-pink-700",
    badgeBg: "bg-pink-100",
    forms: [
      {
        name: "জন্ম নিবন্ধন সনদ",
        nameEn: "Birth Registration Certificate",
        desc: "নাগরিকের জন্মের আনুষ্ঠানিক নিবন্ধন সনদ।",
        descEn: "Official birth registration certificate for citizens.",
        time: "৩-৫ দিন",
        timeEn: "3-5 Days",
        fee: "২৫ টাকা",
        feeEn: "BDT 25",
        docs: ["হাসপাতাল সনদ", "পিতামাতার NID", "ওয়ার্ড সনদ"],
        docsEn: ["Hospital Certificate", "Parent NID", "Ward Certificate"],
      },
      {
        name: "জন্ম নিবন্ধন সংশোধন",
        nameEn: "Birth Certificate Correction",
        desc: "জন্ম নিবন্ধনের ভুল তথ্য সংশোধন।",
        descEn: "Correction of incorrect information in birth registration.",
        time: "৭-১০ দিন",
        timeEn: "7-10 Days",
        fee: "১০০ টাকা",
        feeEn: "BDT 100",
        docs: ["পুরানো সনদ", "আদালতের হলফনামা", "NID"],
        docsEn: ["Old Certificate", "Court Affidavit", "NID"],
      },
    ],
  },
  {
    id: 4,
    category: "মৃত্যু নিবন্ধন",
    categoryEn: "Death Registration",
    icon: "📜",
    color: "from-slate-500 to-gray-600",
    solidColor: "bg-slate-600",
    bgLight: "bg-slate-50",
    border: "border-slate-200",
    textColor: "text-slate-700",
    badgeBg: "bg-slate-100",
    forms: [
      {
        name: "মৃত্যু নিবন্ধন সনদ",
        nameEn: "Death Registration Certificate",
        desc: "মৃত ব্যক্তির আনুষ্ঠানিক মৃত্যু নিবন্ধন।",
        descEn: "Official death registration of the deceased person.",
        time: "৩-৫ দিন",
        timeEn: "3-5 Days",
        fee: "২৫ টাকা",
        feeEn: "BDT 25",
        docs: ["হাসপাতাল সনদ", "মৃত ব্যক্তির NID", "আবেদনকারীর NID"],
        docsEn: ["Hospital Certificate", "Deceased NID", "Applicant NID"],
      },
    ],
  },
  {
    id: 5,
    category: "নাগরিকত্ব সনদ",
    categoryEn: "Citizenship Certificate",
    icon: "📌",
    color: "from-green-600 to-emerald-700",
    solidColor: "bg-green-700",
    bgLight: "bg-green-50",
    border: "border-green-200",
    textColor: "text-green-700",
    badgeBg: "bg-green-100",
    forms: [
      {
        name: "নাগরিকত্ব সনদ",
        nameEn: "Citizenship Certificate",
        desc: "বাংলাদেশের নাগরিক হিসেবে সনদ।",
        descEn: "Certificate of Bangladeshi citizenship.",
        time: "৩-৫ দিন",
        timeEn: "3-5 Days",
        fee: "বিনামূল্যে",
        feeEn: "Free",
        docs: ["জাতীয় পরিচয়পত্র", "ভোটার স্লিপ"],
        docsEn: ["National ID", "Voter Slip"],
      },
      {
        name: "স্থায়ী বাসিন্দা সনদ",
        nameEn: "Permanent Resident Certificate",
        desc: "নির্দিষ্ট এলাকায় স্থায়ী বাসিন্দার সনদ।",
        descEn: "Certificate of permanent residency in a specific area.",
        time: "৫-৭ দিন",
        timeEn: "5-7 Days",
        fee: "৫০ টাকা",
        feeEn: "BDT 50",
        docs: ["জাতীয় পরিচয়পত্র", "ইউটিলিটি বিল"],
        docsEn: ["National ID", "Utility Bill"],
      },
    ],
  },
  {
    id: 6,
    category: "ভূমি সংক্রান্ত",
    categoryEn: "Land & Property",
    icon: "🏠",
    color: "from-amber-500 to-orange-600",
    solidColor: "bg-amber-600",
    bgLight: "bg-amber-50",
    border: "border-amber-200",
    textColor: "text-amber-700",
    badgeBg: "bg-amber-100",
    forms: [
      {
        name: "খতিয়ান আবেদন",
        nameEn: "Khatian (Land Record) Application",
        desc: "জমির খতিয়ান বা রেকর্ড অনুলিপির আবেদন।",
        descEn: "Application for land record (Khatian) copy.",
        time: "১০-১৫ দিন",
        timeEn: "10-15 Days",
        fee: "২০০ টাকা",
        feeEn: "BDT 200",
        docs: ["দলিল", "NID", "ডিসি অফিস ফর্ম"],
        docsEn: ["Deed", "NID", "DC Office Form"],
      },
      {
        name: "নামজারি আবেদন",
        nameEn: "Mutation Application",
        desc: "জমির মালিকানা পরিবর্তনের জন্য নামজারি।",
        descEn: "Mutation for change of land ownership.",
        time: "১৫-৩০ দিন",
        timeEn: "15-30 Days",
        fee: "১০০০ টাকা",
        feeEn: "BDT 1000",
        docs: ["দলিল", "খতিয়ান", "NID", "ওয়ারিশ সনদ"],
        docsEn: ["Deed", "Khatian", "NID", "Heir Certificate"],
      },
      {
        name: "দাখিলা (ভূমি কর রশিদ)",
        nameEn: "Dakhila (Land Tax Receipt)",
        desc: "বার্ষিক ভূমি উন্নয়ন কর প্রদানের রশিদ।",
        descEn: "Annual land development tax payment receipt.",
        time: "১-২ দিন",
        timeEn: "1-2 Days",
        fee: "পরিমাণ অনুযায়ী",
        feeEn: "As per land size",
        docs: ["খতিয়ান নম্বর", "NID"],
        docsEn: ["Khatian Number", "NID"],
      },
    ],
  },
  {
    id: 7,
    category: "পাসপোর্ট সংক্রান্ত",
    categoryEn: "Passport Services",
    icon: "✈️",
    color: "from-violet-500 to-purple-600",
    solidColor: "bg-violet-600",
    bgLight: "bg-violet-50",
    border: "border-violet-200",
    textColor: "text-violet-700",
    badgeBg: "bg-violet-100",
    forms: [
      {
        name: "পাসপোর্ট আবেদন (নতুন)",
        nameEn: "New Passport Application (MRP)",
        desc: "মেশিন রিডেবল পাসপোর্টের জন্য নতুন আবেদন।",
        descEn: "New application for Machine Readable Passport.",
        time: "২১-৩০ দিন",
        timeEn: "21-30 Days",
        fee: "৩,৪৫০ টাকা",
        feeEn: "BDT 3,450",
        docs: ["NID / জন্ম সনদ", "ছবি", "পুরানো পাসপোর্ট (থাকলে)"],
        docsEn: ["NID / Birth Cert.", "Photo", "Old Passport (if any)"],
      },
      {
        name: "পাসপোর্ট নবায়ন",
        nameEn: "Passport Renewal",
        desc: "মেয়াদোত্তীর্ণ পাসপোর্ট নবায়নের আবেদন।",
        descEn: "Application for renewal of expired passport.",
        time: "২১-৩০ দিন",
        timeEn: "21-30 Days",
        fee: "৩,৪৫০ টাকা",
        feeEn: "BDT 3,450",
        docs: ["পুরানো পাসপোর্ট", "NID", "ছবি"],
        docsEn: ["Old Passport", "NID", "Photo"],
      },
    ],
  },
  {
    id: 8,
    category: "ট্রেড লাইসেন্স",
    categoryEn: "Trade License",
    icon: "🏢",
    color: "from-cyan-500 to-sky-600",
    solidColor: "bg-cyan-600",
    bgLight: "bg-cyan-50",
    border: "border-cyan-200",
    textColor: "text-cyan-700",
    badgeBg: "bg-cyan-100",
    forms: [
      {
        name: "ট্রেড লাইসেন্স (নতুন)",
        nameEn: "New Trade License",
        desc: "নতুন ব্যবসা পরিচালনার জন্য ট্রেড লাইসেন্স।",
        descEn: "Trade license for starting a new business.",
        time: "৭-১০ দিন",
        timeEn: "7-10 Days",
        fee: "৫০০-৫০০০ টাকা",
        feeEn: "BDT 500-5000",
        docs: ["NID", "ব্যবসার ঠিকানার প্রমাণ", "ছবি"],
        docsEn: ["NID", "Business Address Proof", "Photo"],
      },
      {
        name: "ট্রেড লাইসেন্স নবায়ন",
        nameEn: "Trade License Renewal",
        desc: "বিদ্যমান ট্রেড লাইসেন্সের বার্ষিক নবায়ন।",
        descEn: "Annual renewal of existing trade license.",
        time: "৩-৫ দিন",
        timeEn: "3-5 Days",
        fee: "৫০০-৫০০০ টাকা",
        feeEn: "BDT 500-5000",
        docs: ["পুরানো লাইসেন্স", "কর পরিশোধ রশিদ"],
        docsEn: ["Old License", "Tax Payment Receipt"],
      },
    ],
  },
];

// ── Modal Component ────────────────────────────────────────────────────────────
function FormDetailModal({ form, category, onClose, lang }) {
  if (!form) return null;
  const bn = lang === "bn";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "modalIn 0.2s ease-out forwards" }}
      >
        {/* Modal Header */}
        <div className={`bg-gradient-to-r ${category.color} px-6 py-5 text-white`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/70 text-xs mb-1">{category.category} / {category.categoryEn}</p>
              <h2 className="text-xl font-black leading-tight">
                {bn ? form.name : form.nameEn}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/20 transition text-white text-lg font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed">
            {bn ? form.desc : form.descEn}
          </p>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`${category.bgLight} ${category.border} border rounded-2xl p-4`}>
              <p className="text-xs text-gray-400 mb-1">{bn ? "প্রক্রিয়াকরণ সময়" : "Processing Time"}</p>
              <p className={`font-bold text-base ${category.textColor}`}>
                ⏱ {bn ? form.time : form.timeEn}
              </p>
            </div>
            <div className={`${category.bgLight} ${category.border} border rounded-2xl p-4`}>
              <p className="text-xs text-gray-400 mb-1">{bn ? "ফি" : "Fee"}</p>
              <p className={`font-bold text-base ${category.textColor}`}>
                💰 {bn ? form.fee : form.feeEn}
              </p>
            </div>
          </div>

          {/* Required Documents */}
          <div>
            <p className="text-sm font-bold text-gray-700 mb-3">
              📎 {bn ? "প্রয়োজনীয় কাগজপত্র" : "Required Documents"}
            </p>
            <ul className="space-y-2">
              {(bn ? form.docs : form.docsEn).map((doc, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className={`w-5 h-5 rounded-full ${category.solidColor} text-white text-xs flex items-center justify-center font-bold flex-shrink-0`}>
                    {i + 1}
                  </span>
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-1">
            <button
              className={`flex-1 bg-gradient-to-r ${category.color} text-white font-bold py-3.5 rounded-2xl hover:opacity-90 transition shadow-lg text-sm`}
            >
              {bn ? "আবেদন করুন →" : "Apply Now →"}
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3.5 border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition text-sm"
            >
              {bn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function FormsPage() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const bn = lang === "bn";

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
  const [selectedForm, setSelectedForm] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const openModal = (form, category) => {
    setSelectedForm(form);
    setSelectedCategory(category);
  };
  const closeModal = () => {
    setSelectedForm(null);
    setSelectedCategory(null);
  };

  const filtered = allForms
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      forms: cat.forms.filter((f) => {
        if (!search) return true;
        const q = search.toLowerCase();
        return (
          f.name.includes(search) ||
          f.nameEn.toLowerCase().includes(q) ||
          f.desc.includes(search) ||
          f.descEn.toLowerCase().includes(q) ||
          cat.category.includes(search) ||
          cat.categoryEn.toLowerCase().includes(q)
        );
      }),
    }))
    .filter((cat) => cat.forms.length > 0);

  const totalForms = filtered.reduce((acc, c) => acc + c.forms.length, 0);

  return (
    <>
      {/* ── Hero: genuinely full-bleed, no max-w wrapper ── */}
      <div className="bg-gradient-to-r from-green-700 via-green-600 to-teal-600 text-white w-full">
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-green-200 text-xs mb-4">
            <button onClick={() => navigate("/")} className="hover:text-white transition">
              {bn ? "হোম" : "Home"}
            </button>
            <span>/</span>
            <span className="text-white font-medium">{bn ? "ফর্মসমূহ" : "Forms"}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black mb-1">
                {bn ? "সকল সরকারি ফর্ম" : "All Government Forms"}
              </h1>
              <p className="text-green-100 text-sm">
                {bn
                  ? "প্রয়োজনীয় ফর্মটি খুঁজে নিন এবং সহজেই আবেদন করুন"
                  : "Find the form you need and apply with ease"}
              </p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white/20 backdrop-blur rounded-2xl px-4 py-2 text-center">
                <div className="text-xl font-black">{allForms.length}</div>
                <div className="text-green-100 text-xs">{bn ? "বিভাগ" : "Categories"}</div>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-2xl px-4 py-2 text-center">
                <div className="text-xl font-black">{allForms.reduce((a, c) => a + c.forms.length, 0)}+</div>
                <div className="text-green-100 text-xs">{bn ? "ফর্ম" : "Forms"}</div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6 relative max-w-2xl">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={bn ? "ফর্ম খুঁজুন... (যেমন: পাসপোর্ট, TIN, জন্ম নিবন্ধন)" : "Search forms... (e.g. Passport, TIN, Birth Registration)"}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-gray-800 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-green-300"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg">✕</button>
            )}
          </div>
        </div>

        {/* Wave */}
        <div className="h-8 relative overflow-hidden">
          <svg viewBox="0 0 1440 32" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path d="M0,16 C360,32 1080,0 1440,16 L1440,32 L0,32 Z" fill="#f9fafb"/>
          </svg>
        </div>
      </div>

      {/* ── Sticky Category Filter Strip ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-16 z-30 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition ${
                activeCategory === "all" ? "bg-green-700 text-white shadow" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {bn ? "সকল" : "All"}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeCategory === "all" ? "bg-white/25 text-white" : "bg-gray-200 text-gray-500"}`}>
                {allForms.reduce((a, c) => a + c.forms.length, 0)}
              </span>
            </button>
            {allForms.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition ${
                  activeCategory === cat.id ? "bg-green-700 text-white shadow" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>{cat.icon}</span>
                <span className="hidden sm:block">{bn ? cat.category : cat.categoryEn}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeCategory === cat.id ? "bg-white/25 text-white" : "bg-gray-200 text-gray-500"}`}>
                  {cat.forms.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-6 py-6 w-full">

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            {search
              ? (bn ? `"${search}" এর জন্য ${totalForms}টি ফর্ম পাওয়া গেছে` : `${totalForms} forms found for "${search}"`)
              : (bn ? `${totalForms}টি ফর্ম দেখানো হচ্ছে` : `Showing ${totalForms} forms`)}
          </p>
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
            <button onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${viewMode === "grid" ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              ▦ {bn ? "গ্রিড" : "Grid"}
            </button>
            <button onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${viewMode === "list" ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              ☰ {bn ? "লিস্ট" : "List"}
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">{bn ? "কোনো ফর্ম পাওয়া যায়নি" : "No forms found"}</h3>
            <p className="text-gray-400 text-sm mb-5">{bn ? "অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন" : "Try a different keyword"}</p>
            <button onClick={() => { setSearch(""); setActiveCategory("all"); }}
              className="bg-green-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-green-800 transition">
              {bn ? "সব দেখুন" : "Show All"}
            </button>
          </div>
        )}

        {/* Form Categories */}
        <div className="space-y-8">
          {filtered.map((cat) => (
            <div key={cat.id}>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow`}>
                  {cat.icon}
                </div>
                <div>
                  <h2 className="font-black text-gray-800 text-base leading-tight">{bn ? cat.category : cat.categoryEn}</h2>
                  <p className="text-xs text-gray-400">{bn ? cat.categoryEn : cat.category}</p>
                </div>
                <span className={`ml-auto ${cat.badgeBg} ${cat.textColor} text-xs font-bold px-3 py-1 rounded-full`}>
                  {cat.forms.length} {bn ? "টি" : "forms"}
                </span>
              </div>

              {/* Grid Mode */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.forms.map((form, idx) => (
                    <div key={idx} onClick={() => openModal(form, cat)}
                      className={`${cat.bgLight} ${cat.border} border rounded-2xl p-5 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group`}>
                      <div className="flex justify-between items-start mb-3">
                        <span className={`${cat.badgeBg} ${cat.textColor} text-xs font-bold px-2.5 py-1 rounded-full`}>⏱ {bn ? form.time : form.timeEn}</span>
                        <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-1 rounded-full">{bn ? form.fee : form.feeEn}</span>
                      </div>
                      <h3 className="font-bold text-gray-800 text-sm mb-1.5 leading-snug">{bn ? form.name : form.nameEn}</h3>
                      <p className="text-xs text-gray-500 mb-4 leading-relaxed">{bn ? form.desc : form.descEn}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {(bn ? form.docs : form.docsEn).slice(0, 2).map((doc, i) => (
                          <span key={i} className="text-xs bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full">📎 {doc}</span>
                        ))}
                        {form.docs.length > 2 && <span className="text-xs bg-white border border-gray-200 text-gray-400 px-2 py-0.5 rounded-full">+{form.docs.length - 2}</span>}
                      </div>
                      <div className="flex gap-2">
                        <button className={`flex-1 bg-gradient-to-r ${cat.color} text-white text-xs font-bold py-2.5 rounded-xl hover:opacity-90 transition shadow`}>
                          {bn ? "আবেদন করুন" : "Apply Now"}
                        </button>
                        <button className="px-3 py-2.5 bg-white border border-gray-200 text-gray-500 text-xs rounded-xl hover:bg-gray-50 transition">
                          {bn ? "বিস্তারিত" : "Details"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* List Mode */}
              {viewMode === "list" && (
                <div className="space-y-3">
                  {cat.forms.map((form, idx) => (
                    <div key={idx} onClick={() => openModal(form, cat)}
                      className="bg-white border border-gray-100 rounded-2xl px-5 py-4 flex items-center gap-4 cursor-pointer hover:shadow-md hover:border-gray-200 transition-all duration-200 group">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow flex-shrink-0`}>{cat.icon}</div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-800 text-sm">{bn ? form.name : form.nameEn}</h3>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{bn ? form.desc : form.descEn}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
                        <span className={`${cat.badgeBg} ${cat.textColor} text-xs font-semibold px-3 py-1.5 rounded-full`}>⏱ {bn ? form.time : form.timeEn}</span>
                        <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">{bn ? form.fee : form.feeEn}</span>
                      </div>
                      <button className={`flex-shrink-0 bg-gradient-to-r ${cat.color} text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:opacity-90 transition shadow hidden sm:block`}
                        onClick={(e) => e.stopPropagation()}>
                        {bn ? "আবেদন" : "Apply"}
                      </button>
                      <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                      </svg>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 border-t border-gray-100" />
            </div>
          ))}
        </div>

        {/* Notice */}
        {filtered.length > 0 && (
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start">
            <span className="text-xl flex-shrink-0">⚠️</span>
            <div>
              <p className="font-bold text-amber-800 text-sm">{bn ? "গুরুত্বপূর্ণ নোটিশ" : "Important Notice"}</p>
              <p className="text-amber-700 text-xs mt-1 leading-relaxed">
                {bn
                  ? "সকল আবেদনের জন্য জাতীয় পরিচয়পত্র বা জন্ম নিবন্ধন সনদ বাধ্যতামূলক। অনলাইন আবেদনের পর নির্ধারিত অফিসে সশরীরে উপস্থিত হতে হতে পারে।"
                  : "National ID or Birth Certificate is mandatory for all applications. After online application, physical presence at the designated office may be required."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedForm && (
        <FormDetailModal
          form={selectedForm}
          category={selectedCategory}
          onClose={closeModal}
          lang={lang}
        />
      )}
    </>
  );
}