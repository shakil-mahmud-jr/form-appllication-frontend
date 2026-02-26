import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

/**
 * AppLayout — three modes:
 *
 *  1. default              → Header + constrained padded content + Footer
 *  2. showSidebar          → Header + Sidebar + constrained content + Footer
 *  3. noPadding            → Header + full-bleed content (page owns its own layout) + Footer
 */
export default function AppLayout({
  showSidebar = false,
  showFooter  = true,
  noPadding   = false,
}) {
  const [sidebarOpen,    setSidebarOpen]    = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden">

      {/* ── Header ── */}
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={showSidebar ? setSidebarOpen : undefined}
      />

      {/* ── Body ── */}
      {showSidebar ? (
        /* Dashboard: sidebar + constrained main */
        <div className="flex flex-1 w-full max-w-7xl mx-auto px-4">
          <div className="flex-shrink-0 pt-6">
            <Sidebar
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
          </div>
          <main className="flex-1 min-w-0 py-6 md:pl-6">
            <Outlet context={{ activeCategory, setActiveCategory }} />
          </main>
        </div>

      ) : noPadding ? (
        /* FormsPage: full-bleed, page manages its own max-w and padding */
        <main className="flex-1 w-full overflow-x-hidden">
          <Outlet />
        </main>

      ) : (
        /* Standard pages: constrained + padded */
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
          <Outlet />
        </main>
      )}

      {/* ── Footer ── */}
      {showFooter && <Footer />}

    </div>
  );
}