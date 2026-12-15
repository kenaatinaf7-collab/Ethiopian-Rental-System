export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 sm:grid-cols-3">
        <div>
          <h3 className="text-white font-bold text-lg">🏠 HouseRental</h3>
          <p className="text-sm mt-2">
            Find houses for rent and sale across Ethiopia, easily.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Links</h4>
          <ul className="text-sm space-y-1">
            <li>Properties</li>
            <li>Become a Landlord</li>
            <li>About Us</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Contact Us</h4>
          <p className="text-sm">📞 +251713432289</p>
          <p className="text-sm">✉️ kenaatinaf15@gmail.com</p>
        </div>
      </div>
      <div className="text-center text-xs py-4 border-t border-gray-700">
        © {new Date().getFullYear()} HouseRental. All rights reserved.
      </div>
    </footer>
  );
}