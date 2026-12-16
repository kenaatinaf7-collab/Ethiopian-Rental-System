import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

await mongoose.connect(process.env.MONGO_URI);

const phone = "+251911000099";

let admin = await User.findOne({ phone });
if (!admin) {
  admin = await User.create({
    name: "Admin",
    phone,
    password: "Admin12345",
    role: "admin",
  });
  console.log("Admin created:", phone);
} else {
  admin.role = "admin";
  await admin.save();
  console.log("Existing user is now admin");
}

await mongoose.disconnect();