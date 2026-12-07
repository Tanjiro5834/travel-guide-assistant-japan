import type { FamilyNote } from "../data/types";

interface FamilyNotesProps {
  notes: FamilyNote[];
}

export default function FamilyNotes({ notes }: FamilyNotesProps) {
  if (notes.length === 0) return null;

  return (
    <ul className="space-y-1.5" aria-label="Family notes">
      {notes.map((note, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2 text-xs font-medium text-zinc-700"
        >
          <span
            className="mt-0.5 w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            ✓
          </span>
          <span className="leading-snug">{note}</span>
        </li>
      ))}
    </ul>
  );
}
