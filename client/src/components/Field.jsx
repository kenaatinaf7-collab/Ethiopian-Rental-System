export default function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1">
        {label}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

export const inputClass =
  "w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition";