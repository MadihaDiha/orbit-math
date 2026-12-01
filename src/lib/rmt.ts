/**
 * Rigorous Mathematical Thinking (RMT) — logika bersama ORBIT MATH.
 * Acuan desain: RMT.md (fase A–E, label Input/Elaborasi/Output, jurnal RMT).
 * File ini murni (tanpa React / browser) agar mudah diuji.
 */

export type RmtPhase = "Input" | "Elaborasi" | "Output";
export type RmtKind = "reflection" | "plan" | "error" | "strategy" | "think";
export const RMT_KINDS: RmtKind[] = ["reflection", "plan", "error", "strategy", "think"];

export interface Diagnosis {
  phase: RmtPhase;
  reason: string;
}

export const PHASE_INFO: Record<RmtPhase, { title: string; desc: string; chip: string }> = {
  Input: {
    title: "Fase Input",
    desc: "mengumpulkan & membaca informasi",
    chip: "border-sky-300/50 bg-sky-400/15 text-sky-200",
  },
  Elaborasi: {
    title: "Fase Elaborasi",
    desc: "memilih strategi & rumus",
    chip: "border-violet-300/50 bg-violet-400/15 text-violet-200",
  },
  Output: {
    title: "Fase Output",
    desc: "menghitung, satuan & pengecekan",
    chip: "border-amber-300/50 bg-amber-400/15 text-amber-200",
  },
};

// ------------------------------------------------------------ fase A–E misi
export type PhaseKey = "A" | "B" | "C" | "D" | "E";
export const MISSION_PHASES: { key: PhaseKey; title: string; short: string }[] = [
  { key: "A", title: "Makna & Pemantik", short: "Makna" },
  { key: "B", title: "Input: Konsep & Alat", short: "Input" },
  { key: "C", title: "Elaborasi: Rencana Dulu", short: "Rencana" },
  { key: "D", title: "Output: Hitung & Validasi", short: "Output" },
  { key: "E", title: "Refleksi & Transendensi", short: "Refleksi" },
];

// ------------------------------------------------------------ jurnal RMT
export const JOURNAL_QUESTIONS = [
  "Apa yang kupahami hari ini? (jelaskan dengan kata-katamu sendiri)",
  "Strategi apa yang kupakai dan mengapa?",
  "Bagaimana aku memastikan jawabanku benar, dan apa yang masih membingungkan?",
] as const;
export const MIN_JOURNAL_CHARS = 10;

export function journalComplete(answers: string[]): boolean {
  return JOURNAL_QUESTIONS.every((_, i) => (answers[i] ?? "").trim().length >= MIN_JOURNAL_CHARS);
}

/** Empat pengecekan Output yang dipakai di semua contoh (RMT.md §3). */
export const OUTPUT_CHECKS = [
  { key: "rumus", label: "Rumus sesuai data (r → K = 2 × π × r, d → K = π × d)" },
  { key: "hitung", label: "Hitungan sudah dicek ulang / dicek balik" },
  { key: "satuan", label: "Satuan sesuai yang ditanya" },
  { key: "wajar", label: "Jawaban wajar (K ≈ 3 × d)" },
] as const;

// ------------------------------------------------------------ diagnosis
const near = (a: number, b: number, rel: number) => Math.abs(a - b) <= Math.abs(b) * rel;

/** Diagnosis jawaban angka berdasarkan perbandingan jawaban siswa (g) dan kunci (k). */
export function diagnoseNumeric(given: number, key: number, alts: number[] = []): Diagnosis {
  if (!Number.isFinite(given)) return { phase: "Output", reason: "Jawaban belum berupa angka yang bisa diperiksa. Tulis hasil hitunganmu dengan angka." };
  const keys = [key, ...alts].filter((k) => Number.isFinite(k) && k !== 0);
  if (keys.length === 0) return { phase: "Elaborasi", reason: "Periksa lagi strategi dan rumus yang kamu pakai." };

  if (keys.some((k) => near(given, k, 0.05))) {
    return { phase: "Output", reason: "Hasilmu sudah dekat! Cek pembulatan atau nilai π yang dipakai (3,14 atau 22/7)." };
  }
  for (const k of keys) {
    const r = given / k;
    if (near(r, 2, 0.02) || near(r, 0.5, 0.02)) {
      return { phase: "Input", reason: "Hasilmu 2 kali atau ½ kali kunci — sepertinya jari-jari dan diameter tertukar. Baca lagi data yang diketahui: r atau d?" };
    }
  }
  for (const k of keys) {
    const r = Math.abs(given / k);
    if ([10, 100, 1000, 0.1, 0.01, 0.001].some((f) => near(r, f, 0.02))) {
      return { phase: "Output", reason: "Angkanya benar tetapi satuannya bergeser (×10/×100). Cek konversi satuan, misalnya 100 cm = 1 m." };
    }
  }
  return { phase: "Elaborasi", reason: "Strategi atau rumusnya belum tepat — misalnya memakai rumus luas, lupa dikali 2, atau langkah terlewat. Susun ulang rencanamu." };
}

