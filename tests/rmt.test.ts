import { test } from "node:test";
import assert from "node:assert/strict";
import { MISSIONS } from "../src/content/missions";
import { orbitProblem, rescueChallenge } from "../src/lib/games";
import {
  CALC_STRATEGIES,
  calcStrategyFor,
  JOURNAL_QUESTIONS,
  MISSION_PHASES,
  OUTPUT_CHECKS,
  diagnoseNumeric,
  diagnosePhase,
  journalComplete,
  rmtPayloadOk,
  strategyOptions,
  topicPhase,
} from "../src/lib/rmt";

test("RMT: fase A–E lengkap dan berurutan", () => {
  assert.deepEqual(MISSION_PHASES.map((p) => p.key), ["A", "B", "C", "D", "E"]);
  assert.equal(JOURNAL_QUESTIONS.length, 3);
  assert.equal(OUTPUT_CHECKS.length, 4);
});

test("RMT: setiap misi punya makna, pemantik, contoh setengah jadi, dan transendensi", () => {
  for (const m of MISSIONS) {
    assert.ok(m.meaning && m.meaning.length > 40, `${m.slug}: meaning`);
    assert.ok(m.pemantik && m.pemantik.includes("?"), `${m.slug}: pemantik berupa pertanyaan`);
    assert.ok(m.transfer && m.transfer.includes("?"), `${m.slug}: transfer berupa pertanyaan`);
    assert.ok(m.faded, `${m.slug}: faded`);
    const blanks = m.faded!.steps.filter((s) => s.blank);
    assert.ok(blanks.length >= 1, `${m.slug}: faded punya langkah kosong`);
    for (const s of blanks) {
      assert.ok(s.text.includes("___"), `${m.slug}: penanda ___`);
      assert.ok(Number.isFinite(s.blank!.answer), `${m.slug}: jawaban angka`);
    }
    assert.equal(m.faded!.check.length, 4, `${m.slug}: 4 cek Output`);
    assert.ok(m.faded!.interpret.length > 10 && m.faded!.plan.length > 10);
  }
});

test("RMT: SEMUA contoh memakai format Input → Elaborasi → Output", () => {
  let n = 0;
  for (const m of MISSIONS) {
    m.examples.forEach((ex, i) => {
      const id = `${m.slug} contoh ${i + 1}`;
      n++;
      assert.ok(ex.known.length > 0 && ex.asked.length > 0, `${id}: diketahui/ditanya`);
      assert.ok(ex.reason, `${id}: alasan`);
      assert.equal(ex.check?.length, 4, `${id}: 4 cek`);
      assert.ok(ex.interpret, `${id}: tafsiran`);
      // Ditanya berupa ukuran → wajib satuan.
      const measured = ex.known.some((k) => /\d\s?(cm|m)\b/.test(k));
      const unitless = /tanpa satuan|nilai π|benda|berapa kali|perbandingan/i.test(ex.asked);
      if (measured && !unitless) assert.match(ex.asked, /\((cm|m)\)/, `${id}: satuan di Ditanya`);
      // Rencana: indeks jawaban valid.
      const p = ex.plan!;
      assert.ok(p, `${id}: plan`);
      assert.ok(p.known.correct.length > 0 && p.known.correct.every((c) => c >= 0 && c < p.known.options.length), `${id}: known`);
      assert.ok(p.known.options.length > p.known.correct.length, `${id}: ada pengecoh`);
      for (const g of [p.asked, p.tool, p.reason]) assert.ok(g.correct >= 0 && g.correct < g.options.length, `${id}: indeks`);
    });
  }
  assert.equal(n, 18);
});

test("RMT: angka contoh setengah jadi konsisten dengan rumus keliling", () => {
  const f = Object.fromEntries(MISSIONS.map((m) => [m.slug, m.faded!.steps.filter((s) => s.blank).map((s) => s.blank!.answer)]));
  const close = (a: number[], b: number[]) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
  assert.ok(close(f["formula-core"], [21, 2 * (22 / 7) * 21]));
  assert.ok(close(f["real-world-galaxy"], [(22 / 7) * 70, 2.2, 50 * 2.2]));
  assert.ok(close(f["circle-motion"], [40, 40 * 1.5]));
  assert.ok(close(f["radius-base"], [64, 64 / 2]));
  assert.ok(Math.abs(f["final-cosmic-mission"][0] - (22 / 7) * 56) < 1e-9);
  assert.ok(Math.abs(f["pi-observatory"][1] - 220 / 70) < 0.006);
});

