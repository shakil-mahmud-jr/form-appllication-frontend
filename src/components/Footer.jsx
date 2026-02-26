import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-green-900 text-white mt-10 py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-bold text-base mb-2">🇧🇩 {t("footer.title")}</div>
          <p className="text-green-300 text-xs">
            {t("footer.govName")}<br />{t("footer.govNameEn")}
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2 text-green-200">{t("footer.quickLinks")}</div>
          <ul className="space-y-1 text-green-300 text-xs">
            <li><Link to="/forms"     className="hover:text-white transition">{t("footer.trackApp")}</Link></li>
            <li><Link to="/help"      className="hover:text-white transition">{t("footer.helpDesk")}</Link></li>
            <li><Link to="/faq"       className="hover:text-white transition">{t("footer.faq")}</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2 text-green-200">{t("footer.contact")}</div>
          <p className="text-green-300 text-xs">
            {t("footer.helpline")}: 16555<br />{t("footer.email")}: support@govt.bd
          </p>
        </div>
      </div>
      <div className="text-center text-green-500 text-xs mt-6 border-t border-green-800 pt-4">
        {t("footer.copyright")}
      </div>
    </footer>
  );
}