/** Topik yang menguji pengenalan konsep/unsur → kesalahan di fase Input. */
const INPUT_TOPICS = /pengertian|karakteristik|benda berbentuk|titik pusat|jari-jari dan diameter|konsep keliling|^nilai pi$|unsur|istilah/i;

export function topicPhase(topic: string): RmtPhase {
  return INPUT_TOPICS.test(topic.trim()) ? "Input" : "Elaborasi";
}

interface DiagnosableQuestion {
  type: string;
  topic: string;
}
type Given = { index: number } | { value: number } | { pairs: number[] } | null;
type Correct = { index: number } | { value: number; tolerance?: number; alt?: number[] } | { pairs: number[] };

/** Label fase untuk jawaban SALAH (RMT.md §4). */
export function diagnosePhase(q: DiagnosableQuestion, given: Given, correct: Correct): Diagnosis {
  if (given === null) return { phase: "Input", reason: "Soal belum dijawab. Baca lagi apa yang diketahui dan ditanya." };
  if ("value" in given && "value" in correct) return diagnoseNumeric(given.value, correct.value, correct.alt ?? []);
  if ("pairs" in given) return { phase: "Input", reason: "Ada pasangan istilah yang tertukar. Baca lagi arti setiap istilah/unsur." };
  const phase = topicPhase(q.topic);
  return phase === "Input"
    ? { phase, reason: "Konsep atau unsur lingkaran belum terbaca dengan tepat. Ingat lagi definisi dan cirinya." }
    : { phase, reason: "Strategi atau rumus yang dipilih belum tepat. Tentukan dulu: yang diketahui r, d, atau K?" };
}

// ------------------------------------------------------------ strategi (anti coba-coba)
export function strategyOptions(q: DiagnosableQuestion): string[] {
  const t = q.topic.toLowerCase();
  if (/jari-jari dan diameter/.test(t)) return ["d = 2 × r", "r = d ÷ 2", "Kucek: apakah garisnya melewati pusat?"];
  if (/nilai pi|memilih nilai pi/.test(t)) return ["π = K ÷ d", "Kelipatan 7 → pakai 22/7", "Bukan kelipatan 7 → pakai 3,14"];
  if (/mencari (jari-jari|diameter)/.test(t)) return ["d = K ÷ π", "r = K ÷ (2 × π)", "Cek balik dengan K = π × d"];
  if (/menghitung keliling|rumus keliling|hubungan dua rumus|hubungan keliling/.test(t))
    return ["Diketahui r → K = 2 × π × r", "Diketahui d → K = π × d", "K ≈ 3 × d (perkiraan dulu)"];
  if (INPUT_TOPICS.test(t)) return ["Kuingat definisi/ciri lingkaran", "Kucek unsur pada gambar (pusat, r, d)", "Kubandingkan contoh dan bukan contoh"];
  return ["Cari K dulu, lalu × banyak putaran", "Keliling = panjang pagar/pita/lintasan", "Hitung K, lalu ubah satuan/biaya"];
}

// ------------------------------------------------------------ strategi di game (dinilai dari teks soal)
/** Ciri garis untuk game Radius or Diameter — dipilih SEBELUM menamai garis. */
export const SEGMENT_FEATURES: { label: string; kind: "radius" | "diameter" | "chord" }[] = [
  { label: "Dari titik pusat ke tepi", kind: "radius" },
  { label: "Melewati pusat, dari tepi ke tepi", kind: "diameter" },
  { label: "Dari tepi ke tepi, TIDAK melewati pusat", kind: "chord" },
];

export const CALC_STRATEGIES = ["K = 2 × π × r", "K = π × d", "r = d ÷ 2", "d = K ÷ π", "Jarak = n × K"] as const;

/** Strategi yang tepat untuk soal hitung di game (Orbit Calculation, Space Rescue). */
export function calcStrategyFor(prompt: string): number {
  const p = prompt.toLowerCase();
  if (/berputar/.test(p)) return 4;
  if (/berapa (km |cm |m )?diameternya/.test(p)) return 3;
  if (/berapa (km |cm |m )?jari-jarinya/.test(p)) return 2;
  if (/berjari-jari/.test(p)) return 0;
  return 1;
}

export const PI_REASONS = [
  "π = K ÷ d (perbandingan keliling dan diameter)",
  "Kelipatan 7 → 22/7, lainnya → 3,14",
  "π konstanta: sama untuk semua lingkaran",
  "π desimalnya tak berujung → 3,14 & 22/7 hanya pendekatan",
] as const;

export const HUNT_FEATURES = [
  "Jarak tepi ke pusat sama ke semua arah",
  "Tidak bersudut & tidak bersisi lurus",
  "Kubandingkan dengan oval/persegi",
] as const;

// ------------------------------------------------------------ data aman untuk disimpan
const MAX_TEXT = 600;

/** Membatasi isi teks agar data RMT tetap kecil (≤ 4 KB di server). */
export function cleanText(s: unknown): string {
  return String(s ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
}

export function rmtPayloadOk(payload: unknown): boolean {
  try {
    return JSON.stringify(payload ?? {}).length <= 4000;
  } catch {
    return false;
  }
}
