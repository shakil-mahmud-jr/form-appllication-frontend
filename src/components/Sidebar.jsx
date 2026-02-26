const forms = [
  { id: 1, icon: "🏅", category: "চারিত্রিক সনদ" },
  { id: 2, icon: "📋", category: "টিন সার্টিফিকেট" },
  { id: 3, icon: "👶", category: "জন্ম নিবন্ধন" },
  { id: 4, icon: "📜", category: "মৃত্যু নিবন্ধন" },
  { id: 5, icon: "🇧🇩", category: "নাগরিকত্ব সনদ" },
  { id: 6, icon: "🏠", category: "ভূমি সংক্রান্ত" },
  { id: 7, icon: "✈️", category: "পাসপোর্ট সংক্রান্ত" },
  { id: 8, icon: "🏢", category: "ট্রেড লাইসেন্স" },
];

export default function Sidebar({ activeCategory, setActiveCategory, sidebarOpen, setSidebarOpen }) {
  const NavItems = ({ onSelect }) => (
    <>
      <button
        onClick={() => onSelect("all")}
        className={`w-full text-left px-3 py-2 rounded-lg mb-1 text-sm font-medium transition ${
          activeCategory === "all"
            ? "bg-green-700 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        🗂️ সকল বিভাগ
      </button>
      {forms.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`w-full text-left px-3 py-2 rounded-lg mb-1 text-sm font-medium transition ${
            activeCategory === cat.id
              ? "bg-green-700 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          {cat.icon} {cat.category}
        </button>
      ))}
    </>
  );

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="bg-white w-64 h-full p-5 shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <span className="font-bold text-green-700 text-lg">বিভাগসমূহ</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-gray-500 text-xl hover:text-gray-700 transition"
              >
                ✕
              </button>
            </div>
            <NavItems
              onSelect={(id) => {
                setActiveCategory(id);
                setSidebarOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-56 flex-shrink-0">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sticky top-20">
          <h2 className="font-bold text-gray-700 text-sm mb-3 uppercase tracking-wide">
            বিভাগ / Category
          </h2>
          <NavItems onSelect={setActiveCategory} />
        </div>
      </aside>
    </>
  );
}