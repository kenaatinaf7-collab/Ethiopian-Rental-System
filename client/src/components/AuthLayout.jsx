import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center px-4 py-12 overflow-hidden bg-navy-dark">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black/50" />
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl animate-float" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-gold/40 rounded-2xl p-8 shadow-2xl text-white"
      >
        <Link to="/" className="block text-center mb-6">
          <span className="font-serif text-3xl tracking-[0.15em] uppercase">Mana</span>
          <span className="block text-[10px] tracking-[0.5em] uppercase text-gold">Kiraa Estates</span>
        </Link>
        <h1 className="font-serif text-4xl text-center">{title}</h1>
        <p className="text-white/70 text-center text-sm mt-1 mb-6">{subtitle}</p>
        {children}
        <p className="text-center text-sm text-white/70 mt-6">{footer}</p>
      </motion.div>
    </div>
  );
}