import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    type: {
      type: String,
      enum: ["condominium", "villa", "apartment", "commercial", "land", "shared"],
      required: true,
    },
    listingType: { type: String, enum: ["rent", "sale"], default: "rent" },
    price: { type: Number, required: true, min: 0 },
    priceUnit: { type: String, enum: ["month", "year", "total"], default: "month" },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    area: { type: Number, default: 0 },
    address: {
      city: { type: String, required: true },
      subCity: String,
      woreda: String,
    },
    location: { lat: Number, lng: Number },
    images: [String],
    amenities: [String],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rented", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

propertySchema.index({ "address.city": 1, type: 1, price: 1 });

export default mongoose.model("Property", propertySchema);