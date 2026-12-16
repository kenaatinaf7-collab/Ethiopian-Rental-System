import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";

function LangSelect() {
  const { lang, setLang } = useLang();
  return (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      className="bg-transparent border border-gold text-gold rounded px-2 py-1 text-xs"
      aria-label="Language"
    >
      <option value="om" className="text-black">Afaan Oromoo</option>
      <option value="am" className="text-black">አማርኛ</option>
      <option value="en" className="text-black">English</option>
    </select>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLang();
  const isHome = pathname === "/";
  const dark = isHome && !scrolled; // transparent over the hero

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-xs uppercase tracking-[0.2em] transition ${
      isActive ? "text-gold" : "text-white/85 hover:text-gold"
    }`;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`${isHome ? "fixed" : "sticky"} top-0 inset-x-0 z-50 transition-all duration-300 ${
        dark ? "bg-transparent" : "bg-navy-dark/95 backdrop-blur shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="leading-tight text-white">
          <span className="block font-serif text-3xl tracking-[0.15em] uppercase">MANA</span>
          <span className="block text-[10px] tracking-[0.5em] uppercase text-gold">{t("rentalEstates")}</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={linkClass}>{t("home")}</NavLink>
          <NavLink to="/listings" className={linkClass}>{t("properties")}</NavLink>
          <NavLink to="/login" className={linkClass}>{t("login")}</NavLink>
          <LangSelect />
          <Link
            to="/register"
            className="border border-gold text-gold hover:bg-gold hover:text-black text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-md transition"
          >
            {t("signUp")}
          </Link>
        </div>

        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-navy-dark border-t border-white/10"
          >
            <div className="px-6 py-5 flex flex-col gap-5">
              <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>{t("home")}</NavLink>
              <NavLink to="/listings" className={linkClass} onClick={() => setOpen(false)}>{t("properties")}</NavLink>
              <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>{t("login")}</NavLink>
              <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>{t("signUp")}</NavLink>
              <div><LangSelect /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}