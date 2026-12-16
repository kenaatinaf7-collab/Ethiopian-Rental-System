import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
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
          <span className="block font-serif text-3xl tracking-[0.15em] uppercase">HOUSE</span>
          <span className="block text-[10px] tracking-[0.5em] uppercase text-gold">Rental Estates</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/listings" className={linkClass}>Properties</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
          <Link
            to="/register"
            className="border border-gold text-gold hover:bg-gold hover:text-black text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-md transition"
          >
            Sign Up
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
              <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
              <NavLink to="/listings" className={linkClass} onClick={() => setOpen(false)}>Properties</NavLink>
              <button onClick={() => setCurrency(currency === "ETB" ? "USD" : "ETB")}>
  {currency === "ETB" ? "Show in USD" : "Show in ETB"}
</button>
              <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>Login</NavLink>
              <NavLink to="/register" className={linkClass} onClick={() => setOpen(false)}>Sign Up</NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}