import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "../context/LanguageContext";
import AppLayout from "../layouts/AppLayout";

import LandingPage from "../pages/landing/LandingPage";
import LoginPage   from "../pages/auth/LoginPage";
import SignupPage  from "../pages/auth/SignupPage";
import Dashboard   from "../pages/dashboard/Dashboard";
import FormsPage   from "../pages/forms/FormsPage";
import HelpPage    from "../pages/help/HelpPage";

// ── Auth helper ───────────────────────────────────────────────────────────────
const isAuthenticated = () => localStorage.getItem("auth_token") !== null;

// Redirects to /login if not logged in — used only for protected pages
function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

// ── Routes ────────────────────────────────────────────────────────────────────
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>

          {/* ── Landing ── */}
          <Route path="/" element={<LandingPage />} />

          {/* ── Auth pages — always accessible via header buttons ── */}
          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* ── Full-bleed public pages ── */}
          <Route element={<AppLayout noPadding showFooter />}>
            <Route path="/forms" element={<FormsPage />} />
            <Route path="/help"  element={<HelpPage />} />
          </Route>

          {/* ── Protected pages ── */}
          <Route element={<ProtectedRoute><AppLayout showSidebar showFooter /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          {/* ── Catch-all ── */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}