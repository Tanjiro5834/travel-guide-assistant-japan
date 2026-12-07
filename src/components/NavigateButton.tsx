import { openNativeMaps, type MapsMode } from "../lib/maps";

interface NavigateButtonProps {
  lat: number;
  lng: number;
  stopName: string;
  mode?: MapsMode;
}

export default function NavigateButton({
  lat,
  lng,
  stopName,
  mode = "dir",
}: NavigateButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openNativeMaps(lat, lng, mode)}
      aria-label={`Navigate to ${stopName} in Maps`}
      className="min-h-[46px] w-full inline-flex items-center justify-between px-4 py-2.5 rounded-2xl bg-zinc-900 hover:bg-rose-600 active:bg-zinc-800 text-white font-semibold text-xs tracking-wide transition-colors cursor-pointer group"
    >
      <span className="flex items-center gap-2">
        <svg
          className="w-4 h-4 shrink-0 text-rose-400 group-hover:text-white transition-colors"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
        <span>Navigate in Maps</span>
      </span>

      <span className="font-mono text-[10px] text-zinc-400 group-hover:text-white/90">
        {lat.toFixed(3)}, {lng.toFixed(3)} ↗
      </span>
    </button>
  );
}
