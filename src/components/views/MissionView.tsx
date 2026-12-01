import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, HeartHandshake, Lightbulb, ListChecks, Lock, SlidersHorizontal, Sparkles, Table2, Target } from "lucide-react";
import { RadiusLab } from "@/components/circle/RadiusLab";
import { MISSIONS, type MissionContent } from "@/content/missions";
import { missionStates } from "@/lib/progress";
import type { JourneyData } from "@/lib/view-types";
import { BIMO_LINES } from "@/lib/bimo-lines";
import { PLANETS } from "@/content/planets";
import { PlanetArt } from "@/components/cosmic/PlanetArt";
import { Illustration } from "@/components/circle/Illustration";
import { ObjectIcon } from "@/components/cosmic/ObjectIcon";
import { BimoSays } from "@/components/bimo/BimoSays";
import { MissionActivity } from "@/components/missions/Activities";
import { MissionComplete, MissionQuiz, OpenLessonTracker } from "@/components/missions/MissionClient";
import { MissionStateProvider } from "@/components/missions/MissionState";
import { MissionPhases } from "@/components/missions/MissionPhases";
import { PlanFirstExample } from "@/components/missions/PlanFirstExample";
import { FadedExample, ReflectionJournal, ThinkFirst, TransferPrompt } from "@/components/missions/RmtBlocks";

function SectionTitle({ icon: Icon, children }: { icon: typeof BookOpen; children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2 font-hud text-xl font-black">
      <Icon className="text-ice" size={22} /> {children}
    </h2>
  );
}

export function MissionView({ mission, data }: { mission: MissionContent; data: JourneyData }) {
  const { progress, journey } = data;
  const states = missionStates(progress, journey);
  const planet = PLANETS[mission.id - 1];
  const state = states[mission.id];
  const p = progress.find((x) => x.lesson_id === mission.id);
  const next = MISSIONS[mission.id] ?? null;

  if (state === "locked") {
    const prev = mission.id > 1 ? MISSIONS[mission.id - 2] : null;
    return (
      <div className="panel mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto w-40">
          <PlanetArt variant={planet.variant} size="100%" dim />
        </div>
        <h1 className="mt-3 font-hud text-2xl font-black"><Lock className="mr-1 inline" size={22} /> {planet.name} masih terkunci</h1>
        {prev ? (
          <>
            <p className="mt-2 text-soft/70">Taklukkan {PLANETS[mission.id - 2].name} ({prev.title}) terlebih dahulu untuk membuka planet ini.</p>
            <Link href={`/missions/${prev.slug}`} className="btn-primary mt-6">Ke {PLANETS[mission.id - 2].name}</Link>
          </>
        ) : (
          <>
            <p className="mt-2 text-soft/70">Kerjakan Pre-test dulu, ya! Bimo ingin tahu pengetahuan awalmu sebelum kita berangkat.</p>
            <Link href="/pretest" className="btn-gold mt-6">Mulai Pre-test</Link>
          </>
        )}
      </div>
    );
  }

  const [c1] = mission.colors;

  return (
    <article className="space-y-8">
      <OpenLessonTracker slug={mission.slug} />

      {/* 1-3. Wilayah, nomor misi, judul */}
      <header className="panel relative overflow-hidden p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-60 blur-2xl" style={{ background: `radial-gradient(circle, ${c1}, transparent 70%)` }} />
        <Link href="/galaxy" className="mb-5 inline-flex items-center gap-1 text-sm font-bold text-soft/60 hover:text-ice"><ArrowLeft size={16} /> Galaxy Map</Link>
        <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
          <span className="mx-auto block w-40 sm:w-48">
            <PlanetArt variant={planet.variant} size="100%" title={planet.name} />
          </span>
          <div>
            <p className="eyebrow" style={{ color: c1 }}>{mission.code} · {mission.planet}</p>
            <p className="mt-1 font-hud text-sm font-bold" style={{ color: planet.color }}>{planet.name}</p>
            <h1 className="mt-1 font-hud text-3xl font-black sm:text-4xl">{mission.title}</h1>
            <p className="mt-2 text-soft/75">{mission.tagline}</p>
            {state === "completed" && <span className="chip mt-3 border-gold/40 bg-gold/10 text-gold"><CheckCircle2 size={14} /> Planet ditaklukkan — kamu bisa mengulang kapan saja</span>}
          </div>
        </div>
        <div className="mt-6">
          <BimoSays mood="wave" size={84}>
            <span className="block text-gold">{BIMO_LINES.openLesson}</span>
            {mission.bimoIntro}
          </BimoSays>
        </div>
      </header>

      {/* RMT Fase A–E: satu layar per fase (RMT.md §2) */}
      <MissionStateProvider slug={mission.slug} bestScore={p?.best_quiz_score ?? 0} completed={state === "completed"}>
        <MissionPhases
          slug={mission.slug}
          phases={[
            { key: "A", content: <PhaseMeaning mission={mission} /> },
            { key: "B", content: <PhaseInput mission={mission} /> },
            { key: "C", content: <PhasePlan mission={mission} /> },
            { key: "D", content: <PhaseOutput mission={mission} /> },
            {
              key: "E",
              content: (
                <>
                  <PhaseReflect mission={mission} />
                  <MissionComplete slug={mission.slug} lessonId={mission.id} stars={p?.stars ?? 0} nextSlug={next?.slug ?? null} nextTitle={next?.title ?? null} />
                </>
              ),
            },
          ]}
        />
      </MissionStateProvider>
    </article>
  );
}

