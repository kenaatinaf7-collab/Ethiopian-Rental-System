// Function lamaan kana propertyController.js kee dhuma irratti maxxansi.
// Gubbaa irra mirkaneessi: import Property from "../models/Property.js";

export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createProperty = async (req, res) => {
  try {
    const b = req.body;
    const base = `${req.protocol}://${req.get("host")}`;
    const images = (req.files || []).map((f) => `${base}/uploads/${f.filename}`);

    const property = await Property.create({
      title: b.title,
      description: b.description,
      type: b.type,
      listingType: b.listingType || "rent",
      price: Number(b.price),
      priceUnit: b.priceUnit || "month",
      bedrooms: Number(b.bedrooms) || 0,
      bathrooms: Number(b.bathrooms) || 0,
      area: Number(b.area) || 0,
      address: { city: b.city, subCity: b.subCity, woreda: b.woreda || "" },
      images: images.length ? images : ["/images/villa.jpg"],
      amenities: b.amenities ? b.amenities.split(",").map((a) => a.trim()) : [],
      owner: req.user._id,
      status: "pending",
    });
    res.status(201).json(property);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};