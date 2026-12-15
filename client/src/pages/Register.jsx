import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AuthLayout from "../components/AuthLayout";
import Field, { inputClass } from "../components/Field";
import { normalizePhone } from "./Login";

const roles = [
  { value: "tenant", icon: "🔑", label: "I'm looking for a home" },
  { value: "landlord", icon: "🏠", label: "I own a property" },
];

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("tenant");
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = "Enter your full name";
    if (!normalizePhone(form.phone)) errs.phone = "Enter a valid Ethiopian number, e.g. 0912345678";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Invalid email";
    if (form.password.length < 6) errs.password = "At least 6 characters";
    if (form.confirm !== form.password) errs.confirm = "Passwords do not match";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    // TODO: replace with axios.post("/api/auth/register", { ...form, role })
    setTimeout(() => {
      setLoading(false);
      alert(`Account created as ${role} (demo). Backend will be connected later.`);
      navigate("/login");
    }, 800);
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join ManaKiraa in less than a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-gold hover:underline">Log in</Link>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3 mb-5">
        {roles.map((r) => (
          <motion.button
            type="button"
            key={r.value}
            whileTap={{ scale: 0.96 }}
            onClick={() => setRole(r.value)}
            className={`rounded-xl border p-3 text-center text-xs transition ${
              role === r.value
                ? "border-gold bg-gold/20 text-gold"
                : "border-white/30 text-white/70 hover:border-white/60"
            }`}
          >
            <div className="text-2xl mb-1">{r.icon}</div>
            {r.label}
          </motion.button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Full name" error={errors.name}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Abebe Kebede" className={inputClass} />
        </Field>

        <Field label="Phone number" error={errors.phone}>
          <div className="flex">
            <span className="px-3 flex items-center bg-white/20 border border-r-0 border-white/30 rounded-l-lg text-sm">
              🇪🇹 +251
            </span>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="9XX XXX XXX" className={`${inputClass} rounded-l-none`} />
          </div>
        </Field>

        <Field label="Email (optional)" error={errors.email}>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </Field>

        <Field label="Password" error={errors.password}>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••" className={inputClass} />
        </Field>

        <Field label="Confirm password" error={errors.confirm}>
          <input name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="••••••" className={inputClass} />
        </Field>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full bg-gradient-to-b from-gold to-gold-dark text-black font-bold uppercase tracking-[0.15em] text-xs py-4 rounded-lg disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Sign up"}
        </motion.button>
      </form>
    </AuthLayout>
  );
}