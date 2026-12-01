"use client";

import { Compass } from "lucide-react";
import { PhaseChip } from "@/components/missions/RmtBlocks";

/** Umpan balik strategi setelah jawaban diperiksa. */
export function StrategyVerdict({ ok, correctLabel }: { ok: boolean; correctLabel: string }) {
  return ok ? (
    <p className="mt-1 text-sm font-bold text-emerald-200">✓ Strategimu tepat.</p>
  ) : (
    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-soft/90">
      <PhaseChip phase="Elaborasi" /> Strategi yang tepat: <b>{correctLabel}</b>
    </p>
  );
}

export interface StrategyValue {
  choice: number | null;
  note: string;
}

export const EMPTY_STRATEGY: StrategyValue = { choice: null, note: "" };

/**
 * RMT — hindari coba-coba: siswa memilih strategi (dan boleh menulis alasan)
 * SEBELUM jawabannya diperiksa. Dipakai di Training Zone dan game.
 */
export function StrategyPick({
  options,
  value,
  onChange,
  disabled = false,
  title = "Strategiku sebelum menjawab",
  withNote = true,
}: {
  options: string[];
  value: StrategyValue;
  onChange: (v: StrategyValue) => void;
  disabled?: boolean;
  title?: string;
  withNote?: boolean;
}) {
  return (
    <fieldset className="rounded-2xl border border-violet-300/25 bg-violet-500/5 p-3 sm:p-4" disabled={disabled}>
      <legend className="flex items-center gap-1.5 px-1 text-sm font-bold text-violet-200">
        <Compass size={16} /> {title}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => {
          const active = value.choice === i;
          return (
            <button
              key={i}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ ...value, choice: i })}
              className={`btn-press rounded-full border px-3 py-2 text-left text-sm font-semibold transition disabled:opacity-60 ${
                active ? "border-ice bg-royal/50 text-soft ring-2 ring-ice/40" : "border-ice/20 bg-navy/50 text-soft/85 hover:border-ice/50"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {withNote && (
        <input
          value={value.note}
          onChange={(e) => onChange({ ...value, note: e.target.value.slice(0, 200) })}
          className="input mt-3 py-2 text-sm"
          placeholder="Alasanku (opsional)…"
          aria-label="Alasan strategi"
        />
      )}
    </fieldset>
  );
}