test("diagnosis angka: label Input / Elaborasi / Output", () => {
  assert.equal(diagnoseNumeric(88, 44).phase, "Input"); // r–d tertukar (2×)
  assert.equal(diagnoseNumeric(22, 44).phase, "Input"); // ½×
  assert.equal(diagnoseNumeric(43.96, 44).phase, "Output"); // pembulatan / pilihan π
  assert.equal(diagnoseNumeric(39600, 396).phase, "Output"); // satuan cm vs m
  assert.equal(diagnoseNumeric(154, 44).phase, "Elaborasi"); // rumus luas π × 7 × 7
  assert.equal(diagnoseNumeric(Number.NaN, 44).phase, "Output");
  assert.equal(diagnoseNumeric(62.8, 44, [62.8]).phase, "Output"); // nilai alternatif
});

test("diagnosis soal pilihan berdasarkan topik", () => {
  assert.equal(topicPhase("Pengertian lingkaran"), "Input");
  assert.equal(topicPhase("Jari-jari dan diameter"), "Input");
  assert.equal(topicPhase("Menghitung keliling"), "Elaborasi");
  assert.equal(topicPhase("Jarak tempuh roda"), "Elaborasi");
  assert.equal(diagnosePhase({ type: "mcq", topic: "Titik pusat" }, { index: 1 }, { index: 0 }).phase, "Input");
  assert.equal(diagnosePhase({ type: "mcq", topic: "Rumus keliling" }, { index: 1 }, { index: 0 }).phase, "Elaborasi");
  assert.equal(diagnosePhase({ type: "numeric", topic: "Menghitung keliling" }, { value: 88 }, { value: 44 }).phase, "Input");
  assert.equal(diagnosePhase({ type: "match", topic: "Unsur" }, { pairs: [1, 0] }, { pairs: [0, 1] }).phase, "Input");
  assert.equal(diagnosePhase({ type: "numeric", topic: "x" }, null, { value: 1 }).phase, "Input");
});

test("strategi anti coba-coba tersedia untuk setiap topik", () => {
  for (const topic of ["Menghitung keliling", "Nilai pi", "Mencari jari-jari", "Pengertian lingkaran", "Pagar taman", "Jari-jari dan diameter"]) {
    const s = strategyOptions({ type: "numeric", topic });
    assert.ok(s.length >= 3, topic);
  }
});

test("strategi game cocok dengan soal yang dihasilkan generator", () => {
  const seq = (vals: number[]) => {
    let i = 0;
    return () => vals[i++ % vals.length];
  };
  // Space Rescue: tipe 0 (r→K), 1 (d→r), 2 (putaran), 3 (d→K)
  const expectRescue = [0, 2, 4, 1];
  for (let type = 0; type < 4; type++) {
    const ch = rescueChallenge(seq([type / 4 + 0.01, 0.3, 0.5, 0.7, 0.2, 0.9]));
    assert.equal(CALC_STRATEGIES[calcStrategyFor(ch.prompt)], CALC_STRATEGIES[expectRescue[type]], ch.prompt);
  }
  // Orbit Calculation: tahap 1 (d→K), 2 (r→K), 3 (K→d)
  const expectOrbit = { 1: 1, 2: 0, 3: 3 } as const;
  for (const stage of [1, 2, 3] as const) {
    for (const r of [0.1, 0.9]) {
      const p = orbitProblem(stage, seq([r, 0.4]));
      assert.equal(calcStrategyFor(p.prompt), expectOrbit[stage], p.prompt);
    }
  }
});

test("jurnal wajib: 3 jawaban minimal 10 karakter; payload dibatasi", () => {
  assert.equal(journalComplete(["", "", ""]), false);
  assert.equal(journalComplete(["Keliling = π × d", "Pakai rumus r", "pendek"]), false);
  assert.equal(journalComplete(["Keliling = π × d", "Pakai rumus 2πr", "Cek balik hasilnya"]), true);
  assert.equal(rmtPayloadOk({ a: "x".repeat(100) }), true);
  assert.equal(rmtPayloadOk({ a: "x".repeat(5000) }), false);
});
