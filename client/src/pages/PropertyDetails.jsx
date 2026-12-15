import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import api from "../api/axios";

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/properties/${id}`)
      .then((res) => setProperty(res.data.property))
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-6xl mx-auto p-8 text-center">
        <p className="text-gray-500 mb-4">Property not found.</p>
        <Link to="/listings" className="text-navy hover:underline">
          ← Back to properties
        </Link>
      </div>
    );
  }

  const {
    title, description, price, priceUnit, listingType, type,
    bedrooms, bathrooms, area, address, location, images, amenities, owner,
  } = property;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Link to="/listings" className="text-navy hover:underline text-sm">
        ← Back to properties
      </Link>

      <div className="grid lg:grid-cols-3 gap-8 mt-4">
        <div className="lg:col-span-2">
          <img
            src={images[activeImage]}
            alt={title}
            className="w-full h-72 sm:h-96 object-cover rounded-xl"
          />
          <div className="flex gap-2 mt-3 overflow-x-auto">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${title} ${i + 1}`}
                onClick={() => setActiveImage(i)}
                className={`h-20 w-28 object-cover rounded-lg cursor-pointer border-2 ${
                  i === activeImage ? "border-gold" : "border-transparent"
                }`}
              />
            ))}
          </div>

          <div className="mt-6">
            <span className="inline-block bg-gold/20 text-gold-dark text-xs px-3 py-1 rounded-full capitalize">
              For {listingType} · {type}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-2">{title}</h1>
            <p className="text-gray-500">
              {address.subCity}, {address.city} (Woreda {address.woreda})
            </p>
            <p className="text-navy font-bold text-2xl mt-3">
              {price.toLocaleString()} ETB / {priceUnit}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 text-center">
            <div className="bg-white rounded-lg shadow p-3">
              <p className="text-xl">🛏</p>
              <p className="font-semibold">{bedrooms}</p>
              <p className="text-xs text-gray-500">Bedrooms</p>
            </div>
            <div className="bg-white rounded-lg shadow p-3">
              <p className="text-xl">🚿</p>
              <p className="font-semibold">{bathrooms}</p>
              <p className="text-xs text-gray-500">Bathrooms</p>
            </div>
            <div className="bg-white rounded-lg shadow p-3">
              <p className="text-xl">📐</p>
              <p className="font-semibold">{area} m²</p>
              <p className="text-xs text-gray-500">Area</p>
            </div>
          </div>

          <h2 className="text-xl font-semibold mt-8 mb-2">Description</h2>
          <p className="text-gray-700 leading-relaxed">{description}</p>

          <h2 className="text-xl font-semibold mt-8 mb-2">Amenities</h2>
          <div className="flex flex-wrap gap-2">
            {amenities.map((a) => (
              <span key={a} className="bg-gray-100 px-3 py-1 rounded-full text-sm capitalize">
                ✓ {a}
              </span>
            ))}
          </div>

          {location?.lat && (
            <>
              <h2 className="text-xl font-semibold mt-8 mb-2">Location</h2>
              <div className="h-72 rounded-xl overflow-hidden z-0">
                <MapContainer
                  center={[location.lat, location.lng]}
                  zoom={14}
                  scrollWheelZoom={false}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[location.lat, location.lng]}>
                    <Popup>{title}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow p-5 sticky top-24">
            <h3 className="font-semibold text-lg">Contact the landlord</h3>
            <p className="text-gray-700 mt-2">👤 {owner?.name}</p>
            <p className="text-gray-700">📞 {owner?.phone}</p>

            <a
              href={`tel:${owner?.phone}`}
              className="block text-center bg-navy text-white py-3 rounded-lg mt-4 hover:bg-navy-dark"
            >
              Call now
            </a>
            <button
              className="w-full border border-navy text-navy py-3 rounded-lg mt-3 hover:bg-gray-50"
              onClick={() => alert("Messaging will be added soon.")}
            >
              Send a message
            </button>
            <button
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg mt-3 hover:bg-gray-50"
              onClick={() => alert("Favorites will be added soon.")}
            >
              ♡ Save to favorites
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}