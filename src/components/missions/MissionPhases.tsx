"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MISSION_PHASES, type PhaseKey } from "@/lib/rmt";
import { readLocal, writeLocal } from "./MissionState";

export interface PhaseContent {
  key: PhaseKey;
  content: ReactNode;
}

const phaseKey = (slug: string) => `orbit-math-phase-v1:${slug}`;

/**
 * Alur RMT Fase A–E: satu layar per fase dengan tombol Kembali/Lanjut (RMT.md §2).
 * Semua fase tetap ter-render (disembunyikan) agar isian siswa tidak hilang saat berpindah.
 */
export function MissionPhases({ slug, phases }: { slug: string; phases: PhaseContent[] }) {
  const [idx, setIdx] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readLocal<number>(phaseKey(slug), 0);
    if (Number.isInteger(saved) && saved > 0 && saved < phases.length) setIdx(saved);
  }, [slug, phases.length]);

  const go = (i: number) => {
    const next = Math.min(phases.length - 1, Math.max(0, i));
    setIdx(next);
    writeLocal(phaseKey(slug), next);
    const el = topRef.current;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: "smooth" });
  };

  const meta = (k: PhaseKey) => MISSION_PHASES.find((p) => p.key === k)!;
  const current = meta(phases[idx].key);
  const nextMeta = idx < phases.length - 1 ? meta(phases[idx + 1].key) : null;

  return (
    <div ref={topRef} className="scroll-mt-4">
      {/* Bar fase A–E */}
      <nav aria-label="Fase belajar" className="panel p-2 sm:p-3">
        <ol className="grid grid-cols-5 gap-1 sm:gap-2">
          {phases.map((p, i) => {
            const m = meta(p.key);
            const active = i === idx;
            const done = i < idx;
            return (
              <li key={p.key}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "step" : undefined}
                  className={`flex w-full flex-col items-center gap-1 rounded-2xl px-1 py-1.5 transition ${active ? "bg-royal/50 ring-2 ring-ice/50" : "hover:bg-white/5"}`}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full font-hud text-sm font-black ${
                      active ? "bg-gold text-navy shadow-[0_0_14px_rgba(255,215,106,0.7)]" : done ? "bg-ice/70 text-navy" : "bg-white/10 text-soft/60"
                    }`}
                  >
                    {p.key}
                  </span>
                  <span className={`text-[10px] font-bold leading-tight sm:text-xs ${active ? "text-ice" : "text-soft/60"}`}>{m.short}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <h2 className="mt-6 font-hud text-xl font-black sm:text-2xl">
        <span className="text-gold">Fase {current.key}</span> · {current.title}
      </h2>

      {phases.map((p, i) => (
        <section key={p.key} hidden={i !== idx} aria-label={`Fase ${p.key}`} className="mt-5 space-y-8">
          {p.content}
        </section>
      ))}

      {/* Navigasi bawah: besar & mudah diketuk di HP */}
      <div className="mt-10 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(idx - 1)} disabled={idx === 0} className="btn-ghost btn-press px-5 py-3 disabled:opacity-40">
          <ArrowLeft size={18} /> Kembali
        </button>
        {nextMeta ? (
          <button type="button" onClick={() => go(idx + 1)} className="btn-primary btn-press px-5 py-3">
            Lanjut: Fase {nextMeta.key} <ArrowRight size={18} />
          </button>
        ) : (
          <span className="text-right text-sm font-bold text-soft/60">Fase terakhir ✓</span>
        )}
      </div>
    </div>
  );
}
