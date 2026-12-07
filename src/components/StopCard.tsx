import type { Stop } from "../data/types";
import FamilyNotes from "./FamilyNotes";
import NavigateButton from "./NavigateButton";

interface StopCardProps {
  stop: Stop;
  index: number;
  isLast: boolean;
}

export default function StopCard({ stop, index, isLast }: StopCardProps) {
  const [startTime, endTime] = stop.timeSlot.split("–").map((t) => t.trim());

  return (
    <div className="relative flex gap-3">
      {/* Left Time + Rail Column */}
      <div className="w-14 shrink-0 flex flex-col items-center pt-1">
        <span className="font-mono text-xs font-bold tabular-nums text-zinc-900">
          {startTime}
        </span>
        {endTime && (
          <span className="font-mono text-[10px] tabular-nums text-zinc-400 mt-0.5">
            {endTime}
          </span>
        )}

        <div className="mt-2.5 w-6 h-6 rounded-full bg-rose-600 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-xs">
          {index + 1}
        </div>

        {!isLast && (
          <div
            className="w-px flex-1 border-l-2 border-dashed border-zinc-300 my-2"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Main Card */}
      <article className="flex-1 min-w-0 bg-white rounded-3xl border border-zinc-200/90 p-4 sm:p-5 shadow-[0_2px_10px_rgba(24,24,27,0.03)] mb-5">
        <h3 className="font-serif text-lg sm:text-[19px] font-bold tracking-tight text-zinc-900 leading-snug">
          {stop.name}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
          {stop.description}
        </p>

        {/* Kid & Stroller Notes */}
        <div className="mt-3.5 pt-3 border-t border-zinc-100">
          <FamilyNotes notes={stop.familyNotes} />
        </div>

        {/* Split Food Grid */}
        {stop.food && (stop.food.konbini || stop.food.restaurant) && (
          <div className="mt-4 grid grid-cols-1 gap-2">
            {stop.food.konbini && (
              <div className="rounded-2xl bg-[#F6F5F0] border border-zinc-200/80 p-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm" aria-hidden="true">
                    🍙
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Quick Konbini
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-zinc-800 leading-snug">
                  {stop.food.konbini}
                </p>
              </div>
            )}

            {stop.food.restaurant && (
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm" aria-hidden="true">
                    🍜
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    Kids Sit-Down
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-zinc-900 leading-snug">
                  {stop.food.restaurant}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-4">
          <NavigateButton lat={stop.lat} lng={stop.lng} stopName={stop.name} />
        </div>
      </article>
    </div>
  );
}
