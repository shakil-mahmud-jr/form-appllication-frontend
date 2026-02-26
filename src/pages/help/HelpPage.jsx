import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../../context/LanguageContext";

// ── Data ──────────────────────────────────────────────────────────────────────

const faqData = {
  bn: [
    {
      category: "আবেদন প্রক্রিয়া",
      categoryEn: "Application Process",
      icon: "📝",
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50",
      border: "border-emerald-200",
      textColor: "text-emerald-700",
      items: [
        {
          q: "কীভাবে অনলাইনে আবেদন করব?",
          a: "প্রথমে নিবন্ধন করুন, তারপর আপনার প্রয়োজনীয় ফর্মটি বেছে নিন। ফর্মটি পূরণ করে জমা দিন। আবেদন জমার পর আপনি একটি রেফারেন্স নম্বর পাবেন।",
        },
        {
          q: "আবেদনের জন্য কী কী কাগজপত্র লাগবে?",
          a: "বেশিরভাগ আবেদনের জন্য জাতীয় পরিচয়পত্র (NID), সাম্প্রতিক পাসপোর্ট সাইজ ছবি এবং আবেদন নির্দিষ্ট কাগজপত্র প্রয়োজন। প্রতিটি ফর্মের বিস্তারিতে সম্পূর্ণ তালিকা দেওয়া আছে।",
        },
        {
          q: "আবেদন ফি কীভাবে পরিশোধ করব?",
          a: "আপনি মোবাইল ব্যাংকিং (বিকাশ, নগদ, রকেট), ডেবিট/ক্রেডিট কার্ড বা নেট ব্যাংকিংয়ের মাধ্যমে ফি পরিশোধ করতে পারবেন।",
        },
        {
          q: "আবেদন জমা দেওয়ার পর কী করতে হবে?",
          a: "আবেদন জমার পর প্রাপ্ত রেফারেন্স নম্বরটি সংরক্ষণ করুন। নির্ধারিত অফিসে সশরীরে যাওয়ার প্রয়োজন হলে SMS বা ইমেইলে জানানো হবে।",
        },
      ],
    },
    {
      category: "একাউন্ট ও নিবন্ধন",
      categoryEn: "Account & Registration",
      icon: "👤",
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50",
      border: "border-blue-200",
      textColor: "text-blue-700",
      items: [
        {
          q: "নিবন্ধনের জন্য কী লাগবে?",
          a: "নিবন্ধনের জন্য একটি বৈধ জাতীয় পরিচয়পত্র (NID) এবং একটি সক্রিয় মোবাইল নম্বর প্রয়োজন।",
        },
        {
          q: "পাসওয়ার্ড ভুলে গেলে কী করব?",
          a: "লগইন পেজে 'পাসওয়ার্ড ভুলে গেছেন?' বাটনে ক্লিক করুন। আপনার নিবন্ধিত মোবাইল নম্বরে OTP পাঠানো হবে।",
        },
        {
          q: "একটি NID দিয়ে কি একাধিক একাউন্ট খোলা যাবে?",
          a: "না, প্রতিটি NID দিয়ে শুধুমাত্র একটি একাউন্ট খোলা যাবে। এটি নিরাপত্তা নিশ্চিত করার জন্য।",
        },
        {
          q: "একাউন্ট তথ্য পরিবর্তন করা যাবে?",
          a: "হ্যাঁ, প্রোফাইল সেকশন থেকে ইমেইল ও মোবাইল নম্বর আপডেট করা যাবে। NID নম্বর পরিবর্তন করা যাবে না।",
        },
      ],
    },
    {
      category: "আবেদনের অবস্থা",
      categoryEn: "Application Status",
      icon: "🔍",
      color: "from-violet-500 to-purple-600",
      bgLight: "bg-violet-50",
      border: "border-violet-200",
      textColor: "text-violet-700",
      items: [
        {
          q: "আবেদনের অবস্থা কীভাবে জানব?",
          a: "ড্যাশবোর্ডের 'আমার আবেদন' সেকশনে গিয়ে রেফারেন্স নম্বর দিয়ে ট্র্যাক করুন। SMS ও ইমেইলেও আপডেট পাবেন।",
        },
        {
          q: "আবেদন প্রক্রিয়া কতদিন সময় নেয়?",
          a: "ফর্ম ভেদে ১ থেকে ৩০ কার্যদিবস পর্যন্ত সময় লাগতে পারে। প্রতিটি ফর্মের পাশে প্রক্রিয়াকরণ সময় দেওয়া আছে।",
        },
        {
          q: "আবেদন বাতিল হলে কী করব?",
          a: "আবেদন বাতিলের কারণ SMS ও ইমেইলে জানানো হবে। প্রয়োজনীয় সংশোধন করে পুনরায় আবেদন করতে পারবেন।",
        },
      ],
    },
    {
      category: "প্রযুক্তিগত সমস্যা",
      categoryEn: "Technical Issues",
      icon: "⚙️",
      color: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-50",
      border: "border-amber-200",
      textColor: "text-amber-700",
      items: [
        {
          q: "OTP পাচ্ছি না, কী করব?",
          a: "প্রথমে নিশ্চিত করুন মোবাইল নম্বরটি সঠিক এবং নেটওয়ার্ক সংযোগ আছে। ২ মিনিট অপেক্ষা করে 'পুনরায় পাঠান' বাটনে ক্লিক করুন।",
        },
        {
          q: "ফর্ম সাবমিট হচ্ছে না কেন?",
          a: "সকল বাধ্যতামূলক ফিল্ড পূরণ করা হয়েছে কিনা চেক করুন। ইন্টারনেট সংযোগ পরীক্ষা করুন এবং পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।",
        },
        {
          q: "কোন ব্রাউজার ব্যবহার করব?",
          a: "Google Chrome, Mozilla Firefox, Microsoft Edge এর সর্বশেষ ভার্সন ব্যবহার করুন। Internet Explorer সমর্থিত নয়।",
        },
      ],
    },
  ],

  en: [
    {
      category: "Application Process",
      categoryEn: "Application Process",
      icon: "📝",
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50",
      border: "border-emerald-200",
      textColor: "text-emerald-700",
      items: [
        {
          q: "How do I apply online?",
          a: "First register an account, then select the form you need. Fill in the form and submit. After submission, you will receive a reference number.",
        },
        {
          q: "What documents are required for an application?",
          a: "Most applications require a National ID (NID), a recent passport-size photo, and application-specific documents. A full list is provided on each form's details page.",
        },
        {
          q: "How do I pay the application fee?",
          a: "You can pay via mobile banking (bKash, Nagad, Rocket), debit/credit card, or net banking.",
        },
        {
          q: "What should I do after submitting an application?",
          a: "Save the reference number you receive. If a physical visit to the office is required, you will be notified via SMS or email.",
        },
      ],
    },
    {
      category: "Account & Registration",
      categoryEn: "Account & Registration",
      icon: "👤",
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50",
      border: "border-blue-200",
      textColor: "text-blue-700",
      items: [
        {
          q: "What is required for registration?",
          a: "You need a valid National ID (NID) and an active mobile number to register.",
        },
        {
          q: "What if I forget my password?",
          a: "Click 'Forgot Password?' on the login page. An OTP will be sent to your registered mobile number.",
        },
        {
          q: "Can I create multiple accounts with one NID?",
          a: "No, only one account can be created per NID. This is to ensure security.",
        },
        {
          q: "Can I update my account information?",
          a: "Yes, email and mobile number can be updated from the Profile section. The NID number cannot be changed.",
        },
      ],
    },
    {
      category: "Application Status",
      categoryEn: "Application Status",
      icon: "🔍",
      color: "from-violet-500 to-purple-600",
      bgLight: "bg-violet-50",
      border: "border-violet-200",
      textColor: "text-violet-700",
      items: [
        {
          q: "How do I track my application status?",
          a: "Go to 'My Applications' in the dashboard and track using your reference number. You will also receive updates via SMS and email.",
        },
        {
          q: "How long does application processing take?",
          a: "Processing time ranges from 1 to 30 working days depending on the form. The processing time is displayed next to each form.",
        },
        {
          q: "What should I do if my application is rejected?",
          a: "The reason for rejection will be sent via SMS and email. You can correct the issues and reapply.",
        },
      ],
    },
    {
      category: "Technical Issues",
      categoryEn: "Technical Issues",
      icon: "⚙️",
      color: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-50",
      border: "border-amber-200",
      textColor: "text-amber-700",
      items: [
        {
          q: "I'm not receiving OTP, what should I do?",
          a: "First confirm your mobile number is correct and you have network connectivity. Wait 2 minutes and click 'Resend'.",
        },
        {
          q: "Why is my form not submitting?",
          a: "Check that all required fields are filled. Test your internet connection and try refreshing the page.",
        },
        {
          q: "Which browser should I use?",
          a: "Use the latest version of Google Chrome, Mozilla Firefox, or Microsoft Edge. Internet Explorer is not supported.",
        },
      ],
    },
  ],
};

