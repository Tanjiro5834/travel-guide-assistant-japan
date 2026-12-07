import { Link, useParams } from "react-router-dom";
import { trip } from "../data/trip";
import StopCard from "../components/StopCard";

export default function DayDetailPage() {
  const { id } = useParams<{ id: string }>();
  const day = trip.days.find((d) => d.id === id);

  if (!day) {
    return (
      <div className="bg-white rounded-3xl border border-zinc-200 p-6 text-center space-y-4">
        <p className="text-sm font-semibold text-zinc-800">Day not found.</p>
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-zinc-900 text-white font-semibold text-xs"
        >
          Back to Itinerary
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Bar: Back + Quick Day Switcher */}
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-zinc-200 text-zinc-900 hover:border-zinc-900 font-bold text-xs transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Overview</span>
        </Link>

        <div
          className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-zinc-200"
          aria-label="Switch day"
        >
          {trip.days.map((d) => {
            const active = d.id === day.id;
            return (
              <Link
                key={d.id}
                to={`/day/${d.id}`}
                className={`min-h-[36px] min-w-[38px] px-2.5 rounded-xl font-mono text-xs font-bold flex items-center justify-center transition-colors ${
                  active
                    ? "bg-rose-600 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                D{d.dayNumber}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Area Header Banner */}
      <header className="bg-white rounded-3xl border border-zinc-200/90 p-5 shadow-[0_2px_10px_rgba(24,24,27,0.03)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-rose-600">
              DAY 0{day.dayNumber} OF 0{trip.days.length}
            </span>
            <h1 className="mt-1 font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-900 leading-tight">
              {day.areaName}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {day.summary}
            </p>
          </div>

          <div
            className="w-13 h-13 rounded-2xl bg-[#F6F5F0] border border-zinc-200/80 flex items-center justify-center text-2xl shrink-0"
            aria-hidden="true"
          >
            {day.emoji}
          </div>
        </div>
      </header>

      {/* Stops Timeline */}
      <section aria-label="Stops timeline" className="pt-1">
        {day.stops.map((stop, idx) => (
          <StopCard
            key={stop.id}
            stop={stop}
            index={idx}
            isLast={idx === day.stops.length - 1}
          />
        ))}
      </section>

      {/* Editorial Travel Tip Callout */}
      <aside
        aria-label="Travel tip of the day"
        className="rounded-3xl bg-zinc-900 text-white p-5 shadow-md"
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full bg-rose-500"
            aria-hidden="true"
          />
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-rose-400">
            Local Field Tip • Day 0{day.dayNumber}
          </p>
        </div>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-200">
          {day.travelTip}
        </p>
      </aside>
    </div>
  );
}
