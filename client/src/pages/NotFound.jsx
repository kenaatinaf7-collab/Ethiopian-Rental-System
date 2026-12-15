import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-24 px-4">
      <p className="font-serif text-8xl text-gold">404</p>
      <p className="text-gray-600 mt-2 mb-6">This page could not be found.</p>
      <Link to="/" className="bg-navy text-white uppercase tracking-wider text-xs px-6 py-3 rounded-md">
        Back to home
      </Link>
    </div>
  );
}