const guides = {
  bn: [
    { icon: "🆔", title: "জাতীয় পরিচয়পত্র যাচাই", desc: "NID যাচাই প্রক্রিয়া সম্পর্কে জানুন", time: "২ মিনিট" },
    { icon: "📤", title: "ডকুমেন্ট আপলোড গাইড", desc: "সঠিকভাবে ডকুমেন্ট স্ক্যান ও আপলোড করুন", time: "৩ মিনিট" },
    { icon: "💳", title: "অনলাইন পেমেন্ট গাইড", desc: "নিরাপদে অনলাইন পেমেন্ট করুন", time: "৩ মিনিট" },
    { icon: "📱", title: "মোবাইলে আবেদন", desc: "স্মার্টফোনে সহজেই আবেদন করুন", time: "৫ মিনিট" },
    { icon: "🔔", title: "নোটিফিকেশন সেটআপ", desc: "SMS ও ইমেইল নোটিফিকেশন চালু করুন", time: "২ মিনিট" },
    { icon: "📊", title: "আবেদন ট্র্যাকিং", desc: "আবেদনের অবস্থা ট্র্যাক করুন", time: "২ মিনিট" },
  ],
  en: [
    { icon: "🆔", title: "NID Verification Guide", desc: "Learn about the NID verification process", time: "2 min" },
    { icon: "📤", title: "Document Upload Guide", desc: "Scan and upload documents correctly", time: "3 min" },
    { icon: "💳", title: "Online Payment Guide", desc: "Make secure online payments", time: "3 min" },
    { icon: "📱", title: "Apply on Mobile", desc: "Easily apply using your smartphone", time: "5 min" },
    { icon: "🔔", title: "Notification Setup", desc: "Enable SMS and email notifications", time: "2 min" },
    { icon: "📊", title: "Application Tracking", desc: "Track the status of your application", time: "2 min" },
  ],
};

