"use client";

import { useState } from "react";
import { ClipboardCheck, ListChecks, Lock, MapPin, Route } from "lucide-react";
import { Illustration } from "@/components/circle/Illustration";
import type { MissionExample } from "@/content/missions";
import { logRmt } from "@/lib/rpc";
import type { Diagnosis } from "@/lib/rmt";
import { DiagnosisNote } from "./RmtBlocks";

const chip = (active: boolean, state?: "ok" | "bad") =>
  `rounded-full border px-3 py-2 text-left text-sm font-semibold transition btn-press ${
    state === "ok"
      ? "border-emerald-400 bg-emerald-500/15 text-emerald-100"
      : state === "bad"
        ? "border-rose-400 bg-rose-500/15 text-rose-100"
        : active
          ? "border-ice bg-royal/50 text-soft ring-2 ring-ice/40"
          : "border-ice/20 bg-navy/50 text-soft/85 hover:border-ice/50"
  }`;

function ChipGroup({ label, options, isActive, onPick, reveal }: { label: string; options: string[]; isActive: (i: number) => boolean; onPick: (i: number) => void; reveal?: (i: number) => "ok" | "bad" | undefined }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-ice">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button key={i} type="button" onClick={() => onPick(i)} aria-pressed={isActive(i)} className={chip(isActive(i), reveal?.(i))}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Penyelesaian lengkap berformat RMT: Diketahui → Ditanya → Rencana → Langkah → Cek → Tafsiran. */
export function ExampleSolution({ ex, planText }: { ex: MissionExample; planText?: string }) {
  return (
    <div className="space-y-3 text-sm">
      <p><span className="font-bold text-ice">Diketahui: </span>{ex.known.join("; ")}</p>
      <p><span className="font-bold text-ice">Ditanya: </span>{ex.asked}</p>
      {(planText || ex.reason) && (
        <p className="rounded-xl border border-violet-300/30 bg-violet-500/10 px-3 py-2">
          <span className="font-bold text-violet-200">Rencana: </span>
          {planText}
          {planText && ex.reason ? " — " : ""}
          {ex.reason}
        </p>
      )}
      <ol className="space-y-2">
        {ex.steps.map((s, j) => (
          <li key={j} className="flex gap-3 rounded-xl bg-white/5 px-3 py-2">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-neon text-xs font-black">{j + 1}</span>
            <span className="font-hud">{s}</span>
          </li>
        ))}
      </ol>
      {ex.check && ex.check.length > 0 && (
        <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 px-3 py-2">
          <p className="mb-1 flex items-center gap-1.5 font-bold text-emerald-200"><ClipboardCheck size={16} /> Cek (Fase Output)</p>
          <ul className="space-y-1">
            {ex.check.map((c, j) => (
              <li key={j} className="flex gap-2"><span className="text-emerald-300">✓</span> {c}</li>
            ))}
          </ul>
        </div>
      )}
      <p className="rounded-xl bg-gold/10 px-3 py-2 font-bold text-gold">Jawaban: {ex.answer}</p>
      {ex.interpret && <p className="rounded-xl bg-white/5 px-3 py-2"><span className="font-bold text-ice">Artinya: </span>{ex.interpret}</p>}
    </div>
  );
}

/**
 * RMT Fase C (Elaborasi): siswa menyusun rencana — diketahui, ditanya, rumus/konsep, alasan —
 * sebelum langkah hitung ditampilkan. Rencana keliru diberi label Input/Elaborasi.
 */
export function PlanFirstExample({ ex, index, slug }: { ex: MissionExample; index: number; slug: string }) {
  const plan = ex.plan;
  const [known, setKnown] = useState<number[]>([]);
  const [asked, setAsked] = useState<number | null>(null);
  const [tool, setTool] = useState<number | null>(null);
  const [reason, setReason] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<Diagnosis | null>(null);
  const [open, setOpen] = useState(!plan);
  const [shown, setShown] = useState(false);

  const header = (
    <>
      <p className="eyebrow">Contoh {index + 1}</p>
      <p className="mt-1 font-bold">{ex.question}</p>
      {ex.illustration && <div className="mt-3 max-w-[200px]"><Illustration name={ex.illustration} /></div>}
    </>
  );

  if (!plan) {
    return (
      <div className="panel space-y-4 p-5">
        {header}
        <ExampleSolution ex={ex} />
      </div>
    );
  }

  const ready = known.length > 0 && asked !== null && tool !== null && reason !== null;
  const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

  const check = () => {
    const tries = attempts + 1;
    setAttempts(tries);
    let d: Diagnosis | null = null;
    if (!sameSet(known, plan.known.correct)) d = { phase: "Input", reason: "Cek lagi data yang DIKETAHUI: pilih semua data yang ada di soal (dengan satuannya) dan jangan pilih yang tidak ada." };
    else if (asked !== plan.asked.correct) d = { phase: "Input", reason: "Baca lagi kalimat pertanyaannya: apa yang sebenarnya DITANYA?" };
    else if (tool !== plan.tool.correct) d = { phase: "Elaborasi", reason: "Rumus/konsepnya belum cocok dengan data. Data yang diketahui r, d, atau K?" };
    else if (reason !== plan.reason.correct) d = { phase: "Elaborasi", reason: "Rumusnya sudah tepat, tetapi alasannya belum. Kenapa rumus/nilai π itu yang paling cocok?" };

    logRmt("plan", `${slug}#contoh-${index + 1}`, { ok: !d, attempt: tries, phase: d?.phase ?? null });
    if (!d) {
      setFeedback(null);
      setOpen(true);
    } else if (tries >= 2) {
      setFeedback(d);
      setShown(true);
      setKnown(plan.known.correct);
      setAsked(plan.asked.correct);
      setTool(plan.tool.correct);
      setReason(plan.reason.correct);
      setOpen(true);
    } else {
      setFeedback(d);
    }
  };

  const reveal = open ? (correct: (i: number) => boolean) => (i: number) => (correct(i) ? "ok" : undefined) : undefined;

  return (
    <div className="panel space-y-4 p-5">
      {header}

      <div className="space-y-4 rounded-2xl border border-violet-300/25 bg-violet-500/5 p-4">
        <p className="flex items-center gap-2 font-hud font-black text-violet-200"><Route size={18} /> Susun rencana dulu</p>
        <ChipGroup
          label="1. Apa yang DIKETAHUI? (boleh lebih dari satu)"
          options={plan.known.options}
          isActive={(i) => known.includes(i)}
          onPick={(i) => !open && setKnown((k) => (k.includes(i) ? k.filter((x) => x !== i) : [...k, i]))}
          reveal={reveal?.((i) => plan.known.correct.includes(i))}
        />
        <ChipGroup label="2. Apa yang DITANYA?" options={plan.asked.options} isActive={(i) => asked === i} onPick={(i) => !open && setAsked(i)} reveal={reveal?.((i) => i === plan.asked.correct)} />
        <ChipGroup label="3. Rumus/konsep yang dipakai" options={plan.tool.options} isActive={(i) => tool === i} onPick={(i) => !open && setTool(i)} reveal={reveal?.((i) => i === plan.tool.correct)} />
        <ChipGroup label="4. Alasannya" options={plan.reason.options} isActive={(i) => reason === i} onPick={(i) => !open && setReason(i)} reveal={reveal?.((i) => i === plan.reason.correct)} />

        {feedback && <DiagnosisNote diagnosis={feedback} />}
        {shown && <p className="text-sm font-bold text-ice"><MapPin className="mr-1 inline" size={14} />Ini rencana yang tepat (ditandai hijau). Pelajari alasannya, lalu cermati langkahnya.</p>}

        {!open && (
          <button type="button" onClick={check} disabled={!ready} className="btn-primary btn-press">
            <ListChecks size={18} /> Cek rencanaku
          </button>
        )}
        {open && !shown && <p className="text-sm font-bold text-emerald-300">✓ Rencanamu tepat! Langkah penyelesaian sudah terbuka.</p>}
      </div>

      {open ? (
        <ExampleSolution ex={ex} planText={plan.tool.options[plan.tool.correct]} />
      ) : (
        <p className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-3 text-sm text-soft/60"><Lock size={16} /> Langkah hitung terbuka setelah rencanamu tersusun.</p>
      )}
    </div>
  );
}
