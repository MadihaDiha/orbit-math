"use client";

import { useEffect, useState } from "react";
import { BookHeart, Brain, CheckCircle2, ClipboardCheck, Lightbulb, PenLine, Save } from "lucide-react";
import { BimoSays } from "@/components/bimo/BimoSays";
import { Illustration } from "@/components/circle/Illustration";
import { logRmt } from "@/lib/rpc";
import { isClose, parseNumberInput } from "@/lib/math";
import {
  JOURNAL_QUESTIONS,
  MIN_JOURNAL_CHARS,
  OUTPUT_CHECKS,
  PHASE_INFO,
  cleanText,
  diagnoseNumeric,
  journalComplete,
  type Diagnosis,
  type RmtPhase,
} from "@/lib/rmt";
import type { FadedExample as FadedExampleData } from "@/content/missions";
import { journalKey, readLocal, useMissionState, writeLocal } from "./MissionState";

/** Label fase kesalahan (Input / Elaborasi / Output) — RMT.md §4. */
export function PhaseChip({ phase }: { phase: RmtPhase }) {
  const info = PHASE_INFO[phase];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide ${info.chip}`} title={info.desc}>
      {info.title}
    </span>
  );
}

export function DiagnosisNote({ diagnosis }: { diagnosis: Diagnosis }) {
  return (
    <div className="rounded-2xl border border-rose-300/30 bg-rose-500/10 p-3 text-sm">
      <p className="mb-1 flex flex-wrap items-center gap-2 font-bold text-rose-100">
        Belum tepat <PhaseChip phase={diagnosis.phase} />
      </p>
      <p className="text-soft/90">{diagnosis.reason}</p>
    </div>
  );
}

// ------------------------------------------------------------ Fase A: Pikirkan dulu
export function ThinkFirst({ slug, question }: { slug: string; question: string }) {
  const key = `orbit-math-rmt-think-v1:${slug}`;
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const v = readLocal<{ text?: string }>(key, {});
    if (v.text) {
      setText(v.text);
      setSaved(true);
    }
  }, [key]);

  const save = () => {
    const clean = cleanText(text);
    if (!clean) return;
    writeLocal(key, { text: clean });
    logRmt("think", slug, { text: clean });
    setSaved(true);
  };

  return (
    <div className="panel space-y-4 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-hud text-lg font-black text-gold"><Brain size={22} /> Pikirkan dulu</h3>
      <BimoSays mood="thinking" size={72} float={false}>{question}</BimoSays>
      <label className="block">
        <span className="label">Dugaanku (tidak dinilai — tulis singkat saja)</span>
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
          rows={2}
          maxLength={300}
          className="input mt-1 resize-none"
          placeholder="Menurutku…"
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} disabled={!text.trim()} className="btn-cyan btn-press">
          <Save size={16} /> Simpan dugaanku
        </button>
        {saved && <span className="text-sm font-bold text-emerald-300">✓ Tersimpan. Kita cek dugaanmu di Fase C, ya!</span>}
      </div>
    </div>
  );
}

// ------------------------------------------------------------ Fase D: contoh setengah jadi
export function FadedExample({ slug, data }: { slug: string; data: FadedExampleData }) {
  const blanks = data.steps.map((s, i) => (s.blank ? i : -1)).filter((i) => i >= 0);
  const [values, setValues] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Record<number, Diagnosis | "ok">>({});
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const allRight = blanks.length > 0 && blanks.every((i) => result[i] === "ok");
  const allChecked = OUTPUT_CHECKS.every((c) => checks[c.key]);

  const verify = () => {
    const next: Record<number, Diagnosis | "ok"> = {};
    for (const i of blanks) {
      const blank = data.steps[i].blank!;
      const given = parseNumberInput(values[i] ?? "");
      if (given !== null && isClose(given, blank.answer, blank.tolerance ?? 0.05)) next[i] = "ok";
      else {
        const d = given === null ? { phase: "Output" as const, reason: "Isi kotak dengan angka hasil hitunganmu." } : diagnoseNumeric(given, blank.answer);
        next[i] = d;
        logRmt("error", `${slug}#faded`, { step: i + 1, given: values[i] ?? "", phase: d.phase });
      }
    }
    setResult(next);
  };

  return (
    <div className="panel space-y-4 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-hud text-lg font-black text-ice"><PenLine size={22} /> Contoh setengah jadi — lengkapi langkahnya</h3>
      <p className="font-bold">{data.question}</p>
      {data.illustration && <div className="max-w-[200px]"><Illustration name={data.illustration} /></div>}
      <div className="space-y-1 text-sm">
        <p><span className="font-bold text-ice">Diketahui: </span>{data.known.join("; ")}</p>
        <p><span className="font-bold text-ice">Ditanya: </span>{data.asked}</p>
        <p><span className="font-bold text-violet-200">Rencana: </span>{data.plan}</p>
      </div>
      <ol className="space-y-2 text-sm">
        {data.steps.map((s, i) => {
          const [before, after = ""] = s.text.split("___");
          const r = result[i];
          return (
            <li key={i} className="rounded-xl bg-white/5 px-3 py-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-neon text-xs font-black">{i + 1}</span>
                <span className="font-hud">{before}</span>
                {s.blank && (
                  <input
                    inputMode="decimal"
                    aria-label={`Isian langkah ${i + 1}`}
                    value={values[i] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [i]: e.target.value }))}
                    className={`w-24 rounded-xl border bg-navy/70 px-2 py-1.5 text-center font-hud font-bold focus:outline-none focus:ring-2 focus:ring-ice/40 ${
                      r === "ok" ? "border-emerald-400" : r ? "border-rose-400" : "border-ice/30"
                    }`}
                    placeholder="?"
                  />
                )}
                {s.blank && after ? <span className="font-hud">{after}</span> : null}
                {r === "ok" && <CheckCircle2 size={18} className="text-emerald-300" />}
              </div>
              {r && r !== "ok" && <div className="mt-2"><DiagnosisNote diagnosis={r} /></div>}
            </li>
          );
        })}
      </ol>
      {!allRight && (
        <button type="button" onClick={verify} className="btn-primary btn-press" disabled={blanks.some((i) => !(values[i] ?? "").trim())}>
          Periksa isianku
        </button>
      )}

      {allRight && (
        <div className="space-y-3 rounded-2xl border border-emerald-300/30 bg-emerald-500/10 p-4">
          <p className="flex items-center gap-2 font-bold text-emerald-200"><ClipboardCheck size={18} /> Sekarang validasi jawabanmu (Fase Output):</p>
          <ul className="space-y-2">
            {OUTPUT_CHECKS.map((c, i) => (
              <li key={c.key}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/5 px-3 py-2 text-sm">
                  <input type="checkbox" className="mt-0.5 h-5 w-5 accent-emerald-400" checked={!!checks[c.key]} onChange={(e) => setChecks((v) => ({ ...v, [c.key]: e.target.checked }))} />
                  <span>
                    <span className="font-bold">{c.label}</span>
                    {data.check[i] && <span className="block text-soft/75">{data.check[i]}</span>}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {allChecked && <p className="rounded-xl bg-gold/10 px-3 py-2 font-bold text-gold">Tafsiran: {data.interpret}</p>}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------ Fase E: Jurnal RMT
export function ReflectionJournal({ slug }: { slug: string }) {
  const { setJournalDone, journalDone } = useMissionState();
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const v = readLocal<{ answers?: string[] }>(journalKey(slug), {});
    if (Array.isArray(v.answers)) setAnswers([0, 1, 2].map((i) => String(v.answers?.[i] ?? "")));
  }, [slug]);

  const update = (i: number, text: string) => {
    setAnswers((a) => a.map((x, j) => (j === i ? text : x)));
    setDirty(true);
    const cur = readLocal<{ answers?: string[]; saved?: boolean }>(journalKey(slug), {});
    writeLocal(journalKey(slug), { ...cur, answers: answers.map((x, j) => (j === i ? text : x)) });
  };

  const complete = journalComplete(answers);
  const save = () => {
    const clean = answers.map(cleanText);
    writeLocal(journalKey(slug), { answers: clean, saved: true });
    logRmt("reflection", slug, { answers: clean });
    setJournalDone(true);
    setDirty(false);
  };

  return (
    <div className="panel space-y-4 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-hud text-lg font-black text-gold"><BookHeart size={22} /> Jurnal RMT (wajib, singkat)</h3>
      <p className="text-sm text-soft/70">Jawab 3 pertanyaan ini dengan 1–2 kalimat. Jurnal membantu kamu menyadari cara berpikirmu sendiri.</p>
      {JOURNAL_QUESTIONS.map((q, i) => {
        const len = answers[i].trim().length;
        return (
          <label key={q} className="block">
            <span className="label">{i + 1}. {q}</span>
            <textarea value={answers[i]} onChange={(e) => update(i, e.target.value)} rows={2} maxLength={400} className="input mt-1 resize-none" />
            {len > 0 && len < MIN_JOURNAL_CHARS && <span className="text-xs text-soft/60">Tambahkan sedikit lagi (minimal {MIN_JOURNAL_CHARS} karakter).</span>}
          </label>
        );
      })}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} disabled={!complete || (journalDone && !dirty)} className="btn-gold btn-press">
          <Save size={16} /> {journalDone && !dirty ? "Jurnal tersimpan ✓" : "Simpan jurnal"}
        </button>
        {!complete && <span className="text-sm text-soft/60">Lengkapi ketiga jawaban untuk membuka tombol Selesaikan Misi.</span>}
      </div>
    </div>
  );
}

// ------------------------------------------------------------ Fase E: transendensi
export function TransferPrompt({ slug, question }: { slug: string; question: string }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="panel-hud space-y-3 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-hud text-lg font-black text-ice"><Lightbulb size={22} /> Bandingkan strategimu</h3>
      <p className="text-soft/90">{question}</p>
      <textarea value={text} onChange={(e) => { setText(e.target.value); setSent(false); }} rows={2} maxLength={300} className="input resize-none" placeholder="Strategiku…" />
      <button
        type="button"
        className="btn-ghost btn-press"
        disabled={!text.trim() || sent}
        onClick={() => {
          logRmt("strategy", `${slug}#transfer`, { text: cleanText(text) });
          setSent(true);
        }}
      >
        {sent ? "Tersimpan ✓" : "Simpan jawabanku"}
      </button>
    </div>
  );
}
