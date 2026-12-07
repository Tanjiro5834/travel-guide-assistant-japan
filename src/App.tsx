import { useState } from "react";
import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useLocation,
} from "react-router-dom";
import { trip } from "./data/trip";
import HomePage from "./pages/HomePage";
import DayDetailPage from "./pages/DayDetailPage";
import PracticalInfoPage from "./pages/PracticalInfoPage";

function NavigationShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isItinerary =
    location.pathname === "/" || location.pathname.startsWith("/day/");

  const navLinkClass = (active: boolean) =>
    `min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all ${
      active
        ? "bg-zinc-900 text-white shadow-xs"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
    }`;

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-zinc-900 flex flex-col md:flex-row font-sans">
      {/* Mobile Top Bar (< md) */}
      <header className="md:hidden sticky top-0 z-30 bg-[#F6F5F0]/95 backdrop-blur-md border-b border-zinc-200/80 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-lg leading-none" aria-hidden="true">
            ⛩️
          </span>
          <span className="font-serif font-bold text-base text-zinc-900">
            {trip.title}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-800 font-mono text-xs font-bold cursor-pointer"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* Mobile Drawer (< md) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[80vw] bg-white h-full border-r border-zinc-200 p-5 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-rose-600">
                  MNL ✈ TYO • {trip.days.length} DAYS
                </p>
                <h2 className="mt-1 font-serif text-xl font-bold text-zinc-900">
                  {trip.title}
                </h2>
              </div>

              <nav aria-label="Primary navigation" className="space-y-1.5">
                <NavLink
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(isItinerary)}
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    ⛩️
                  </span>
                  <span>Itinerary</span>
                </NavLink>

                <NavLink
                  to="/info"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => navLinkClass(isActive)}
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    🏮
                  </span>
                  <span>Field Guide</span>
                </NavLink>
              </nav>
            </div>

            <p className="font-mono text-[11px] text-zinc-400">
              Offline PWA Companion
            </p>
          </aside>
        </div>
      )}

      {/* Desktop Left Sidebar (>= md) */}
      <aside
        aria-label="Sidebar navigation"
        className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:justify-between bg-white border-r border-zinc-200/90 p-5 sticky top-0 h-screen"
      >
        <div className="space-y-7">
          <div className="pb-5 border-b border-zinc-100">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-rose-600">
              MNL ✈ TYO • {trip.days.length} DAYS
            </span>
            <h2 className="mt-1.5 font-serif text-xl font-bold tracking-tight text-zinc-900 leading-snug">
              {trip.title}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-zinc-500">
              Apr 12 – Apr 15, 2027
            </p>
          </div>

          <nav aria-label="Primary navigation" className="space-y-1.5">
            <p className="px-3.5 pb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              Menu
            </p>

            <NavLink to="/" className={navLinkClass(isItinerary)}>
              <span className="text-base leading-none" aria-hidden="true">
                ⛩️
              </span>
              <span>Itinerary</span>
            </NavLink>

            <NavLink
              to="/info"
              className={({ isActive }) => navLinkClass(isActive)}
            >
              <span className="text-base leading-none" aria-hidden="true">
                🏮
              </span>
              <span>Field Guide</span>
            </NavLink>
          </nav>
        </div>

        <div className="pt-4 border-t border-zinc-100">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            Static Offline Guide
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 px-4 sm:px-8 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <NavigationShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/day/:id" element={<DayDetailPage />} />
          <Route path="/info" element={<PracticalInfoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </NavigationShell>
    </HashRouter>
  );
}