const contactOptions = {
  bn: [
    { icon: "📞", title: "হেল্পলাইন", detail: "16555", sub: "সকাল ৯টা — রাত ৯টা (প্রতিদিন)", color: "bg-green-50 border-green-200", iconBg: "bg-green-100 text-green-700" },
    { icon: "📧", title: "ইমেইল সাপোর্ট", detail: "support@govt.bd", sub: "২৪ ঘণ্টার মধ্যে উত্তর", color: "bg-blue-50 border-blue-200", iconBg: "bg-blue-100 text-blue-700" },
    { icon: "💬", title: "লাইভ চ্যাট", detail: "তাৎক্ষণিক সাপোর্ট", sub: "সকাল ৯টা — বিকেল ৫টা", color: "bg-violet-50 border-violet-200", iconBg: "bg-violet-100 text-violet-700" },
    { icon: "🏢", title: "জেলা অফিস", detail: "নিকটস্থ অফিস খুঁজুন", sub: "সরাসরি সহায়তার জন্য", color: "bg-amber-50 border-amber-200", iconBg: "bg-amber-100 text-amber-700" },
  ],
  en: [
    { icon: "📞", title: "Helpline", detail: "16555", sub: "9 AM — 9 PM (Every Day)", color: "bg-green-50 border-green-200", iconBg: "bg-green-100 text-green-700" },
    { icon: "📧", title: "Email Support", detail: "support@govt.bd", sub: "Response within 24 hours", color: "bg-blue-50 border-blue-200", iconBg: "bg-blue-100 text-blue-700" },
    { icon: "💬", title: "Live Chat", detail: "Instant Support", sub: "9 AM — 5 PM", color: "bg-violet-50 border-violet-200", iconBg: "bg-violet-100 text-violet-700" },
    { icon: "🏢", title: "District Office", detail: "Find nearest office", sub: "For in-person assistance", color: "bg-amber-50 border-amber-200", iconBg: "bg-amber-100 text-amber-700" },
  ],
};

