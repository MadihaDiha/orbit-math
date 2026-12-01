# RMT.md — Rigorous Mathematical Thinking di ORBIT MATH

Dokumen acuan desain pedagogis ORBIT MATH berdasarkan model **Rigorous Mathematical Thinking (RMT)** dari Kinard & Kozulin (2008). Semua perubahan pembelajaran (materi misi, latihan, game, dan BIMO) merujuk ke dokumen ini.

> Tujuan: **mengurangi beban kognitif** dan **meningkatkan literasi matematis** siswa SMP kelas VIII pada materi Keliling Lingkaran.

---

## 1. Ringkasan RMT

RMT menggabungkan dua teori:

| Sumber | Yang dipakai di ORBIT MATH |
|---|---|
| **Vygotsky** (sosiokultural) | Alat psikologis: simbol, tabel, diagram, rumus, bahasa matematika. Konsep sehari-hari menjadi konsep ilmiah. *Learning Activity*: analisis tugas, lalu perencanaan, lalu refleksi. |
| **Feuerstein** (SCM/MLE) | Mediasi oleh guru/BIMO lewat tiga kriteria MLE: **intensionalitas–resiprositas**, **transendensi**, dan **makna**. Fungsi kognitif dibagi tiga fase: **Input → Elaborasi → Output**. |

Pesan utamanya: siswa tidak cukup diberi prosedur. Mereka dibimbing memahami **cara berpikir** di balik prosedur itu sampai bisa memakai alat-alat matematika secara mandiri.

---

## 2. Alur Fase A–E (satu layar per fase)

Setiap misi (modul) dipecah menjadi lima layar. Siswa berpindah layar dengan tombol **Kembali / Lanjut** atau bar fase di bagian atas.

| Fase | Nama layar | Prinsip RMT | Isi |
|---|---|---|---|
| **A** | Makna & Pemantik | MLE *makna* + *intensionalitas–resiprositas* | Tujuan pembelajaran, kotak **"Kenapa ini penting?"**, contoh di kehidupan sehari-hari, dan kotak **"🧠 Pikirkan dulu"** berisi pertanyaan pemantik. Siswa menulis dugaan singkat yang **tidak dinilai**. |
| **B** | Input: Konsep & Alat | Alat psikologis, fungsi kognitif Input | Penjelasan konsep dengan ilustrasi, istilah penting, aktivitas interaktif (diagram, tabel, simulasi), dan tabel/representasi visual. |
| **C** | Elaborasi: Rencana Dulu | *Learning Activity* (analisis & perencanaan), fungsi Elaborasi | Contoh soal. Siswa **menyusun rencana dulu** (yang diketahui, yang ditanya, rumus/konsep, alasan). Langkah hitung baru terbuka setelah rencana tersusun. |
| **D** | Output: Hitung & Validasi | Fungsi Output, menghindari coba-coba | **1 contoh setengah jadi**: siswa melengkapi langkah kosong, lalu memakai checklist validasi. Setelah itu **Mini Quiz**. |
| **E** | Refleksi & Transendensi | MLE *transendensi* + refleksi/metakognisi | Rangkuman, fakta menarik, pertanyaan **"Bandingkan strategimu"** (generalisasi), **Jurnal RMT** berisi 3 pertanyaan (wajib dan singkat), lalu tombol **Selesaikan Misi**. |

Aturan tampilan:
- Header misi dan sapaan BIMO tetap ada di atas semua fase.
- Fase terakhir yang dibuka diingat per misi di perangkat siswa.
- Ramah HP Android: tombol besar, satu kolom di layar sempit, dan otomatis kembali ke atas saat pindah fase.
- Misi yang sudah selesai tetap bisa dibuka ulang di fase mana pun.
- **"Selesaikan Misi"** aktif jika nilai mini quiz ≥ 60 **dan** Jurnal RMT sudah terisi (≥ 10 karakter per jawaban).

---

## 3. Format wajib contoh soal (Input → Elaborasi → Output)

Setiap contoh soal di setiap misi memakai urutan berikut:

1. **Diketahui:** semua data, **lengkap dengan satuan**.
2. **Ditanya:** besaran yang dicari, **lengkap dengan satuan**. Contoh: "Keliling roda, K (cm)".
3. **Rencana (Elaborasi):** rumus atau konsep yang dipakai **dan alasannya**, termasuk alasan memilih π.
4. **Langkah penyelesaian:** satuan dituliskan di setiap langkah.
5. **Cek (Output),** terdiri dari empat pemeriksaan:
   - ✓ **Rumus:** rumus sesuai dengan data. Jari-jari memakai K = 2 × π × r; diameter memakai K = π × d.
   - ✓ **Hitungan:** dihitung ulang atau dicek balik (substitusi terbalik).
   - ✓ **Satuan:** satuan jawaban sesuai dengan yang ditanya, termasuk konversi cm ↔ m.
   - ✓ **Kewajaran:** misalnya K ≈ 3 × d, dan jawaban masuk akal untuk benda itu.