// ---------------------------------------------------------------- Fase A — Makna & Pemantik
function PhaseMeaning({ mission }: { mission: MissionContent }) {
  return (
    <>
      {/* Tujuan pembelajaran */}
      <section>
        <SectionTitle icon={Target}>Tujuan Pembelajaran</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {mission.objectives.map((o, i) => (
            <li key={i} className="flex gap-3 rounded-2xl border border-ice/10 bg-deep/40 p-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ice/20 font-hud text-xs font-black text-ice">{i + 1}</span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* MLE makna */}
      {mission.meaning && (
        <section className="panel-hud p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-hud text-lg font-black text-gold"><HeartHandshake size={22} /> Kenapa ini penting?</h3>
          <p className="mt-2 leading-relaxed text-soft/90">{mission.meaning}</p>
        </section>
      )}

      {/* Kehidupan sehari-hari */}
      <section>
        <SectionTitle icon={Sparkles}>Dalam Kehidupan Sehari-hari</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mission.realLife.map((r, i) => (
            <li key={i} className="flex items-center gap-3 rounded-3xl bg-white/5 p-4">
              <ObjectIcon name={r.icon} size={52} />
              <span>
                <span className="block font-bold">{r.title}</span>
                <span className="text-sm text-soft/70">{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* MLE resiprositas */}
      {mission.pemantik && <ThinkFirst slug={mission.slug} question={mission.pemantik} />}
    </>
  );
}

// ---------------------------------------------------------------- Fase B — Input: Konsep & Alat
function PhaseInput({ mission }: { mission: MissionContent }) {
  return (
    <>
      <section>
        <SectionTitle icon={BookOpen}>Penjelasan Konsep</SectionTitle>
        <div className="space-y-5">
          {mission.sections.map((s, i) => (
            <div key={i} className={`panel grid items-center gap-6 p-5 sm:p-7 ${s.illustration ? "md:grid-cols-[1fr_280px]" : ""}`}>
              <div>
                <h3 className="font-hud text-lg font-black text-ice">{s.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {s.body.map((b, j) => (
                    <li key={j} className="flex gap-2.5 leading-relaxed text-soft/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ice" />
                      {b}
                    </li>
                  ))}
                </ul>
                {s.formula && (
                  <p className="mt-4 inline-block rounded-2xl border border-gold/40 bg-gold/10 px-5 py-3 font-hud text-xl font-black text-gold glow-text">{s.formula}</p>
                )}
              </div>
              {s.illustration && (
                <div className="panel-hud grid-hud p-3">
                  <Illustration name={s.illustration} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Alat psikologis: tabel representasi */}
      {mission.table && (
        <section className="panel p-5 sm:p-6">
          <SectionTitle icon={Table2}>{mission.table.caption}</SectionTitle>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[280px] text-left text-sm">
              <thead>
                <tr className="border-b border-ice/20 text-ice">
                  {mission.table.head.map((h, i) => <th key={i} className="px-2 py-2 font-hud">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {mission.table.rows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    {row.map((c, j) => <td key={j} className="px-2 py-2 font-hud">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Alat psikologis: Circle Lab yang dipakai ulang */}
      {mission.extraLab === "radius-lab" && (
        <section className="panel p-5 sm:p-7">
          <SectionTitle icon={SlidersHorizontal}>Lab Jari-jari: amati r → d → K</SectionTitle>
          <p className="-mt-2 mb-5 text-soft/70">Geser jari-jari dan perhatikan: setiap kali r bertambah, berapa kali lipat keliling ikut bertambah?</p>
          <RadiusLab />
        </section>
      )}

      {/* Aktivitas interaktif */}
      <section className="panel p-5 sm:p-7">
        <SectionTitle icon={Sparkles}>{mission.activityTitle}</SectionTitle>
        <p className="-mt-2 mb-5 text-soft/70">{mission.activityIntro}</p>
        <MissionActivity kind={mission.activity} />
      </section>

      {/* Istilah penting */}
      <section>
        <SectionTitle icon={ListChecks}>Istilah Penting</SectionTitle>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {mission.terms.map((t, i) => (
            <div key={i} className="rounded-2xl border-l-4 border-ice bg-deep/50 p-4">
              <dt className="font-hud font-bold text-ice">{t.term}</dt>
              <dd className="mt-1 text-sm text-soft/85">{t.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

// ---------------------------------------------------------------- Fase C — Elaborasi: Rencana Dulu
function PhasePlan({ mission }: { mission: MissionContent }) {
  return (
    <section>
      <BimoSays mood="thinking" size={72} float={false} className="mb-5">
        Sebelum menghitung, <b>susun rencana dulu</b>: apa yang diketahui, apa yang ditanya, rumus apa, dan kenapa. Langkah hitung terbuka setelah rencanamu siap!
      </BimoSays>
      <SectionTitle icon={BookOpen}>Contoh Soal & Penyelesaian</SectionTitle>
      <div className="grid gap-5 lg:grid-cols-2">
        {mission.examples.map((ex, i) => (
          <PlanFirstExample key={i} ex={ex} index={i} slug={mission.slug} />
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Fase D — Output: Hitung & Validasi
function PhaseOutput({ mission }: { mission: MissionContent }) {
  return (
    <>
      {mission.faded && <FadedExample slug={mission.slug} data={mission.faded} />}
      <section>
        <SectionTitle icon={Target}>Mini Quiz</SectionTitle>
        <MissionQuiz quizSlug={`lesson-${mission.id}`} />
      </section>
    </>
  );
}

// ---------------------------------------------------------------- Fase E — Refleksi & Transendensi
function PhaseReflect({ mission }: { mission: MissionContent }) {
  return (
    <>
      {/* Rangkuman */}
      <section className="panel p-6">
        <SectionTitle icon={ListChecks}>Rangkuman</SectionTitle>
        <ul className="grid gap-2 sm:grid-cols-2">
          {mission.summary.map((s, i) => (
            <li key={i} className="flex gap-2"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" /> {s}</li>
          ))}
        </ul>
      </section>

      {/* Fakta menarik */}
      <section className="panel-hud flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
        <Lightbulb className="shrink-0 text-gold" size={36} />
        <div>
          <p className="eyebrow text-gold">Fakta menarik dari BIMO</p>
          <p className="mt-1 text-soft/90">{mission.funFact}</p>
        </div>
      </section>

      {/* MLE transendensi */}
      {mission.transfer && <TransferPrompt slug={mission.slug} question={mission.transfer} />}

      {/* Refleksi wajib */}
      <ReflectionJournal slug={mission.slug} />
    </>
  );
}
