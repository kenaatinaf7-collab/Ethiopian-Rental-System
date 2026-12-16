import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const FALLBACK = "https://placehold.co/800x500?text=No+Image";
const USD_RATE = 155;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const menu = [
  { name: "Dashboard", icon: "▦" },
  { name: "Listings", icon: "📋" },
  { name: "Messages", icon: "💬" },
  { name: "Performance", icon: "📈" },
  { name: "Payments", icon: "👛" },
  { name: "Settings", icon: "⚙" },
];

const revenueByYear = {
  2025: [400, 700, 500, 900, 1100, 1500, 2200, 1800, 1300, 900, 400, 600],
  2026: [500, 900, 300, 1200, 1500, 1900, 3000, 2100, 1600, 1000, 300, 500],
};

const initialMessages = [
  { id: 1, name: "Tolu Adekunle", property: "Luxury 3-Bedroom Villa", text: "Hi, is this apartment still available for viewing?", time: "1h ago", unread: true },
  { id: 2, name: "Okoro Mamode", property: "Luxury 3-Bedroom Villa", text: "Can you share more photos of the property?", time: "2h ago", unread: true },
  { id: 3, name: "Iyamah Mishael", property: "Cozy Studio Apartment", text: "Is the price negotiable for a 6-month lease?", time: "2h ago", unread: true },
];

const initialProperties = [
  { id: 1, title: "Luxury 3-Bedroom Villa", city: "Bole, Addis Ababa", views: 250, inquiries: 15, revenue: 85000, trend: "+8.5%", status: "Rented", listed: 15, top: true, img: "/images/villa.jpg" },
  { id: 2, title: "Cozy Studio Apartment", city: "Hawassa", views: 110, inquiries: 7, revenue: 0, trend: "+0.5%", status: "Vacant", listed: 3, top: false, img: "/images/apart.jpg" },
  { id: 3, title: "Modern Condominium", city: "Adama", views: 250, inquiries: 15, revenue: 25000, trend: "+8.5%", status: "Rented", listed: 10, top: false, img: "/images/condo-1.jpg" },
];

const notifications = ["New inquiry on Luxury 3-Bedroom Villa", "Cozy Studio Apartment is pending approval", "Your listing got 40 new views"];

const money = (v, cur) =>
  cur === "USD" ? `$${Math.round(v / USD_RATE).toLocaleString("en-US")}` : `${v.toLocaleString("en-US")} ETB`;

function useCountdown(startSeconds) {
  const [s, setS] = useState(startSeconds);
  useEffect(() => {
    const id = setInterval(() => setS((x) => (x > 0 ? x - 1 : startSeconds)), 1000);
    return () => clearInterval(id);
  }, [startSeconds]);
  return [String(Math.floor(s / 60)).padStart(2, "0"), String(s % 60).padStart(2, "0")];
}