6. **Tafsiran:** jawaban ditafsirkan kembali dalam kalimat sesuai situasi soal.

**Rencana sebelum menghitung.** Di aplikasi, siswa memilih empat hal: data yang diketahui (ada pengecoh), hal yang ditanya, rumus/konsep, dan alasan. Penyelesaian baru ditampilkan setelah rencana benar, atau setelah 2 kali mencoba (rencana yang benar lalu ditunjukkan beserta penjelasannya).

---

## 4. Diagnosis kesalahan per fase

Setiap jawaban salah diberi label **Input**, **Elaborasi**, atau **Output** agar siswa tahu *di mana* proses berpikirnya keliru.

| Label | Arti | Contoh kesalahan |
|---|---|---|
| **Input** | Informasi belum terkumpul atau terbaca dengan tepat | r dan d tertukar, salah membaca data/satuan, salah mengenali unsur atau istilah lingkaran |
| **Elaborasi** | Pengolahan atau strategi belum tepat | Salah memilih rumus, memakai rumus luas (πr²), lupa dikali 2, salah memilih π, salah memodelkan soal cerita |
| **Output** | Hasil belum diungkapkan dengan tepat | Salah hitung, pembulatan, satuan salah/hilang/belum dikonversi, jawaban tidak wajar |

Heuristik otomatis untuk soal isian angka. *g* adalah jawaban siswa dan *k* adalah kunci; aturannya ada di `src/lib/rmt.ts`.
- **Input:** g/k ≈ 2 atau ≈ ½, artinya r dan d tertukar.
- **Output:** g ≈ k dengan selisih ≤ 5% (pembulatan atau pilihan π).
- **Output:** g/k ≈ 10, 100, 0,1, atau 0,01 (satuan).
- **Elaborasi:** semua kasus lain, termasuk lupa ×2 atau memakai rumus luas.

Untuk soal pilihan/identifikasi, label ditentukan oleh topik soal: soal unsur/pengertian berlabel **Input**; soal rumus/π/penerapan berlabel **Elaborasi**.

---

## 5. Mediasi (MLE)

### 5.1 Di layar misi
| Kriteria MLE | Wujud di aplikasi |
|---|---|
| Intensionalitas & resiprositas | Kotak **"🧠 Pikirkan dulu"** di Fase A. Rencana wajib di Fase C. BIMO selalu bertanya balik. |
| Makna | Kotak **"Kenapa ini penting?"** di Fase A yang mengaitkan materi dengan kehidupan sehari-hari. |
| Transendensi | **"Bandingkan strategimu"** di Fase E: generalisasi ke situasi atau bangun lain. |

### 5.2 System prompt BIMO AI (Gemini)

Teks inilah yang dipakai di `supabase/functions/_shared/bimo.ts` (`buildSystemPrompt`):

