import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";
import Property from "./models/Property.js";

await mongoose.connect(process.env.MONGO_URI);

// Demo landlord (phone 0911000001, password 123456)
let owner = await User.findOne({ phone: "+251911000001" });
if (!owner) {
  owner = await User.create({
    name: "Gemeda Kefa",
    phone: "+251911000001",
    password: "123456",
    role: "landlord",
  });
}

await Property.deleteMany({});

await Property.insertMany([
  {
    title: "2 Bedroom Condominium - Bole",
    description: "Bright, modern 2-bedroom condominium near Bole Medhanialem. Close to shops, cafes and public transport. Newly painted, with a spacious living room and a balcony.",
    type: "condominium", listingType: "rent", price: 25000, priceUnit: "month",
    bedrooms: 2, bathrooms: 1, area: 85,
    address: { city: "Addis Ababa", subCity: "Bole", woreda: "03" },
    location: { lat: 8.9806, lng: 38.7578 },
    images: ["/images/condo-1.jpg", "/images/condo-1.jpg", "/images/condo-1.jpg"],
    amenities: ["water", "parking"],
    owner: owner._id, status: "approved",
  },
  {
    title: "Villa - Adama",
    description: "Spacious 4-bedroom villa with a private compound in a quiet neighborhood of Adama. Backup generator and fast internet available.",
    type: "villa", listingType: "rent", price: 45000, priceUnit: "month",
    bedrooms: 4, bathrooms: 3, area: 220,
    address: { city: "Adama", subCity: "Boku", woreda: "01" },
    location: { lat: 8.54, lng: 39.27 },
    images: ["/images/villa.jpg", "/images/villa.jpg", "/images/villa.jpg"],
    amenities: ["water", "generator", "wifi"],
    owner: owner._id, status: "approved",
  },
  {
    title: "Apartment - Hawassa",
    description: "Cozy 1-bedroom apartment close to Lake Hawassa. Ideal for a single person or a couple.",
    type: "apartment", listingType: "rent", price: 12000, priceUnit: "month",
    bedrooms: 1, bathrooms: 1, area: 55,
    address: { city: "Hawassa", subCity: "Tabor", woreda: "02" },
    location: { lat: 7.0621, lng: 38.4763 },
    images: ["/images/apart.jpg", "/images/apart.jpg"],
    amenities: ["water", "wifi"],
    owner: owner._id, status: "approved",
  },
]);

console.log("Seed done: 3 properties added");
await mongoose.disconnect();