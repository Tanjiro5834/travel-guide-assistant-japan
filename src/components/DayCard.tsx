import { Link } from "react-router-dom";
import type { Day } from "../data/types";

interface DayCardProps {
  day: Day;
}

export default function DayCard({ day }: DayCardProps) {
  return (
    <Link
      to={`/day/${day.id}`}
      className="group relative block bg-white rounded-3xl border border-zinc-200/90 p-5 shadow-[0_2px_10px_rgba(24,24,27,0.03)] hover:border-zinc-900 hover:shadow-[0_8px_24px_rgba(24,24,27,0.07)] active:scale-[0.99] transition-all"
    >
      {/* Top Row: Day Tag + First Stop Time */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg bg-rose-600 text-white">
            DAY 0{day.dayNumber}
          </span>
          <span className="font-mono text-[11px] font-medium text-zinc-500">
            {day.stops[0]?.timeSlot.split("–")[0].trim()} START
          </span>
        </div>

        <span className="font-mono text-[11px] font-semibold text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-lg">
          {day.stops.length} STOPS
        </span>
      </div>

      {/* Main Title & Emoji */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="font-serif text-xl sm:text-[22px] font-bold tracking-tight text-zinc-900 group-hover:text-rose-700 transition-colors leading-snug">
            {day.areaName}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {day.summary}
          </p>
        </div>

        <div
          className="w-13 h-13 rounded-2xl bg-[#F6F5F0] border border-zinc-200/80 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform"
          aria-hidden="true"
        >
          {day.emoji}
        </div>
      </div>

      {/* Mini Stop Preview Strip */}
      <div className="mt-4 pt-3.5 border-t border-dashed border-zinc-200 flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-zinc-500 truncate">
          {day.stops.map((s) => s.name.split("&")[0].trim()).join(" → ")}
        </p>
        <span
          className="w-7 h-7 rounded-full bg-zinc-100 group-hover:bg-zinc-900 group-hover:text-white text-zinc-700 flex items-center justify-center text-xs font-bold shrink-0 transition-colors"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}
