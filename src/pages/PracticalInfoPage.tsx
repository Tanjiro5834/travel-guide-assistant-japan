import { useState } from "react";

type TipCategory = "ALL" | "FOOD" | "TRANSIT" | "COMFORT";

interface TipItem {
  emoji: string;
  category: Exclude<TipCategory, "ALL">;
  tag: string;
  title: string;
  detail: string;
}

const PRACTICAL_TIPS: TipItem[] = [
  {
    emoji: "🏪",
    category: "FOOD",
    tag: "KONBINI MEALS",
    title: "Convenience stores are reliable for kids’ meals",
    detail:
      "7-Eleven, Lawson, and FamilyMart stock fresh salmon/tuna onigiri, tamago egg sandwiches, steamed nikuman buns, cut fruit, yogurt, and warm bento boxes—ideal for fast, fuss-free meals.",
  },
  {
    emoji: "🥢",
    category: "FOOD",
    tag: "DINING & PACKING",
    title: "Restaurants provide kids’ tableware; bring a small hand towel",
    detail:
      "Most family restaurants automatically bring plastic cups, small forks/spoons, and divider plates for children. Many public and park restrooms lack paper towels, so pack a small hand towel.",
  },
  {
    emoji: "🚅",
    category: "TRANSIT",
    tag: "SHINKANSEN RULE",
    title: "JR Pass reminder: avoid Nozomi trains; use Hikari or Sakura",
    detail:
      "If traveling between cities with a nationwide JR Pass, standard boarding covers Hikari, Sakura, and Kodama Shinkansen services. Nozomi and Mizuho trains require a supplemental ticket.",
  },
  {
    emoji: "💳",
    category: "TRANSIT",
    tag: "IC CARD",
    title: "Suica / Pasmo is simplest for single-city trips",
    detail:
      "For Tokyo-only trips, load a Welcome Suica, Pasmo, or Apple Wallet IC card—no pass optimization needed. Kids aged 6–11 get half-fare Child IC cards (show passport at station office); under 6 ride free.",
  },
  {
    emoji: "🚕",
    category: "COMFORT",
    tag: "TAXI HELPER",
    title: "When to skip the train and grab a taxi",
    detail:
      "Take a taxi whenever it is raining, carrying luggage or a folded stroller during rush hour, or when kids are overtired. Short 10–15 minute Tokyo rides split across a family often cost nearly the same as four train fares.",
  },
];

const FILTERS: { id: TipCategory; label: string }[] = [
  { id: "ALL", label: "All Tips" },
  { id: "FOOD", label: "Food" },
  { id: "TRANSIT", label: "Trains & IC" },
  { id: "COMFORT", label: "Comfort" },
];

export default function PracticalInfoPage() {
  const [selected, setSelected] = useState<TipCategory>("ALL");

  const visibleTips =
    selected === "ALL"
      ? PRACTICAL_TIPS
      : PRACTICAL_TIPS.filter((t) => t.category === selected);

  return (
    <div className="space-y-5">
      <header className="bg-zinc-900 text-white rounded-3xl p-6 shadow-lg shadow-zinc-900/10">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-rose-400">
          OFFLINE FIELD GUIDE
        </span>
        <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-tight">
          Practical Family Info
        </h1>
        <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed">
          Essential transit rules, kid-friendly dining notes, and quick comfort
          decisions cached on your phone.
        </p>
      </header>

      {/* Filter Chips */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter travel tips"
      >
        {FILTERS.map((f) => {
          const active = selected === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(f.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl font-mono text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Tips List */}
      <ul className="space-y-3.5">
        {visibleTips.map((tip, index) => (
          <li
            key={index}
            className="bg-white rounded-3xl border border-zinc-200/90 p-5 shadow-[0_2px_10px_rgba(24,24,27,0.03)] flex gap-4"
          >
            <div
              className="w-12 h-12 rounded-2xl bg-[#F6F5F0] border border-zinc-200/80 flex items-center justify-center text-2xl shrink-0"
              aria-hidden="true"
            >
              {tip.emoji}
            </div>
            <div className="space-y-1.5">
              <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                {tip.tag}
              </span>
              <h2 className="font-serif text-base sm:text-[17px] font-bold tracking-tight text-zinc-900 leading-snug">
                {tip.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {tip.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
