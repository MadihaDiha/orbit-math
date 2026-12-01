"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** Penyimpanan lokal kecil (per perangkat) — selalu aman bila localStorage diblokir. */
export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* abaikan */
  }
}

export const journalKey = (slug: string) => `orbit-math-rmt-journal-v1:${slug}`;

interface MissionStateValue {
  slug: string;
  best: number;
  setBest: (score: number) => void;
  completed: boolean;
  journalDone: boolean;
  setJournalDone: (done: boolean) => void;
}

const Ctx = createContext<MissionStateValue | null>(null);

/** Status bersama antar-fase: nilai mini quiz (Fase D) dan jurnal RMT (Fase E). */
export function MissionStateProvider({ slug, bestScore, completed, children }: { slug: string; bestScore: number; completed: boolean; children: ReactNode }) {
  const [best, setBestRaw] = useState(bestScore);
  const [journalDone, setJournalDone] = useState(false);

  useEffect(() => {
    setJournalDone(readLocal<{ saved?: boolean }>(journalKey(slug), {}).saved === true);
  }, [slug]);

  const value = useMemo<MissionStateValue>(
    () => ({ slug, best, setBest: (s) => setBestRaw((b) => Math.max(b, s)), completed, journalDone, setJournalDone }),
    [slug, best, completed, journalDone],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMissionState(): MissionStateValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMissionState harus di dalam MissionStateProvider");
  return v;
}
