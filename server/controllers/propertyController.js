import Property from "../models/Property.js";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/properties?city=&type=&listingType=&minPrice=&maxPrice=&bedrooms=&sort=&page=&limit=
export const getProperties = async (req, res) => {
  try {
    const { city, type, listingType, minPrice, maxPrice, bedrooms, sort, page = 1, limit = 12 } = req.query;

    const filter = { status: "approved" };
    if (city) filter["address.city"] = new RegExp(escapeRegex(city), "i");
    if (type) filter.type = type;
    if (listingType) filter.listingType = listingType;
    if (bedrooms) filter.bedrooms = { $gte: Number(bedrooms) };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const sortMap = {
      "price-asc": { price: 1 },
      "price-desc": { price: -1 },
      newest: { createdAt: -1 },
    };

    const pageNum = Math.max(Number(page), 1);
    const limitNum = Math.min(Math.max(Number(limit), 1), 50);

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .sort(sortMap[sort] || { createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .populate("owner", "name phone")
        .lean(),
      Property.countDocuments(filter),
    ]);

    res.json({ properties, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/properties/:id
export const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate("owner", "name phone");
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json({ property });
  } catch {
    res.status(404).json({ message: "Property not found" });
  }
};

// GET /api/properties/mine  (logged-in user's own listings)
export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ properties });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/properties
export const createProperty = async (req, res) => {
  try {
    const { title, description, type, listingType, price, priceUnit, bedrooms, bathrooms,
            area, address, location, images, amenities } = req.body;

    const property = await Property.create({
      title, description, type, listingType, price, priceUnit, bedrooms, bathrooms,
      area, address, location, images, amenities,
      owner: req.user._id,
      status: req.user.role === "admin" ? "approved" : "pending",
    });
    res.status(201).json({ property });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/properties/:id (owner or admin)
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    const isOwner = property.owner.equals(req.user._id);
    if (!isOwner && req.user.role !== "admin")
      return res.status(403).json({ message: "Not your property" });

    const allowed = ["title", "description", "type", "listingType", "price", "priceUnit",
      "bedrooms", "bathrooms", "area", "address", "location", "images", "amenities"];
    allowed.forEach((k) => {
      if (req.body[k] !== undefined) property[k] = req.body[k];
    });
    // Admin only can change status
    if (req.user.role === "admin" && req.body.status) property.status = req.body.status;

    await property.save();
    res.json({ property });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/properties/:id (owner or admin)
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    const isOwner = property.owner.equals(req.user._id);
    if (!isOwner && req.user.role !== "admin")
      return res.status(403).json({ message: "Not your property" });

    await property.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};