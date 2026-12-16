import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const inputCls = "w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:outline-none focus:border-blue-500";

export default function AddProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", type: "apartment", listingType: "rent",
    price: "", priceUnit: "month", bedrooms: 1, bathrooms: 1, area: "",
    city: "", subCity: "", woreda: "", amenities: "",
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      files.forEach((f) => data.append("images", f));
      await api.post("/properties", data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the listing.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="font-serif text-3xl mb-6">Add a New Listing</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className={inputCls} placeholder="Title" value={form.title} onChange={set("title")} required />
        <textarea className={inputCls} rows="4" placeholder="Description" value={form.description} onChange={set("description")} required />

        <div className="grid grid-cols-2 gap-3">
          <select className={inputCls} value={form.type} onChange={set("type")}>
            <option value="apartment">Apartment</option>
            <option value="condominium">Condominium</option>
            <option value="villa">Villa</option>
          </select>
          <select className={inputCls} value={form.listingType} onChange={set("listingType")}>
            <option value="rent">For rent</option>
            <option value="sale">For sale</option>
          </select>
          <input className={inputCls} type="number" min="0" placeholder="Price (ETB)" value={form.price} onChange={set("price")} required />
          <select className={inputCls} value={form.priceUnit} onChange={set("priceUnit")}>
            <option value="month">per month</option>
            <option value="year">per year</option>
            <option value="total">total</option>
          </select>
          <input className={inputCls} type="number" min="0" placeholder="Bedrooms" value={form.bedrooms} onChange={set("bedrooms")} />
          <input className={inputCls} type="number" min="0" placeholder="Bathrooms" value={form.bathrooms} onChange={set("bathrooms")} />
          <input className={inputCls} type="number" min="0" placeholder="Area (m²)" value={form.area} onChange={set("area")} />
          <input className={inputCls} placeholder="Woreda (optional)" value={form.woreda} onChange={set("woreda")} />
          <input className={inputCls} placeholder="City (Addis Ababa)" value={form.city} onChange={set("city")} required />
          <input className={inputCls} placeholder="Sub-city (Bole)" value={form.subCity} onChange={set("subCity")} required />
        </div>

        <input className={inputCls} placeholder="Amenities, separated by commas (water, parking, wifi)" value={form.amenities} onChange={set("amenities")} />

        <div>
          <label className="block text-sm text-gray-600 mb-1">Photos (up to 6, max 5 MB each)</label>
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple
            onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 6))} />
          {files.length > 0 && <p className="text-xs text-gray-500 mt-1">{files.length} photo(s) selected</p>}
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button disabled={saving} className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2.5 rounded-lg disabled:opacity-60">
          {saving ? "Saving..." : "Save listing"}
        </button>
      </form>
    </div>
  );
}