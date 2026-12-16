import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const USD_RATE = 155; // 1 USD = 155 ETB (gatii ammaa irratti jijjiiri)

const formatPrice = (price, currency) =>
  currency === "USD"
    ? `$${Math.round(Number(price) / USD_RATE).toLocaleString("en-US")}`
    : `${Number(price).toLocaleString("en-US")} ETB`;

const FALLBACK = "https://placehold.co/800x500?text=No+Image";

export default function PropertyCard({ property, currency = "ETB" }) {
  const { _id, title, price, priceUnit, listingType, bedrooms, bathrooms, area, address, images } = property;
  const [liked, setLiked] = useState(false);

  const toggleLike = (e) => {
    e.preventDefault(); // do not open the details page
    setLiked(!liked);
  };

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
      <Link
        to={`/properties/${_id}`}
        className="group block rounded-2xl shadow-md hover:shadow-2xl transition-shadow bg-white overflow-hidden"
      >
        <div className="relative overflow-hidden">
          <img
            src={images[0]}
            alt={title}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK;
            }}
            className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <span className="absolute top-3 left-3 bg-gold text-black text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            For {listingType}
          </span>
          <motion.button
            onClick={toggleLike}
            whileTap={{ scale: 1.5 }}
            className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full w-9 h-9 flex items-center justify-center text-lg shadow"
            aria-label="Add to favorites"
          >
            {liked ? "❤️" : "🤍"}
          </motion.button>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg group-hover:text-gold-dark transition-colors">
            {title}
          </h3>
          <p className="text-gray-500 text-sm">
            📍 {address.subCity}, {address.city}
          </p>
          <p className="text-navy font-bold text-lg mt-2">
            {formatPrice(price, currency)}
            <span className="text-gray-400 text-sm font-normal"> / {priceUnit}</span>
          </p>
          <div className="flex gap-4 text-sm text-gray-600 mt-3 pt-3 border-t">
            <span>🛏 {bedrooms}</span>
            <span>🚿 {bathrooms}</span>
            <span>📐 {area} m²</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}