// ── FAQ Accordion Item ────────────────────────────────────────────────────────
function AccordionItem({ item, isOpen, onToggle, textColor, bgLight, border }) {
  return (
    <div className={`${bgLight} ${border} border rounded-2xl overflow-hidden transition-all duration-200`}>
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between text-left gap-3"
      >
        <span className="text-sm font-semibold text-gray-800 leading-snug">{item.q}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-transform duration-200 ${isOpen ? `${textColor} bg-white rotate-45` : "bg-white/60 text-gray-500"}`}>
          +
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-4">
          <div className="h-px bg-gray-200 mb-3" />
          <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
        </div>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function HelpPage() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const bn = lang === "bn";

  const [openItem, setOpenItem]           = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchQuery, setSearchQuery]       = useState("");

  const faqs    = faqData[lang];
  const guideList   = guides[lang];
  const contacts    = contactOptions[lang];

  // Search across all FAQ categories
  const searchResults = searchQuery.trim()
    ? faqs.flatMap((cat) =>
        cat.items
          .filter(
            (item) =>
              item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.a.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((item) => ({ ...item, cat }))
      )
    : [];

  const toggleItem = (key) => setOpenItem(openItem === key ? null : key);

  return (
    <>
      {/* ── Hero ── */}
      <div className="bg-gradient-to-r from-green-700 via-green-600 to-teal-600 text-white w-full">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-green-200 text-xs mb-5">
            <button onClick={() => navigate("/")} className="hover:text-white transition">
              {bn ? "হোম" : "Home"}
            </button>
            <span>/</span>
            <span className="text-white font-medium">{bn ? "সাহায্য কেন্দ্র" : "Help Center"}</span>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-5">❓</div>
            <h1 className="text-3xl md:text-4xl font-black mb-3">
              {bn ? "কীভাবে সাহায্য করতে পারি?" : "How Can We Help You?"}
            </h1>
            <p className="text-green-100 text-sm mb-8 leading-relaxed">
              {bn
                ? "আপনার প্রশ্নের উত্তর খুঁজুন অথবা আমাদের সাথে সরাসরি যোগাযোগ করুন"
                : "Find answers to your questions or get in touch with us directly"}
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={bn ? "প্রশ্ন খুঁজুন..." : "Search for help..."}
                className="w-full pl-12 pr-10 py-4 rounded-2xl text-gray-800 text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">✕</button>
              )}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="h-8 relative overflow-hidden">
          <svg viewBox="0 0 1440 32" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path d="M0,16 C360,32 1080,0 1440,16 L1440,32 L0,32 Z" fill="#f9fafb"/>
          </svg>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-6 py-10 w-full">

        {/* ── Search Results ── */}
        {searchQuery.trim() && (
          <div className="mb-10">
            <h2 className="text-lg font-black text-gray-800 mb-4">
              {bn
                ? `"${searchQuery}" এর জন্য ${searchResults.length}টি ফলাফল`
                : `${searchResults.length} results for "${searchQuery}"`}
            </h2>
            {searchResults.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-3">😕</div>
                <p className="text-gray-500 font-medium">{bn ? "কোনো ফলাফল পাওয়া যায়নি" : "No results found"}</p>
                <p className="text-gray-400 text-sm mt-1">{bn ? "অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন" : "Try a different keyword"}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {searchResults.map((item, i) => (
                  <div key={i} className={`${item.cat.bgLight} ${item.cat.border} border rounded-2xl p-5`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span>{item.cat.icon}</span>
                      <span className={`text-xs font-semibold ${item.cat.textColor}`}>{item.cat.category}</span>
                    </div>
                    <p className="font-semibold text-gray-800 text-sm mb-2">{item.q}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── FAQ Section ── */}
        {!searchQuery.trim() && (
          <>
            <div className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-black text-gray-800">
                    {bn ? "সাধারণ জিজ্ঞাসা" : "Frequently Asked Questions"}
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">{bn ? "সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নের উত্তর" : "Answers to the most asked questions"}</p>
                </div>
              </div>

              {/* Category Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
                {faqs.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveCategory(i); setOpenItem(null); }}
                    className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      activeCategory === i
                        ? "bg-green-700 text-white shadow-md"
                        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.category}</span>
                  </button>
                ))}
              </div>

              {/* Active Category FAQ */}
              {faqs[activeCategory] && (
                <div className="space-y-3">
                  {faqs[activeCategory].items.map((item, idx) => {
                    const key = `${activeCategory}-${idx}`;
                    return (
                      <AccordionItem
                        key={key}
                        item={item}
                        isOpen={openItem === key}
                        onToggle={() => toggleItem(key)}
                        textColor={faqs[activeCategory].textColor}
                        bgLight={faqs[activeCategory].bgLight}
                        border={faqs[activeCategory].border}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── Quick Guides ── */}
            <div className="mb-10">
              <h2 className="text-xl font-black text-gray-800 mb-2">
                {bn ? "দ্রুত গাইড" : "Quick Guides"}
              </h2>
              <p className="text-gray-400 text-sm mb-6">{bn ? "ধাপে ধাপে নির্দেশিকা" : "Step-by-step instructions"}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {guideList.map((guide, i) => (
                  <button
                    key={i}
                    className="bg-white border border-gray-100 rounded-2xl p-5 flex items-start gap-4 hover:shadow-md hover:border-green-200 hover:-translate-y-0.5 transition-all duration-200 text-left group"
                  >
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-green-100 transition">
                      {guide.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-sm mb-1 group-hover:text-green-700 transition">{guide.title}</h3>
                      <p className="text-gray-400 text-xs mb-2 leading-relaxed">{guide.desc}</p>
                      <span className="text-xs bg-green-50 text-green-600 font-semibold px-2.5 py-1 rounded-full">
                        ⏱ {guide.time}
                      </span>
                    </div>
                    <svg className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1 group-hover:text-green-500 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Contact Options ── */}
            <div className="mb-10">
              <h2 className="text-xl font-black text-gray-800 mb-2">
                {bn ? "সরাসরি যোগাযোগ করুন" : "Contact Us Directly"}
              </h2>
              <p className="text-gray-400 text-sm mb-6">{bn ? "আমাদের সাপোর্ট টিম সর্বদা প্রস্তুত" : "Our support team is always ready to help"}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {contacts.map((c, i) => (
                  <div key={i} className={`${c.color} border rounded-2xl p-5 hover:shadow-md transition-all duration-200 cursor-pointer`}>
                    <div className={`w-12 h-12 rounded-2xl ${c.iconBg} flex items-center justify-center text-2xl mb-4`}>
                      {c.icon}
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-1">{c.title}</h3>
                    <p className="font-black text-gray-900 text-base mb-1">{c.detail}</p>
                    <p className="text-gray-400 text-xs">{c.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Still Need Help Banner ── */}
            <div className="bg-gradient-to-r from-green-700 to-teal-600 rounded-3xl p-8 text-white text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="text-xl font-black mb-2">
                {bn ? "এখনও সাহায্য দরকার?" : "Still Need Help?"}
              </h3>
              <p className="text-green-100 text-sm mb-6 max-w-md mx-auto">
                {bn
                  ? "আমাদের বিশেষজ্ঞ টিম আপনাকে সাহায্য করতে সর্বদা প্রস্তুত। সরাসরি কল করুন বা ইমেইল পাঠান।"
                  : "Our expert team is always ready to assist you. Call us directly or send an email."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:16555"
                  className="bg-white text-green-700 font-bold px-6 py-3 rounded-full text-sm hover:bg-green-50 transition shadow-lg flex items-center justify-center gap-2"
                >
                  📞 {bn ? "16555 কল করুন" : "Call 16555"}
                </a>
                <a
                  href="mailto:support@govt.bd"
                  className="bg-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/30 transition border border-white/40 flex items-center justify-center gap-2"
                >
                  📧 support@govt.bd
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}