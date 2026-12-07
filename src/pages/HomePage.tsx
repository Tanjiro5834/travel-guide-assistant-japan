import { trip } from "../data/trip";
import DayCard from "../components/DayCard";
import OfflineBadge from "../components/OfflineBadge";

function formatDateRange(startIso: string, endIso: string): string {
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const year = end.getFullYear();
  return `${start.toLocaleDateString("en-US", opts)} – ${end.toLocaleDateString("en-US", opts)}, ${year}`;
}

export default function HomePage() {
  const totalStops = trip.days.reduce((sum, d) => sum + d.stops.length, 0);

  return (
    <div className="space-y-6">
      {/* Editorial Boarding-Pass Hero Card */}
      <header className="relative overflow-hidden bg-zinc-900 text-white rounded-3xl p-6 shadow-lg shadow-zinc-900/10">
        {/* Subtle decorative circle */}
        <div
          className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-rose-600/20 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-zinc-400">
            MNL ✈ TYO • {trip.days.length} DAYS
          </span>
          <OfflineBadge />
        </div>

        <h1 className="mt-4 font-serif text-3xl sm:text-[34px] font-bold tracking-tight text-white leading-[1.12]">
          {trip.title}
        </h1>

        <p className="mt-1.5 font-mono text-xs text-zinc-300">
          {formatDateRange(trip.startDate, trip.endDate)}
        </p>

        {/* Bento Quick Stats */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Areas
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-white">
              {trip.days.length} Zones
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Stops
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-white">
              {totalStops} Pins
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Mode
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-rose-400">
              Kid-Paced
            </p>
          </div>
        </div>
      </header>

      {/* Section Label */}
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500">
          Daily Route Cards
        </span>
        <span className="font-mono text-[11px] text-zinc-400">
          Tap to open timeline
        </span>
      </div>

      {/* Day Cards */}
      <section aria-label="Daily itinerary" className="space-y-3.5">
        {trip.days.map((day) => (
          <DayCard key={day.id} day={day} />
        ))}
      </section>
    </div>
  );
}
