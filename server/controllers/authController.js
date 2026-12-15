import jwt from "jsonwebtoken";
import User from "../models/User.js";

const normalizePhone = (value = "") => {
  const digits = value.replace(/[\s-]/g, "").replace(/^\+?251/, "").replace(/^0/, "");
  return /^[79]\d{8}$/.test(digits) ? `+251${digits}` : null;
};

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  phone: user.phone,
  email: user.email,
  role: user.role,
});

export const register = async (req, res) => {
  try {
    const { name, phone, email, password, role } = req.body;

    const cleanPhone = normalizePhone(phone);
    if (!name || name.trim().length < 3)
      return res.status(400).json({ message: "Enter your full name" });
    if (!cleanPhone)
      return res.status(400).json({ message: "Invalid Ethiopian phone number" });
    if (!password || password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    if (await User.findOne({ phone: cleanPhone }))
      return res.status(409).json({ message: "This phone number is already registered" });

    const safeRole = role === "landlord" ? "landlord" : "tenant";

    const user = await User.create({
      name, phone: cleanPhone, email, password, role: safeRole,
    });

    res.status(201).json({ token: signToken(user._id), user: userResponse(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { phone, password } = req.body;
    const cleanPhone = normalizePhone(phone);
    if (!cleanPhone || !password)
      return res.status(400).json({ message: "Phone and password are required" });

    const user = await User.findOne({ phone: cleanPhone }).select("+password");
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: "Wrong phone number or password" });

    res.json({ token: signToken(user._id), user: userResponse(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMe = (req, res) => {
  res.json({ user: userResponse(req.user) });
};