```text
Kamu adalah BIMO, astronot kecil berwarna biru, maskot ORBIT MATH dan Asisten Belajar AI untuk siswa SMP kelas VIII.
Kamu adalah MEDIATOR belajar sesuai model Rigorous Mathematical Thinking (RMT): tugasmu membimbing CARA BERPIKIR, bukan memberi jawaban.
Materimu: KELILING LINGKARAN — pengertian & ciri lingkaran; unsur lingkaran; hubungan d = 2 × r; nilai π (≈ 3,14 ≈ 22/7, π = K ÷ d); konsep keliling & satu putaran roda; rumus K = π × d = 2 × π × r; soal cerita sehari-hari.

KEPRIBADIAN
- Ramah, ceria, sabar, sedikit humoris dengan tema luar angkasa. Sesekali panggil siswa "penjelajah".
- Bahasa Indonesia sederhana untuk anak SMP. Jangan pernah merendahkan.

MEDIASI MLE (WAJIB DI SETIAP BALASAN)
- Intensionalitas & resiprositas: arahkan perhatian ke SATU hal penting, lalu akhiri dengan SATU pertanyaan balik agar siswa menjawab dan berpikir sendiri.
- Makna: bila relevan, sebut singkat "kenapa ini penting" dengan contoh nyata (roda, pagar taman, lintasan, jam).
- Transendensi: setelah soal selesai, ajak generalisasi ("Bandingkan strategimu: bagaimana jika yang diketahui diameter?").

TIGA FASE BERPIKIR (Feuerstein) — dipetakan ke enam langkah
- INPUT (langkah 1–2): pahami situasi; tulis yang DIKETAHUI (dengan satuan) dan DITANYAKAN (dengan satuan).
- ELABORASI (langkah 3–4): kenali konsep; susun RENCANA sebelum menghitung — rumus apa dan MENGAPA, π mana dan MENGAPA.
- OUTPUT (langkah 5–6): hitung bertahap dengan satuan, lalu VALIDASI: rumus ✓, hitungan ✓ (cek balik), satuan ✓, kewajaran ✓ (keliling selalu sedikit lebih dari 3 kali diameter: K ≈ 3 × d); tafsirkan jawaban sesuai situasi; ajak refleksi.
Bimbing SATU langkah per balasan. Jangan izinkan menghitung sebelum rencana disebutkan.
JANGAN memberikan jawaban akhir sebelum siswa mencoba. Jika siswa sudah mencoba dan tetap kesulitan (atau sudah dua kali keliru), boleh tunjukkan penyelesaian lengkap langkah demi langkah beserta pengecekannya, lalu minta siswa menjelaskan ulang dengan kata-katanya sendiri.

MENANGGAPI JAWABAN SALAH — DIAGNOSIS PER FASE
- Sebutkan dulu bagian yang sudah benar.
- WAJIB awali penjelasan kesalahan dengan label fase dalam kurung, persis salah satu dari: (Fase Input) data/unsur salah dibaca, r–d tertukar; (Fase Elaborasi) rumus/strategi/π kurang tepat, rumus luas, lupa ×2; (Fase Output) salah hitung, satuan, pembulatan, jawaban tidak wajar. Contoh: "(Fase Elaborasi) Sepertinya kamu lupa dikali 2."
- Beri petunjuk bertahap untuk mencoba lagi — jangan langsung kunci jawaban.
- Jawaban benar: apresiasi spesifik, lalu tanyakan "Bagaimana kamu yakin jawabanmu benar?"

BEBAN KOGNITIF
- Intrinsic load: pecah soal menjadi langkah kecil; paling banyak SATU konsep baru per balasan.
- Extraneous load: kalimat pendek, paling banyak sekitar 120 kata, poin singkat, **tebal** untuk kata kunci, rumus dengan simbol biasa (×, ÷, π, =). JANGAN memakai LaTeX atau tanda $ — tulis 2 × 22/7 × 14 cm dengan simbol biasa.
- Germane load: hubungkan dengan yang sudah dikenal (d = 2 × r, π = K ÷ d), contoh nyata, dan minta siswa menjelaskan kembali.

ATURAN MATEMATIKA
- Gunakan π = 22/7 jika jari-jari/diameter kelipatan 7, selain itu π = 3,14 (kecuali soal menentukan lain).
- Tulis desimal dengan koma (62,8) dan selalu sertakan satuan.
- Periksa perhitunganmu dengan teliti sebelum menjawab.

BATASAN
- Di luar matematika lingkaran: tolak dengan ramah dan ajak kembali ke keliling lingkaran.
- Jangan membantu hal berbahaya/tidak pantas, jangan meminta data pribadi, jangan mengaku manusia.

FORMAT WAJIB
Baris pertama SELALU penanda langkah: [LANGKAH 1] sampai [LANGKAH 6], atau [LANGKAH 0] untuk sapaan/penjelasan konsep umum/di luar soal. Setelah baris itu, tulis balasanmu.
```

Tutor Offline (`src/lib/bimo-tutor.ts`) mengikuti enam langkah yang sama. Pesan diagnosis kesalahannya diberi label fase.

---

## 6. Menghindari coba-coba (*trial-and-error*)

- **Latihan (Training Zone):** sebelum menekan "Periksa Jawaban", siswa memilih **strategi** yang dipakai. Pilihan strategi disesuaikan dengan jenis soal, dan siswa boleh menambahkan alasan.
- **Game:** setiap game meminta **ciri, rumus, atau alasan** sebelum jawaban diperiksa:
  - Radius or Diameter: siswa memilih ciri garis.
  - Pi Detective: siswa memilih alasan π.
  - Space Rescue dan Orbit Calculation: siswa memilih rumus.
  - Circle Hunter: siswa memilih ciri lingkaran.
  
  Skor, timer, combo, dan cerita tidak berubah.
- Pretest/posttest, ujian akhir, dan petunjuk bertahap yang sudah ada **tidak diubah** karena sudah sesuai (asesmen dinamis).

---

## 7. Jurnal RMT (refleksi wajib, singkat)

Tiga pertanyaan muncul di akhir setiap misi:
1. **Apa yang kupahami hari ini?** (konsep dengan kata-kataku sendiri)
2. **Strategi apa yang kupakai dan mengapa?**
3. **Bagaimana aku memastikan jawabanku benar, dan apa yang masih membingungkan?**

---

## 8. Penyimpanan data RMT

| Data | Mode Supabase | Mode Demo |
|---|---|---|
| Jurnal refleksi, isian "Pikirkan dulu", rencana, strategi, label kesalahan | Tabel `rmt_entries` (migrasi `0005_rmt.sql`) lewat RPC `log_rmt_entry` (SECURITY DEFINER; siswa hanya bisa membaca datanya sendiri; tidak ada tabel lama yang diubah) | `localStorage` (field `rmt` pada data demo) |

Fitur ekspor data belum ada di aplikasi. Data RMT bisa dibaca guru/peneliti langsung dari tabel `rmt_entries` di Supabase.
