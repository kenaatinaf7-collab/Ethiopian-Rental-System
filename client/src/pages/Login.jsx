import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AuthLayout from "../components/AuthLayout";
import Field, { inputClass } from "../components/Field";

// Accepts 0912345678, 912345678 or +251912345678
export const normalizePhone = (value) => {
  const digits = value.replace(/[\s-]/g, "").replace(/^\+?251/, "").replace(/^0/, "");
  return /^[79]\d{8}$/.test(digits) ? `+251${digits}` : null;
};

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!normalizePhone(form.phone)) errs.phone = "Enter a valid Ethiopian number, e.g. 0912345678";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    // TODO: replace with axios.post("/api/auth/login", ...) when the backend is ready
    setTimeout(() => {
      setLoading(false);
      alert("Login successful (demo). Backend will be connected later.");
      navigate("/");
    }, 800);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your properties and favorites"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="text-gold hover:underline">Sign up</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Phone number" error={errors.phone}>
          <div className="flex">
            <span className="px-3 flex items-center bg-white/20 border border-r-0 border-white/30 rounded-l-lg text-sm">
              🇪🇹 +251
            </span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="9XX XXX XXX"
              className={`${inputClass} rounded-l-none`}
            />
          </div>
        </Field>

        <Field label="Password" error={errors.password}>
          <div className="relative">
            <input
              name="password"
              type={show ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gold"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </Field>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full bg-gradient-to-b from-gold to-gold-dark text-black font-bold uppercase tracking-[0.15em] text-xs py-4 rounded-lg disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Log in"}
        </motion.button>
      </form>
    </AuthLayout>
  );
}