import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/axios";
import PropertyCard from "../components/PropertyCard";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";

const categories = [
  { icon: "🏢", label: "Condominium", value: "condominium" },
  { icon: "🏡", label: "Villa", value: "villa" },
  { icon: "🏬", label: "Apartment", value: "apartment" },
];

const stats = [
  { to: 1200, suffix: "+", label: "Properties" },
  { to: 850, suffix: "+", label: "Happy tenants" },
  { to: 15, suffix: "", label: "Cities" },
  { to: 300, suffix: "+", label: "Landlords" },
];

const steps = [
  { icon: "🔍", title: "Search", text: "Filter by city, type and price to find what fits you." },
  { icon: "📞", title: "Contact", text: "Call or message the landlord directly." },
  { icon: "🔑", title: "Move in", text: "Visit, agree on terms and get your keys." },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/properties", { params: { limit: 3, sort: "newest" } })
      .then((res) => setFeatured(res.data.properties))
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("city", query);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-navy-dark">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 64 }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gold mb-6"
          />

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl text-white leading-[1.05] max-w-2xl"
          >
            Find Your
            <br />
            Perfect Home
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-lg text-white/75 max-w-md font-light"
          >
            Discover handpicked properties for rent and sale in the most desirable locations across Ethiopia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8"
          >
            <Link
              to="/listings"
              className="inline-block bg-gradient-to-b from-gold to-gold-dark text-black font-bold uppercase tracking-[0.15em] text-xs px-8 py-4 rounded-md shadow-lg shadow-gold/20 hover:brightness-110 hover:-translate-y-0.5 transition"
            >
              Browse Properties
            </Link>
          </motion.div>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex items-center gap-3 max-w-xl bg-white/10 backdrop-blur-md border border-gold/50 rounded-xl px-4 py-3"
          >
            <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              className="flex-1 bg-transparent text-white placeholder-white/60 focus:outline-none"
              placeholder="Enter city, neighborhood or area..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="text-gold uppercase text-xs tracking-[0.2em] hover:text-white transition">
              Search
            </button>
          </motion.form>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex items-end justify-between mb-8">
            <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-navy">
              Featured Properties
            </h2>
            <Link to="/listings" className="text-xs uppercase tracking-[0.2em] text-gold-dark hover:underline">
              View all →
            </Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p, i) => (
              <Reveal key={p._id} delay={i * 0.12}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-dark py-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-5xl text-gold">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="text-white/60 text-xs uppercase tracking-[0.25em] mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <h2 className="font-serif text-4xl mb-8 text-navy">Browse by type</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.value} delay={i * 0.1}>
              <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={`/listings?type=${c.value}`}
                  className="block bg-white rounded-2xl shadow p-8 text-center hover:shadow-xl border-b-4 border-transparent hover:border-gold transition"
                >
                  <div className="text-5xl mb-3">{c.icon}</div>
                  <p className="uppercase tracking-[0.2em] text-xs font-bold">{c.label}</p>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-neutral-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-4xl text-center mb-12 text-navy">How it works</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.15}>
                <div className="text-center">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 mx-auto bg-white rounded-full shadow flex items-center justify-center text-4xl border-2 border-gold"
                  >
                    {s.icon}
                  </motion.div>
                  <h3 className="font-semibold text-lg mt-4">{i + 1}. {s.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <div className="relative overflow-hidden bg-navy-dark text-white rounded-3xl p-12 text-center">
            <div className="absolute -right-10 -top-10 w-56 h-56 bg-gold/25 rounded-full blur-3xl animate-float" />
            <h2 className="font-serif text-5xl relative">Own a property?</h2>
            <p className="mt-3 text-white/70 relative">
              List it on ManaKiraa and reach thousands of tenants.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block mt-7 relative">
              <Link
                to="/register"
                className="inline-block bg-gradient-to-b from-gold to-gold-dark text-black font-bold uppercase tracking-[0.15em] text-xs px-8 py-4 rounded-md"
              >
                List your property
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}