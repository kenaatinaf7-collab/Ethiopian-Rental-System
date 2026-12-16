import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import PropertyCard from "../components/PropertyCard";
import { useLang } from "../i18n/LanguageContext";
const inputCls =
  "border border-gray-300 rounded-lg p-2.5 bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold";

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("ETB");

  const [data, setData] = useState({ properties: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useLang();

  // Back to page 1 whenever a filter changes
  useEffect(() => setPage(1), [city, type, maxPrice, sort]);

  useEffect(() => {
    setLoading(true);
    setError("");
    // small delay so we do not call the API on every keystroke
    const timer = setTimeout(() => {
      api
        .get("/properties", { params: { city, type, maxPrice, sort, page, limit: 9 } })
        .then((res) => setData(res.data))
        .catch(() => setError("Cannot load properties. Is the server running?"))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [city, type, maxPrice, sort, page]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-4xl">Properties</h1>
        <button
          onClick={() => setCurrency(currency === "ETB" ? "USD" : "ETB")}
          className="px-4 py-2 rounded-lg border border-gold text-sm font-semibold hover:bg-gold hover:text-black transition-colors"
        >
          {currency === "ETB" ? "Show in USD" : "Show in ETB"}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <input className={inputCls} placeholder="City (Addis Ababa, Adama...)"
          value={city} onChange={(e) => setCity(e.target.value)} />
        <select className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          <option value="condominium">Condominium</option>
          <option value="villa">Villa</option>
          <option value="apartment">Apartment</option>
        </select>
        <input className={inputCls} type="number" min="0" placeholder="Max price (ETB)"
          value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        <select className={inputCls} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      {error && <p className="text-red-600 text-center py-8">{error}</p>}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 rounded-2xl bg-gray-200 animate-pulse" />
          ))}
        </div>
      ) : data.properties.length === 0 ? (
        !error && <p className="text-gray-500 text-center py-12">No properties found.</p>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{data.total} properties</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.properties.map((p) => (
              <PropertyCard key={p._id} property={p} currency={currency} />
            ))}
          </div>

          {data.pages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <button disabled={page <= 1} onClick={() => setPage(page - 1)}
                className="px-4 py-2 rounded-lg border disabled:opacity-40">← Prev</button>
              <span className="text-sm">Page {page} of {data.pages}</span>
              <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}
                className="px-4 py-2 rounded-lg border disabled:opacity-40">Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
