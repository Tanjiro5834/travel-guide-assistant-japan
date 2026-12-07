import { useEffect, useState } from "react";

export default function OfflineBadge() {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold tracking-wider uppercase border ${
        isOnline
          ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
          : "bg-amber-500/20 text-amber-200 border-amber-400/40"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full animate-pulse ${
          isOnline ? "bg-emerald-400" : "bg-amber-400"
        }`}
        aria-hidden="true"
      />
      <span>{isOnline ? "Offline Ready" : "Offline Mode"}</span>
    </div>
  );
}
