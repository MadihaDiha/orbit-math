"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, GraduationCap, Rocket, Star } from "lucide-react";
import { rpc } from "@/lib/rpc";
import { friendlyError } from "@/lib/errors";
import { BIMO_LINES } from "@/lib/bimo-lines";
import { LessonQuiz } from "@/components/quiz/LessonQuiz";
import { BimoSays } from "@/components/bimo/BimoSays";
import { Spinner } from "@/components/ui/Spinner";
import { useReward } from "@/components/reward/RewardProvider";
import { useMissionState } from "./MissionState";

/** Menandai misi sedang dipelajari (sekali, idempotent di server). */
export function OpenLessonTracker({ slug }: { slug: string }) {
  useEffect(() => {
    rpc.openLesson(slug).catch(() => undefined);
  }, [slug]);
  return null;
}

/** Fase D: mini quiz. Nilai terbaik dibagikan ke Fase E lewat MissionState. */
export function MissionQuiz({ quizSlug }: { quizSlug: string }) {
  const { best, setBest } = useMissionState();
  return <LessonQuiz quizSlug={quizSlug} bestScore={best} onPassed={(score) => setBest(score)} />;
}

interface Props {
  slug: string;
  lessonId: number;
  stars: number;
  nextSlug: string | null;
  nextTitle: string | null;
}

/**
 * Fase E: tombol Selesaikan Misi + Misi Berikutnya.
 * Syarat: mini quiz ≥ 60 (aturan lama, juga dicek server) DAN Jurnal RMT terisi (RMT.md §2).
 */
export function MissionComplete({ slug, lessonId, stars, nextSlug, nextTitle }: Props) {
  const { celebrate, notify } = useReward();
  const { best, completed, journalDone } = useMissionState();
  const [done, setDone] = useState(completed);
  const [starCount, setStarCount] = useState(stars);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const quizOk = best >= 60;
  const canComplete = quizOk && (journalDone || done);

  const complete = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await rpc.completeLesson(slug);
      setDone(true);
      setStarCount(res.stars);
      celebrate({
        xp: res.xp_earned,
        achievements: res.new_achievements,
        message: res.already_completed ? (res.xp_earned === 0 ? "Misi diulang — progres tetap aman." : undefined) : BIMO_LINES.missionDone,
      });
      if (!res.already_completed && res.next_slug) notify(BIMO_LINES.newRegion);
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="panel-hud flex flex-col gap-5 p-6 md:flex-row md:items-center">
        <div className="flex-1">
          {done ? (
            <BimoSays mood="proud" size={80} float={false}>
              {BIMO_LINES.missionDone}
              <span className="mt-1 flex gap-1">
                {[1, 2, 3].map((n) => (
                  <Star key={n} size={18} className={n <= starCount ? "fill-gold text-gold" : "text-soft/25"} />
                ))}
              </span>
            </BimoSays>
          ) : canComplete ? (
            <BimoSays mood="happy" size={80} float={false}>Mini quiz lulus dan jurnal sudah terisi. Tekan &ldquo;Selesaikan Misi&rdquo; untuk mengklaim XP dan membuka wilayah baru!</BimoSays>
          ) : !quizOk ? (
            <BimoSays mood="thinking" size={80} float={false}>Selesaikan mini quiz di Fase D dengan nilai minimal 60, lalu isi Jurnal RMT di atas.</BimoSays>
          ) : (
            <BimoSays mood="thinking" size={80} float={false}>Mini quiz sudah lulus! Isi dan simpan Jurnal RMT di atas untuk menyelesaikan misi ini.</BimoSays>
          )}
          {error && <p className="mt-3 text-sm font-bold text-rose-200">{error}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <button type="button" onClick={complete} disabled={!canComplete || busy} className={done ? "btn-ghost" : "btn-gold"}>
            {busy ? <Spinner /> : done ? <CheckCircle2 size={18} /> : <Rocket size={18} />} {done ? "Misi selesai ✓ (perbarui bintang)" : "Selesaikan Misi"}
          </button>
          {lessonId === 7 ? (
            done ? (
              <Link href="/posttest" className="btn-primary btn-glow"><GraduationCap size={18} /> Portal Pulang: Post-test</Link>
            ) : (
              <span className="btn-ghost cursor-not-allowed opacity-50" aria-disabled="true" title="Selesaikan Stasiun Final dulu"><GraduationCap size={18} /> Post-test</span>
            )
          ) : nextSlug && done ? (
            <Link href={`/missions/${nextSlug}`} className="btn-primary">Misi berikutnya: {nextTitle} <ArrowRight size={18} /></Link>
          ) : (
            <span className="btn-ghost cursor-not-allowed opacity-50" aria-disabled="true" title="Selesaikan misi ini dulu">Misi berikutnya <ArrowRight size={18} /></span>
          )}
        </div>
      </div>
    </div>
  );
}