function Sidebar({ tab, goTab, logout }) {
  return (
    <div className="flex flex-col justify-between h-full py-5">
      <div>
        <Link to="/" className="block px-6 mb-6">
          <span className="block font-serif text-2xl tracking-[0.15em]">MANA</span>
          <span className="block text-[10px] tracking-[0.4em] uppercase text-yellow-600">Kiraa Estates</span>
        </Link>
        {menu.map((m) => (
          <button
            key={m.name}
            onClick={() => goTab(m.name)}
            className={`w-full flex items-center gap-4 text-left px-6 py-3.5 text-[15px] transition ${
              tab === m.name ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600 font-semibold" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <span className="w-5 text-center">{m.icon}</span>
            {m.name}
          </button>
        ))}
      </div>
      <div className="text-[15px]">
        <button className="w-full flex items-center gap-4 px-6 py-3 text-gray-700 hover:bg-gray-50"><span className="w-5">❔</span>Help & Support</button>
        <button onClick={logout} className="w-full flex items-center gap-4 px-6 py-3 text-red-500 hover:bg-red-50"><span className="w-5">⎋</span>Logout</button>
      </div>
    </div>
  );
}

export default function LandlordDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState(2026);
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState("ETB");
  const [messages, setMessages] = useState(initialMessages);
  const [properties, setProperties] = useState(initialProperties);
  const [bellOpen, setBellOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [toast, setToast] = useState("");
  const [mm, ss] = useCountdown(3540);

  const revenue = revenueByYear[year];
  const max = Math.max(...revenue);
  const total = revenue.reduce((a, b) => a + b, 0) * 1000;
  const unread = messages.filter((m) => m.unread).length;

  const stats = useMemo(() => [
    { label: "Active Listings", value: `${properties.length} Listings`, badge: "+1 New Listing This Week", bg: "bg-blue-50", chip: "bg-blue-200 text-blue-800", icon: "🏢" },
    { label: "Pending Approvals", value: "2 Pending", badge: "85% Approval Rate", bg: "bg-amber-50", chip: "bg-amber-200 text-amber-800", icon: "📝" },
    { label: "New Inquiries", value: `${unread + 5} Inquiries`, badge: "+3 New Messages in 24H", bg: "bg-green-50", chip: "bg-green-200 text-green-800", icon: "💬" },
    { label: "Total Views", value: properties.reduce((a, p) => a + p.views, 0) + 625 + "", badge: "+12% Increase This Week", bg: "bg-purple-50", chip: "bg-purple-200 text-purple-800", icon: "👁" },
  ], [properties, unread]);

  const filtered = properties.filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.city.toLowerCase().includes(search.toLowerCase())
  );

  const notify = (t) => { setToast(t); setTimeout(() => setToast(""), 2500); };
  const goTab = (m) => { setTab(m); setMenuOpen(false); };
  const logout = () => {
    try { localStorage.removeItem("token"); localStorage.removeItem("user"); } catch {}
    navigate("/login");
  };
  const markAllRead = () => setMessages((ms) => ms.map((m) => ({ ...m, unread: false })));
  const toggleStatus = (id) =>
    setProperties((ps) => ps.map((p) => (p.id === id ? { ...p, status: p.status === "Rented" ? "Vacant" : "Rented" } : p)));

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900">
      <aside className="hidden md:block w-56 bg-white shrink-0 sticky top-0 h-screen">
        <Sidebar tab={tab} goTab={goTab} logout={logout} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <aside className="w-64 bg-white shadow-xl"><Sidebar tab={tab} goTab={goTab} logout={logout} /></aside>
          <div className="flex-1 bg-black/40" onClick={() => setMenuOpen(false)} />
        </div>
      )}

      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="bg-white flex flex-wrap items-center gap-3 px-4 md:px-6 py-3 relative z-30">
          <button className="md:hidden text-2xl" onClick={() => setMenuOpen(true)} aria-label="Menu">☰</button>

          <div className="relative">
            <button onClick={() => { setUserOpen(!userOpen); setBellOpen(false); }} className="flex items-center gap-3 text-left">
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 text-white font-bold flex items-center justify-center ring-2 ring-blue-500">G</span>
              <span>
                <span className="block text-sm">Good Afternoon, <b>Gemeda</b></span>
                <span className="block text-xs text-gray-600">Manage your properties, inquiries, and performance</span>
              </span>
              <span className="text-gray-500">⌄</span>
            </button>
            {userOpen && (
              <div className="absolute left-0 top-14 w-48 bg-white rounded-xl shadow-lg border text-sm overflow-hidden">
                <button onClick={() => goTab("Settings")} className="w-full text-left px-4 py-2.5 hover:bg-gray-50">Profile & Settings</button>
                <button onClick={() => setCurrency(currency === "ETB" ? "USD" : "ETB")} className="w-full text-left px-4 py-2.5 hover:bg-gray-50">
                  {currency === "ETB" ? "Show in USD" : "Show in ETB"}
                </button>
                <button onClick={logout} className="w-full text-left px-4 py-2.5 text-red-500 hover:bg-red-50">Logout</button>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-[180px] max-w-xl mx-auto flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5">
            <span className="text-gray-500">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm focus:outline-none"
              placeholder="Search for properties, inquiries or analytics..."
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="relative">
              <button onClick={() => { setBellOpen(!bellOpen); setUserOpen(false); }} className="relative w-10 h-10 rounded-full bg-gray-100 text-lg" aria-label="Notifications">
                🔔
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-blue-600 rounded-full" />
              </button>
              {bellOpen && (
                <div className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-lg border text-sm">
                  {notifications.map((n) => <p key={n} className="px-4 py-3 border-b last:border-0">{n}</p>)}
                </div>
              )}
            </div>
            <Link to="/add-property" className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition">
              Add a New Listing
            </Link>
          </div>
        </header>

        <main className="p-4 md:p-6 space-y-5">
          {tab === "Listings" && (
            <section className="bg-white rounded-2xl shadow p-5">
              <h2 className="font-semibold mb-3">All Listings ({filtered.length})</h2>
              <div className="divide-y">
                {filtered.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 py-3">
                    <img src={p.img} alt="" className="w-16 h-12 rounded-lg object-cover" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; }} />
                    <div className="flex-1"><p className="font-medium text-sm">{p.title}</p><p className="text-xs text-gray-500">{p.city}</p></div>
                    <button onClick={() => toggleStatus(p.id)} className={`text-xs rounded px-2 py-1 ${p.status === "Rented" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>{p.status}</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === "Messages" && (
            <section className="bg-white rounded-2xl shadow p-5">
              <div className="flex justify-between mb-3"><h2 className="font-semibold">Messages</h2><button onClick={markAllRead} className="text-sm text-blue-600">Mark all as read</button></div>
              {messages.map((m) => (
                <div key={m.id} className="flex gap-3 py-3 border-b last:border-0">
                  <span className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">{m.name[0]}</span>
                  <div className="flex-1"><p className="text-sm font-semibold">{m.name} • {m.property}</p><p className="text-sm text-gray-600">{m.text}</p></div>
                  {m.unread && <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-2" />}
                </div>
              ))}
            </section>
          )}

          {["Performance", "Payments", "Settings"].includes(tab) && (
            <section className="bg-white rounded-2xl shadow p-12 text-center">
              <h2 className="font-serif text-3xl mb-2">{tab}</h2>
              <p className="text-gray-500">This page is coming soon.</p>
            </section>
          )}

          {tab === "Dashboard" && (
            <>
              <h2 className="font-semibold">Performance Overview</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className={`${s.bg} rounded-2xl p-4`}>
                    <div className="flex justify-between text-xs text-gray-700"><span>{s.label}</span><span>{s.icon}</span></div>
                    <p className="text-xl font-bold mt-2">{s.value}</p>
                    <span className={`inline-block mt-3 text-[10px] rounded px-2 py-1 ${s.chip}`}>{s.badge}</span>
                  </div>
                ))}
              </div>

              <h2 className="font-semibold">Revenue Snapshot</h2>
              <div className="grid lg:grid-cols-[1fr_280px] gap-4">
                <div className="bg-white rounded-2xl p-5 shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-sm">Revenue Performance Overview</h3>
                      <p className="text-xs text-gray-500">Total: {money(total, currency)}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setCurrency(currency === "ETB" ? "USD" : "ETB")} className="border rounded-full px-3 py-1 text-xs">{currency}</button>
                      <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="border rounded-full px-3 py-1 text-xs bg-white">
                        {Object.keys(revenueByYear).map((y) => <option key={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex items-end gap-2 sm:gap-4 h-64 pt-6">
                    {revenue.map((v, i) => {
                      const peak = v === max;
                      return (
                        <div key={months[i]} className="flex-1 flex flex-col items-center justify-end h-full">
                          <span className="text-[10px] sm:text-xs font-semibold mb-1">{money(v * 1000, currency).replace(",000", "K")}</span>
                          <div
                            title={`${months[i]}: ${money(v * 1000, currency)}`}
                            className={`w-full rounded-2xl transition-all duration-500 ${peak ? "bg-blue-600" : "bg-blue-300 hover:bg-blue-400"}`}
                            style={{ height: `${Math.max((v / max) * 72, 8)}%`, opacity: peak ? 1 : 0.35 + (v / max) * 0.65 }}
                          />
                          <span className="text-[10px] sm:text-xs text-blue-600 mt-2">{months[i]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center px-4 py-3 border-b">
                    <h3 className="font-semibold text-sm">Recent Messages</h3>
                    <button onClick={markAllRead} className="text-gray-400" title="Mark all as read">⋯</button>
                  </div>
                  <div className="p-3 space-y-3 flex-1">
                    {messages.map((m) => (
                      <button key={m.id} onClick={() => setMessages((ms) => ms.map((x) => (x.id === m.id ? { ...x, unread: false } : x)))}
                        className="w-full text-left flex gap-3 rounded-xl bg-gray-50 p-3 hover:bg-gray-100">
                        <span className="w-9 h-9 shrink-0 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">{m.name[0]}</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[11px] font-semibold truncate">{m.name} • {m.property}</span>
                          <span className="block text-[11px] text-gray-600 mt-0.5">{m.text}</span>
                          <span className="block text-[9px] text-gray-400 text-right">{m.time}</span>
                        </span>
                        {m.unread && <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-1 shrink-0" />}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => goTab("Messages")} className="text-xs py-3 border-t text-gray-600 hover:bg-gray-50">View All »</button>
                </div>
              </div>

              <h2 className="font-semibold">Top Performing Properties</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl shadow p-3">
                    <div className="relative">
                      <img src={p.img} alt={p.title} className="h-32 w-full object-cover rounded-xl" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; }} />
                      {p.top && <span className="absolute top-2 left-2 bg-white/90 text-[10px] px-2 py-0.5 rounded">Top Performer</span>}
                    </div>
                    <p className="font-semibold text-xs mt-3">{p.title}</p>
                    <p className="text-[11px] text-gray-500">📍 {p.city}</p>
                    <div className="grid grid-cols-3 gap-1.5 mt-3 text-center">
                      {[["👁", `${p.views} Views`], ["💬", `${p.inquiries} Inquiries`], ["📈", "Revenue"]].map(([ic, l], i) => (
                        <div key={l} className="border rounded-lg py-1.5">
                          <p className="text-[10px] font-medium">{ic} {l}</p>
                          <p className="text-[8px] text-green-600">{i === 2 ? money(p.revenue, currency) : p.trend}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-3 text-[10px] text-gray-500">
                      <button onClick={() => toggleStatus(p.id)} className={`rounded px-2 py-1 ${p.status === "Rented" ? "bg-gray-200 text-gray-800" : "bg-gray-100"}`}>
                        {p.status === "Rented" ? "● Rented" : "Vacant"}
                      </button>
                      Listed {p.listed} days ago
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button onClick={() => (p.status === "Rented" ? notify("Message sent to tenant") : navigate(`/properties/${p.id}`))}
                        className="border border-blue-700 text-blue-700 text-[11px] rounded-lg py-2 hover:bg-blue-50">
                        {p.status === "Rented" ? "Contact Tenant" : "Edit Listing"}
                      </button>
                      <button onClick={() => goTab("Performance")} className="bg-blue-700 text-white text-[11px] rounded-lg py-2 hover:bg-blue-800">View Performance</button>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && <p className="text-gray-500 text-sm col-span-full">No properties found.</p>}

                <div className="rounded-2xl p-5 text-white flex flex-col items-center justify-center text-center bg-gradient-to-br from-teal-500 via-teal-400 to-blue-400 min-h-[260px]">
                  <span className="w-14 h-14 rounded-full bg-slate-800 text-[8px] font-bold flex items-center justify-center ring-2 ring-yellow-400">SPECIAL<br />OFFER</span>
                  <p className="font-semibold mt-3">Boost Your Listings</p>
                  <p className="bg-white text-red-500 font-bold rounded px-4 py-1.5 my-3 text-sm">-20% Off</p>
                  <p className="text-xs italic">on Featured Promotions</p>
                  <div className="flex items-center gap-1 my-3 text-xs">
                    <span className="bg-white text-black rounded px-2 py-1">{mm}</span>:<span className="bg-white text-black rounded px-2 py-1">{ss}</span>
                  </div>
                  <button onClick={() => { setClaimed(true); notify("Offer claimed: 20% off featured promotions"); }}
                    disabled={claimed} className="w-full bg-white text-black text-sm rounded-lg py-2 disabled:opacity-70">
                    {claimed ? "Offer claimed ✓" : "Claim Offer"}
                  </button>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-5 py-3 rounded-lg shadow-lg z-50">{toast}</div>}
    </div>
  );
}