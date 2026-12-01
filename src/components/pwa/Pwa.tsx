"use client";

import { useEffect, useState } from "react";
import { Download, Share, Smartphone, X } from "lucide-react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Mendaftarkan service worker (hanya build produksi) agar ORBIT MATH bisa dipasang & dibuka offline. */
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).catch(() => undefined);
  }, []);
  return null;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

// Event "beforeinstallprompt" bisa muncul sebelum tombol tampil — simpan secara global.
let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as BeforeInstallPromptEvent;
    listeners.forEach((l) => l());
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    listeners.forEach((l) => l());
  });
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

/**
 * Tombol "Pasang Aplikasi":
 * - Android/Chrome/Edge: memunculkan dialog pemasangan bawaan browser.
 * - iPhone/iPad (Safari): menampilkan panduan "Bagikan → Tambahkan ke Layar Utama".
 * - Sudah dibuka sebagai aplikasi: tidak tampil.
 */
export function InstallAppButton({ className = "btn-cyan", compact = false }: { className?: string; compact?: boolean }) {
  const [, force] = useState(0);
  const [standalone, setStandalone] = useState(true);
  const [ios, setIos] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    setStandalone(isStandalone());
    setIos(isIos());
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);

  if (standalone) return null;
  if (!deferred && !ios) {
    // Browser belum menawarkan pemasangan (mis. Firefox desktop) → tampilkan panduan singkat.
    return (
      <>
        <button type="button" onClick={() => setHelp(true)} className={className}>
          <Smartphone size={18} /> {compact ? "Aplikasi" : "Pasang Aplikasi"}
        </button>
        {help && <InstallHelp onClose={() => setHelp(false)} ios={false} />}
      </>
    );
  }

  const install = async () => {
    if (ios || !deferred) {
      setHelp(true);
      return;
    }
    await deferred.prompt();
    await deferred.userChoice.catch(() => undefined);
    deferred = null;
    force((n) => n + 1);
  };

  return (
    <>
      <button type="button" onClick={install} className={className}>
        <Download size={18} /> {compact ? "Pasang" : "Pasang Aplikasi"}
      </button>
      {help && <InstallHelp onClose={() => setHelp(false)} ios={ios} />}
    </>
  );
}

function InstallHelp({ onClose, ios }: { onClose: () => void; ios: boolean }) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-end p-3 sm:place-items-center" role="dialog" aria-modal="true" aria-label="Cara memasang aplikasi">
      <button type="button" className="absolute inset-0 bg-navy/75 backdrop-blur-sm" onClick={onClose} aria-label="Tutup" />
      <div className="panel relative w-full max-w-md space-y-3 p-5 text-left">
        <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-full p-2 hover:bg-white/10" aria-label="Tutup"><X size={18} /></button>
        <h2 className="font-hud text-lg font-black text-ice">Pasang ORBIT MATH</h2>
        {ios ? (
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            <li>Buka situs ini di <b>Safari</b>.</li>
            <li>Ketuk tombol <b>Bagikan</b> <Share className="inline" size={14} /> di bawah layar.</li>
            <li>Pilih <b>Tambahkan ke Layar Utama</b>, lalu <b>Tambah</b>.</li>
          </ol>
        ) : (
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            <li><b>Android:</b> buka di <b>Chrome</b>, ketuk menu <b>⋮</b> → <b>Instal aplikasi</b> / <b>Tambahkan ke layar utama</b>.</li>
            <li><b>Laptop:</b> buka di <b>Chrome</b> atau <b>Edge</b>, klik ikon <b>pasang</b> di ujung kanan kolom alamat.</li>
          </ol>
        )}
        <p className="text-xs text-soft/60">Setelah terpasang, ikon ORBIT MATH muncul di layar utama dan terbuka layar penuh seperti aplikasi.</p>
      </div>
    </div>
  );
}
