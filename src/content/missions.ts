/**
 * Konten materi ORBIT MATH — Keliling Lingkaran (SMP kelas VIII).
 * Konvensi π: 22/7 untuk kelipatan 7, 3,14 untuk bilangan lainnya.
 */

export type ActivityKey = "circle-hunt" | "anatomy" | "pi-measure" | "rolling-wheel" | "formula-builder" | "real-world" | "final-recap";

export interface MissionSection {
  title: string;
  body: string[];
  illustration?: string;
  formula?: string;
}

/** Pilihan untuk form "Susun Rencana" (RMT Fase C — Elaborasi). */
export interface ExamplePlan {
  /** Data yang diketahui — boleh pilih lebih dari satu; sertakan pengecoh. */
  known: { options: string[]; correct: number[] };
  asked: { options: string[]; correct: number };
  /** Rumus atau konsep yang dipakai. */
  tool: { options: string[]; correct: number };
  reason: { options: string[]; correct: number };
}

export interface MissionExample {
  question: string;
  illustration?: string;
  /** Diketahui — SELALU dengan satuan. */
  known: string[];
  /** Ditanya — SELALU dengan satuan bila berupa ukuran. */
  asked: string;
  steps: string[];
  answer: string;
  /** RMT: rencana yang disusun siswa sebelum langkah hitung terbuka. */
  plan?: ExamplePlan;
  /** RMT: alasan memilih rumus/konsep/π. */
  reason?: string;
  /** RMT Output: cek rumus, hitungan, satuan, kewajaran. */
  check?: string[];
  /** RMT Output: jawaban ditafsirkan kembali sesuai situasi soal. */
  interpret?: string;
}

/** Langkah contoh setengah jadi: teks dengan satu isian angka (ditandai ___ ). */
export interface FadedStep {
  text: string;
  blank?: { answer: number; tolerance?: number; unit?: string };
}

export interface FadedExample {
  question: string;
  illustration?: string;
  known: string[];
  asked: string;
  plan: string;
  steps: FadedStep[];
  check: string[];
  interpret: string;
}

export interface MissionContent {
  id: number;
  slug: string;
  code: string;
  planet: string;
  title: string;
  tagline: string;
  colors: [string, string];
  bimoIntro: string;
  objectives: string[];
  sections: MissionSection[];
  terms: { term: string; meaning: string }[];
  realLife: { title: string; text: string; icon: string }[];
  examples: MissionExample[];
  funFact: string;
  summary: string[];
  activity: ActivityKey;
  activityTitle: string;
  activityIntro: string;
  /** RMT Fase A — MLE makna: "Kenapa ini penting?" */
  meaning?: string;
  /** RMT Fase A — MLE resiprositas: pertanyaan "Pikirkan dulu". */
  pemantik?: string;
  /** RMT Fase D — contoh setengah jadi sebelum mini quiz. */
  faded?: FadedExample;
  /** RMT Fase E — MLE transendensi: "Bandingkan strategimu". */
  transfer?: string;
  /** RMT Fase B — tabel representasi tambahan (alat psikologis). */
  table?: { caption: string; head: string[]; rows: string[][] };
  /** RMT Fase B — alat interaktif Circle Lab yang dipakai ulang di misi ini. */
  extraLab?: "radius-lab";
}

export const MISSIONS: MissionContent[] = [
  {
    id: 1,
    slug: "circle-station",
    code: "MISSION 01",
    planet: "Circle Station",
    title: "Mengenal Lingkaran",
    tagline: "Stasiun pertama: apa sih sebenarnya lingkaran itu?",
    colors: ["#62E5F5", "#1D55A6"],
    bimoIntro: "Halo, penjelajah! BIMO siap menemanimu menjelajahi dunia lingkaran hari ini! Kita mulai dari dasar: apa itu lingkaran?",
    objectives: [
      "Menjelaskan pengertian lingkaran dengan kata-kata sendiri.",
      "Menyebutkan ciri-ciri lingkaran dan titik pusatnya.",
      "Membedakan lingkaran dengan bangun datar lain.",
      "Menemukan contoh benda berbentuk lingkaran di sekitar kita.",
    ],
    sections: [
      {
        title: "Apa itu lingkaran?",
        body: [
          "Bayangkan kamu menancapkan paku di tanah, mengikat tali, lalu menarik tali itu memutar sambil menggores tanah.",
          "Garis lengkung yang terbentuk adalah lingkaran: kumpulan semua titik yang jaraknya SAMA terhadap satu titik tertentu.",
          "Titik tertentu itu disebut titik pusat, dan jarak yang sama itu disebut jari-jari.",
        ],
        illustration: "anatomy:radius",
      },
      {
        title: "Ciri-ciri lingkaran",
        body: [
          "Tidak mempunyai titik sudut dan tidak mempunyai sisi lurus.",
          "Mempunyai satu titik pusat tepat di tengah.",
          "Jarak titik pusat ke setiap titik pada lingkaran selalu sama.",
          "Bentuknya simetris: dilipat melalui pusat ke arah mana pun, kedua bagian pasti sama.",
        ],
        illustration: "anatomy:center",
      },
      {
        title: "Lingkaran vs bangun datar lain",
        body: [
          "Persegi dan segitiga punya sisi lurus dan titik sudut. Lingkaran tidak punya keduanya.",
          "Oval (elips) memang lengkung, tetapi jarak tepinya ke tengah tidak sama di semua arah. Jadi oval BUKAN lingkaran.",
        ],
        illustration: "compare-shapes",
      },
    ],
    terms: [
      { term: "Lingkaran", meaning: "Kumpulan titik yang berjarak sama terhadap satu titik pusat." },
      { term: "Titik pusat", meaning: "Titik tepat di tengah lingkaran." },
      { term: "Jari-jari (r)", meaning: "Jarak dari titik pusat ke titik pada lingkaran." },
      { term: "Simetris", meaning: "Dua bagian yang sama persis bila dilipat." },
    ],
    realLife: [
      { title: "Roda sepeda", text: "Roda dibuat lingkaran agar berputar mulus tanpa terantuk.", icon: "wheel" },
      { title: "Jam dinding", text: "Jarum jam berputar mengitari titik pusat.", icon: "clock" },
      { title: "Uang koin", text: "Permukaan koin berbentuk lingkaran.", icon: "coin" },
      { title: "Piring", text: "Tepi piring membentuk lingkaran.", icon: "plate" },
    ],
    examples: [
      {
        question: "Andi menggambar lingkaran dengan jangka. Jarak ujung jangka 5 cm. Berapa jarak titik pusat ke tepi lingkaran di titik mana pun?",
        illustration: "circle-r:5 cm",
        known: ["Bukaan jangka = 5 cm", "Ujung jangka yang runcing = titik pusat"],
        asked: "Jarak titik pusat ke tepi lingkaran, r (cm)",
        steps: [
          "Bukaan jangka = jarak titik pusat ke tepi = jari-jari.",
          "Pada lingkaran, jarak pusat ke SETIAP titik di tepinya selalu sama.",
          "Jadi r = 5 cm di titik mana pun.",
        ],
        answer: "Jaraknya selalu 5 cm di titik mana pun.",
        reason: "Dipakai definisi lingkaran: semua titik pada lingkaran berjarak sama ke titik pusat.",
        check: ["Konsep: definisi lingkaran (jarak sama ke pusat) ✓", "Nilai: sama dengan bukaan jangka, yaitu 5 ✓", "Satuan: cm, sama dengan satuan bukaan jangka ✓", "Wajar: jaraknya tidak berubah walau titiknya pindah — sesuai ciri lingkaran ✓"],
        interpret: "Di mana pun Andi mengukur dari pusat ke tepi gambarnya, hasilnya selalu 5 cm.",
        plan: {
          known: { options: ["Bukaan jangka 5 cm", "Diameter 5 cm", "Keliling 5 cm"], correct: [0] },
          asked: { options: ["Jarak pusat ke tepi (jari-jari)", "Keliling lingkaran", "Luas lingkaran"], correct: 0 },
          tool: { options: ["Definisi: jarak semua titik ke pusat sama", "K = π × d", "d = 2 × r"], correct: 0 },
          reason: { options: ["Bukaan jangka = jarak pusat ke tepi", "Karena lingkaran punya sudut", "Karena 5 bilangan ganjil"], correct: 0 },
        },
      },
      {
        question: "Manakah yang lingkaran: permukaan telur atau permukaan uang koin?",
        illustration: "coin:koin",
        known: ["Telur berbentuk lonjong", "Koin berbentuk bundar"],
        asked: "Benda yang berbentuk lingkaran",
        steps: [
          "Cek ciri utama: apakah jarak tepi ke tengah sama ke semua arah?",
          "Pada telur, jaraknya berbeda (lonjong). Pada koin, jaraknya sama.",
          "Kesimpulan: hanya koin yang memenuhi ciri lingkaran.",
        ],
        answer: "Uang koin berbentuk lingkaran; telur berbentuk oval.",
        reason: "Dipakai ciri utama lingkaran: jarak tepi ke pusat sama ke semua arah.",
        check: ["Konsep: ciri jarak tepi–pusat sama ✓", "Telur dicek: jaraknya berbeda → bukan lingkaran ✓", "Koin dicek: jaraknya sama → lingkaran ✓", "Wajar: oval (elips) memang bukan lingkaran ✓"],
        interpret: "Permukaan koin adalah lingkaran, sedangkan telur berbentuk oval sehingga bukan lingkaran.",
        plan: {
          known: { options: ["Telur lonjong", "Koin bundar", "Telur lebih berat"], correct: [0, 1] },
          asked: { options: ["Benda yang berbentuk lingkaran", "Keliling koin", "Benda yang paling besar"], correct: 0 },
          tool: { options: ["Ciri: jarak tepi ke pusat sama ke semua arah", "Ciri: punya 4 sisi lurus", "Rumus K = 2 × π × r"], correct: 0 },
          reason: { options: ["Itulah ciri pembeda lingkaran dan oval", "Karena koin terbuat dari logam", "Karena telur bisa pecah"], correct: 0 },
        },
      },
    ],
    funFact: "Lingkaran adalah bangun yang paling 'hemat': dengan panjang pagar yang sama, lingkaran mengurung daerah paling luas dibanding bangun lain!",
    summary: [
      "Lingkaran = kumpulan titik yang berjarak sama ke titik pusat.",
      "Jarak itu disebut jari-jari (r).",
      "Lingkaran tidak punya sisi lurus dan titik sudut.",
      "Oval bukan lingkaran karena jarak tepinya ke tengah tidak sama.",
    ],
    activity: "circle-hunt",
    activityTitle: "Aktivitas: Pemindai Bentuk",
    activityIntro: "Pindai objek di stasiun! Ketuk semua benda yang berbentuk lingkaran, lalu tekan Periksa.",
    meaning: "Lingkaran ada di mana-mana: roda, jam, koin, piring. Memahami ciri lingkaran membantumu menjelaskan kenapa roda harus bundar (porosnya selalu sama tinggi dari jalan) dan menjadi dasar untuk menghitung keliling di misi-misi berikutnya.",
    pemantik: "Kenapa roda sepeda dibuat bundar, bukan kotak atau oval? Tulis dugaanmu!",
    table: {
      caption: "Tabel uji: lingkaran atau bukan?",
      head: ["Benda", "Jarak tepi–pusat sama?", "Lingkaran?"],
      rows: [
        ["Uang koin", "Ya", "Ya"],
        ["Telur", "Tidak (lonjong)", "Bukan"],
        ["Jam dinding", "Ya", "Ya"],
        ["Buku", "— (punya sudut)", "Bukan"],
      ],
    },
    faded: {
      question: "Tutup gelas digambar dengan jangka berbukaan 4 cm. Titik A dan B berada di tepi lingkaran, segaris dengan titik pusat.",
      illustration: "circle-r:4 cm",
      known: ["Bukaan jangka = 4 cm", "A dan B di tepi lingkaran, garis AB melewati pusat"],
      asked: "Jarak pusat ke A, pusat ke B, dan panjang AB (cm)",
      plan: "Pakai definisi lingkaran: jarak pusat ke setiap titik tepi = bukaan jangka.",
      steps: [
        { text: "Jarak pusat ke titik A = ___ cm", blank: { answer: 4 } },
        { text: "Jarak pusat ke titik B = ___ cm", blank: { answer: 4 } },
        { text: "Panjang AB (lewat pusat) = 4 + 4 = ___ cm", blank: { answer: 8 } },
      ],
      check: ["Definisi: semua titik tepi berjarak sama ke pusat", "4 + 4 = 8 dihitung ulang", "Semua dalam cm", "AB lewat pusat = 2 × jari-jari, wajar"],
      interpret: "A dan B sama-sama 4 cm dari pusat; garis AB yang melewati pusat panjangnya 8 cm — nanti di Misi 2 garis ini disebut diameter.",
    },
    transfer: "Bagaimana caramu membuktikan sebuah benda BUKAN lingkaran? Apakah caramu juga bisa dipakai untuk mengecek tepi donat atau cincin?",
  },
  {
    id: 2,
    slug: "radius-base",
    code: "MISSION 02",
    planet: "Radius Base",
    title: "Unsur-Unsur Lingkaran",
    tagline: "Kenali bagian-bagian lingkaran seperti teknisi pangkalan.",
    colors: ["#318BFF", "#8D7CFF"],
    bimoIntro: "Selamat datang di Radius Base! Di sini kita membongkar lingkaran dan memberi nama setiap bagiannya.",
    objectives: [
      "Menyebutkan unsur-unsur lingkaran: titik pusat, jari-jari, diameter, busur, tali busur, juring, dan tembereng.",
      "Menunjukkan setiap unsur pada gambar lingkaran.",
      "Menggunakan hubungan d = 2 × r dan r = d ÷ 2.",
    ],
    sections: [
      {
        title: "Unsur berupa titik dan garis",
        body: [
          "Titik pusat: titik di tengah lingkaran.",
          "Jari-jari (r): garis dari titik pusat ke titik pada lingkaran.",
          "Diameter (d): garis lurus yang melalui titik pusat dan menghubungkan dua titik pada lingkaran.",
          "Tali busur: garis lurus yang menghubungkan dua titik pada lingkaran (tidak harus melewati pusat).",
          "Busur: garis lengkung, bagian dari keliling lingkaran.",
        ],
        illustration: "anatomy:diameter",
      },
      {
        title: "Unsur berupa daerah",
        body: [
          "Juring: daerah yang dibatasi dua jari-jari dan sebuah busur — mirip potongan pizza.",
          "Tembereng: daerah yang dibatasi sebuah tali busur dan busurnya — mirip potongan semangka di pinggir.",
        ],
        illustration: "anatomy:sector",
      },
      {
        title: "Hubungan jari-jari dan diameter",
        body: [
          "Diameter tersusun dari dua jari-jari yang segaris.",
          "Jadi diameter = 2 kali jari-jari, dan jari-jari = setengah diameter.",
          "Diameter juga merupakan tali busur yang paling panjang.",
        ],
        formula: "d = 2 × r     r = d ÷ 2",
        illustration: "circle-d:d = 2r",
      },
    ],
    terms: [
      { term: "Jari-jari (r)", meaning: "Garis dari pusat ke tepi lingkaran." },
      { term: "Diameter (d)", meaning: "Garis tengah melalui pusat; d = 2 × r." },
      { term: "Tali busur", meaning: "Garis lurus penghubung dua titik pada lingkaran." },
      { term: "Busur", meaning: "Garis lengkung bagian dari keliling." },
      { term: "Juring", meaning: "Daerah antara dua jari-jari dan busur." },
      { term: "Tembereng", meaning: "Daerah antara tali busur dan busur." },
    ],
    realLife: [
      { title: "Jari-jari roda", text: "Ruji sepeda menghubungkan as (pusat) ke tepi roda — persis seperti jari-jari.", icon: "wheel" },
      { title: "Potongan pizza", text: "Satu potong pizza berbentuk juring.", icon: "pizza" },
      { title: "Semangka", text: "Irisan pinggir semangka bundar mirip tembereng.", icon: "plate" },
    ],
    examples: [
      {
        question: "Jari-jari sebuah roda 30 cm. Berapa diameternya?",
        illustration: "circle-r:30 cm",
        known: ["r = 30 cm"],
        asked: "Diameter roda, d (cm)",
        steps: ["d = 2 × r", "d = 2 × 30 cm", "d = 60 cm"],
        answer: "Diameter roda 60 cm.",
        reason: "Diameter tersusun dari dua jari-jari yang segaris, jadi d = 2 × r.",
        check: ["Rumus: data r → d = 2 × r ✓", "Cek balik: 60 ÷ 2 = 30 ✓", "Satuan: cm ✓", "Wajar: diameter lebih panjang dari jari-jari (60 > 30) ✓"],
        interpret: "Lebar roda dari tepi ke tepi melewati porosnya adalah 60 cm.",
        plan: {
          known: { options: ["r = 30 cm", "d = 30 cm", "K = 30 cm"], correct: [0] },
          asked: { options: ["Diameter d (cm)", "Jari-jari r (cm)", "Keliling K (cm)"], correct: 0 },
          tool: { options: ["d = 2 × r", "r = d ÷ 2", "K = π × d"], correct: 0 },
          reason: { options: ["Diameter = dua jari-jari segaris", "Diameter = setengah jari-jari", "Karena 30 kelipatan 10"], correct: 0 },
        },
      },
      {
        question: "Diameter sebuah jam dinding 34 cm. Berapa jari-jarinya?",
        illustration: "clock:d = 34 cm",
        known: ["d = 34 cm"],
        asked: "Jari-jari jam, r (cm)",
        steps: ["r = d ÷ 2", "r = 34 cm ÷ 2", "r = 17 cm"],
        answer: "Jari-jari jam 17 cm.",
        reason: "Jari-jari adalah setengah diameter, jadi r = d ÷ 2.",
        check: ["Rumus: data d → r = d ÷ 2 ✓", "Cek balik: 2 × 17 = 34 ✓", "Satuan: cm ✓", "Wajar: jari-jari lebih pendek dari diameter (17 < 34) ✓"],
        interpret: "Jarak dari poros jarum jam ke tepi bingkai adalah 17 cm.",
        plan: {
          known: { options: ["d = 34 cm", "r = 34 cm", "Jam punya 12 angka"], correct: [0] },
          asked: { options: ["Jari-jari r (cm)", "Diameter d (cm)", "Keliling K (cm)"], correct: 0 },
          tool: { options: ["r = d ÷ 2", "d = 2 × r", "K = 2 × π × r"], correct: 0 },
          reason: { options: ["Jari-jari = setengah diameter", "Jari-jari = dua kali diameter", "Karena jam berbentuk lingkaran"], correct: 0 },
        },
      },
    ],
    funFact: "Kata 'diameter' berasal dari bahasa Yunani: dia = melalui, metron = ukuran. Artinya 'ukuran yang melalui (pusat)'.",
    summary: [
      "Ada 7 unsur utama: titik pusat, jari-jari, diameter, tali busur, busur, juring, tembereng.",
      "Busur = garis lengkung; tali busur = garis lurus.",
      "Juring dibatasi 2 jari-jari; tembereng dibatasi tali busur.",
      "d = 2 × r dan r = d ÷ 2.",
    ],
    activity: "anatomy",
    activityTitle: "Aktivitas: Bongkar Lingkaran",
    activityIntro: "Ketuk nama unsur untuk menyalakannya pada diagram. Baca penjelasannya, lalu jelaskan dulu dengan kata-katamu sebelum menekan unsur berikutnya!",
    meaning: "Tukang roda, pembuat jam, dan pembuat pizza perlu tahu bagian-bagian lingkaran. Kalau jari-jari dan diameter tertukar, ukuran roda atau bingkai bisa salah dua kali lipat!",
    pemantik: "Sebuah pizza dipotong menjadi 8 bagian sama besar. Garis potongan yang melewati tengah pizza disebut apa? Dan satu potong pizza bentuknya disebut apa?",
    table: {
      caption: "Tabel jari-jari ↔ diameter",
      head: ["r (cm)", "d = 2 × r (cm)", "Cek: d ÷ 2"],
      rows: [
        ["5", "10", "5 ✓"],
        ["7", "14", "7 ✓"],
        ["17", "34", "17 ✓"],
        ["30", "60", "30 ✓"],
      ],
    },
    faded: {
      question: "Sebuah ban sepeda berdiameter 64 cm. Berapa jari-jarinya?",
      illustration: "wheel:d = 64 cm",
      known: ["d = 64 cm"],
      asked: "Jari-jari ban, r (cm)",
      plan: "Yang diketahui diameter → r = d ÷ 2 (jari-jari = setengah diameter).",
      steps: [
        { text: "r = d ÷ 2" },
        { text: "r = ___ cm ÷ 2", blank: { answer: 64 } },
        { text: "r = ___ cm", blank: { answer: 32 } },
      ],
      check: ["Data d → r = d ÷ 2", "Cek balik: 2 × 32 = 64", "Hasil dalam cm", "r lebih pendek dari d (32 < 64)"],
      interpret: "Jarak dari poros ban ke tepi ban adalah 32 cm.",
    },
    transfer: "Jika yang diketahui diameter, langkah apa yang kamu lakukan? Jika yang diketahui jari-jari? Apakah hubungan d = 2 × r juga berlaku untuk lingkaran sebesar Bumi?",
  },
  {
    id: 3,
    slug: "pi-observatory",
    code: "MISSION 03",
    planet: "Pi Observatory",
    title: "Memahami Nilai Pi (π)",
    tagline: "Temukan angka rahasia yang dimiliki SEMUA lingkaran.",
    colors: ["#8D7CFF", "#62E5F5"],
    bimoIntro: "Di observatorium ini, kita akan menemukan angka ajaib bernama π (dibaca 'pi'). Siapkan teleskop dan pita ukurmu!",
    objectives: [
      "Menjelaskan π sebagai perbandingan keliling dan diameter.",
      "Menyebutkan nilai pendekatan π: 3,14 dan 22/7.",
      "Memilih nilai π yang tepat untuk perhitungan.",
    ],
    sections: [
      {
        title: "Percobaan pita ukur",
        body: [
          "Ambil beberapa benda bundar: tutup gelas, piring, dan roda.",
          "Ukur kelilingnya dengan pita, lalu ukur diameternya dengan penggaris.",
          "Bagi keliling dengan diameter. Ajaibnya, hasilnya selalu sekitar 3,14!",
        ],
        illustration: "pi-unroll",
      },
      {
        title: "Inilah π",
        body: [
          "Perbandingan keliling dan diameter yang selalu sama itu diberi nama π (pi).",
          "π adalah konstanta: nilainya tetap untuk lingkaran sebesar apa pun.",
          "Nilai π sebenarnya 3,14159265… dengan desimal yang tidak pernah berakhir.",
        ],
        formula: "π = K ÷ d",
      },
      {
        title: "3,14 atau 22/7?",
        body: [
          "Karena desimalnya tak berujung, kita memakai nilai pendekatan: 3,14 atau 22/7.",
          "Pakai 22/7 jika jari-jari atau diameter kelipatan 7 (7, 14, 21, 28, 35, …). Angka 7-nya bisa dicoret!",
          "Pakai 3,14 untuk bilangan lain, terutama kelipatan 10 (10, 20, 50, …).",
        ],
        formula: "π ≈ 3,14 ≈ 22/7",
      },
    ],
    terms: [
      { term: "π (pi)", meaning: "Perbandingan keliling dengan diameter lingkaran." },
      { term: "Konstanta", meaning: "Bilangan yang nilainya selalu tetap." },
      { term: "Nilai pendekatan", meaning: "Nilai yang sangat dekat dengan nilai sebenarnya." },
    ],
    realLife: [
      { title: "Teknik mesin", text: "Insinyur memakai π untuk merancang roda gigi dan mesin.", icon: "gear" },
      { title: "Satelit", text: "Orbit satelit dihitung memakai π.", icon: "planet" },
      { title: "Toples", text: "Label toples dibuat sepanjang keliling = π × diameter.", icon: "jar" },
    ],
    examples: [
      {
        question: "Keliling tutup panci 62,8 cm dan diameternya 20 cm. Berapa hasil K ÷ d?",
        known: ["K = 62,8 cm", "d = 20 cm"],
        asked: "Hasil bagi K ÷ d (tanpa satuan)",
        steps: ["Hasil bagi = K ÷ d", "= 62,8 cm ÷ 20 cm", "= 3,14 (satuan cm ÷ cm saling menghapus)"],
        answer: "Hasilnya 3,14 — itulah nilai π!",
        reason: "π didefinisikan sebagai perbandingan keliling dengan diameter.",
        check: ["Konsep: π = K ÷ d ✓", "Cek balik: 3,14 × 20 = 62,8 ✓", "Satuan: cm ÷ cm → tanpa satuan ✓", "Wajar: hasilnya sekitar 3 ✓"],
        interpret: "Keliling tutup panci kira-kira 3,14 kali diameternya — sama seperti semua lingkaran lain.",
        plan: {
          known: { options: ["K = 62,8 cm", "d = 20 cm", "r = 20 cm"], correct: [0, 1] },
          asked: { options: ["Hasil K ÷ d", "Luas tutup panci", "Jari-jari tutup panci"], correct: 0 },
          tool: { options: ["π = K ÷ d", "K = π × d", "d = 2 × r"], correct: 0 },
          reason: { options: ["Perbandingan keliling dan diameter = π", "Karena 20 kelipatan 10", "Agar hasilnya besar"], correct: 0 },
        },
      },
      {
        question: "Jari-jari lingkaran 14 cm. Nilai π mana yang lebih mudah dipakai?",
        illustration: "circle-r:14 cm",
        known: ["r = 14 cm (kelipatan 7)"],
        asked: "Nilai π yang paling mudah dipakai",
        steps: ["Cek: 14 = 2 × 7, jadi kelipatan 7.", "Dengan 22/7, angka 7 bisa dicoret: 2 × 22/7 × 14 = 2 × 22 × 2 = 88.", "Dengan 3,14: 2 × 3,14 × 14 = 87,92 — hitungannya lebih rumit."],
        answer: "Gunakan π = 22/7.",
        reason: "Kelipatan 7 → pakai 22/7 agar angka 7 bisa dicoret.",
        check: ["Aturan: kelipatan 7 → 22/7 ✓", "Kedua cara dihitung dan dibandingkan ✓", "Hasilnya hampir sama (88 cm dan 87,92 cm) ✓", "Wajar: dipilih cara yang paling sederhana ✓"],
        interpret: "Untuk lingkaran berjari-jari 14 cm, π = 22/7 membuat hitungan lebih cepat dan tetap tepat.",
        plan: {
          known: { options: ["r = 14 cm (kelipatan 7)", "r = 14 cm (kelipatan 10)", "K = 14 cm"], correct: [0] },
          asked: { options: ["Nilai π yang paling mudah", "Keliling dalam meter", "Diameter"], correct: 0 },
          tool: { options: ["Aturan memilih π: kelipatan 7 → 22/7", "Selalu pakai 3,14", "π = K × d"], correct: 0 },
          reason: { options: ["Angka 7 bisa dicoret sehingga mudah", "Karena 22/7 lebih besar", "Karena 14 bilangan genap"], correct: 0 },
        },
      },
    ],
    funFact: "Setiap tanggal 14 Maret (3/14) dirayakan sebagai Hari Pi sedunia. Komputer sudah menghitung π sampai triliunan angka di belakang koma!",
    summary: [
      "π = keliling ÷ diameter, selalu ≈ 3,14.",
      "π adalah konstanta untuk semua lingkaran.",
      "Pendekatan π: 3,14 atau 22/7.",
      "Kelipatan 7 → pakai 22/7; lainnya → pakai 3,14.",
    ],
    activity: "pi-measure",
    activityTitle: "Aktivitas: Laboratorium Pita Ukur",
    activityIntro: "Pilih benda, lalu 'ukur' keliling dan diameternya. Lihat tabel: apa yang selalu sama?",
    meaning: "π muncul setiap kali kita berurusan dengan benda bundar — dari label toples sampai orbit satelit. Memahami π sebagai perbandingan K ÷ d membuatmu tidak sekadar menghafal 3,14, tetapi tahu dari mana asalnya.",
    pemantik: "Jika kamu melilitkan tali mengelilingi sebuah gelas lalu membentangkannya, kira-kira berapa kali lebih panjang tali itu dibanding lebar (diameter) gelas? Tulis perkiraanmu dulu!",
    faded: {
      question: "Keliling sebuah ban 220 cm dan diameternya 70 cm. Hitung K ÷ d.",
      illustration: "wheel:d = 70 cm",
      known: ["K = 220 cm", "d = 70 cm"],
      asked: "Hasil bagi K ÷ d (tanpa satuan, 2 desimal)",
      plan: "Pakai definisi π = K ÷ d (keliling dibagi diameter).",
      steps: [
        { text: "π ≈ K ÷ d" },
        { text: "π ≈ 220 ÷ ___", blank: { answer: 70 } },
        { text: "π ≈ ___ (bulatkan 2 desimal)", blank: { answer: 3.14, tolerance: 0.006 } },
      ],
      check: ["Konsep: π = K ÷ d", "Cek balik: 3,14 × 70 = 219,8 ≈ 220", "cm ÷ cm → tanpa satuan", "Hasilnya sekitar 3, wajar"],
      interpret: "Ban ini juga memiliki K ÷ d ≈ 3,14 — bukti bahwa π sama untuk semua lingkaran.",
    },
    transfer: "Kapan kamu memakai 22/7 dan kapan 3,14? Coba buat aturanmu sendiri lalu uji untuk r = 21 cm, r = 10 cm, dan r = 15 cm.",
  },
  {
    id: 4,
    slug: "circle-motion",
    code: "MISSION 04",
    planet: "Circle Motion",
    title: "Konsep Keliling Lingkaran",
    tagline: "Gulirkan roda dan saksikan kelilingnya terbentang.",
    colors: ["#62E5F5", "#318BFF"],
    bimoIntro: "Hai, penjelajah! Hari ini kita akan mencari tahu rahasia panjang garis yang mengelilingi sebuah lingkaran.",
    objectives: [
      "Menjelaskan keliling sebagai panjang garis yang mengelilingi lingkaran.",
      "Menghubungkan keliling dengan diameter dan jari-jari.",
      "Menjelaskan bahwa satu putaran roda menempuh jarak sama dengan kelilingnya.",
    ],
    sections: [
      {
        title: "Apa itu keliling?",
        body: [
          "Keliling lingkaran adalah panjang garis lengkung yang mengelilingi lingkaran satu putaran penuh.",
          "Bayangkan seekor semut berjalan di tepi piring sampai kembali ke titik awal. Jarak tempuh semut itulah kelilingnya.",
          "Keliling diukur dalam satuan panjang: cm, m, atau km.",
        ],
        illustration: "circle-k",
      },
      {
        title: "Satu putaran penuh",
        body: [
          "Saat roda berputar satu kali tanpa tergelincir, setiap titik di tepinya menyentuh jalan tepat satu kali.",
          "Artinya, jarak yang ditempuh roda dalam 1 putaran = keliling roda.",
          "Jika roda berputar n kali, jaraknya = n × keliling.",
        ],
        formula: "Jarak = banyak putaran × K",
        illustration: "wheel:1 putaran = K",
      },
      {
        title: "Keliling, diameter, dan jari-jari",
        body: [
          "Dari Misi 3, kita tahu K ÷ d = π. Jadi keliling ≈ 3,14 kali diameternya.",
          "Semakin besar diameter (atau jari-jari), semakin panjang kelilingnya.",
          "Jika diameter dibuat 2 kali lipat, keliling juga menjadi 2 kali lipat.",
        ],
      },
    ],
    terms: [
      { term: "Keliling (K)", meaning: "Panjang garis yang mengelilingi lingkaran." },
      { term: "Satu putaran", meaning: "Gerak memutar sampai kembali ke posisi awal (360°)." },
      { term: "Tergelincir", meaning: "Roda bergeser tanpa berputar — jaraknya tidak lagi sama dengan keliling." },
    ],
    realLife: [
      { title: "Odometer sepeda", text: "Alat penghitung jarak sepeda menghitung putaran roda × keliling roda.", icon: "wheel" },
      { title: "Lintasan atletik", text: "Pelari menempuh keliling lintasan setiap satu putaran.", icon: "track" },
      { title: "Bianglala", text: "Penumpang bianglala menempuh satu keliling setiap satu putaran.", icon: "ferris" },
    ],
    examples: [
      {
        question: "Keliling roda sepeda 2 m. Roda berputar 15 kali. Berapa jarak yang ditempuh?",
        illustration: "wheel:K = 2 m",
        known: ["K = 2 m", "Banyak putaran = 15"],
        asked: "Jarak tempuh sepeda (m)",
        steps: ["Jarak = banyak putaran × K", "Jarak = 15 × 2 m", "Jarak = 30 m"],
        answer: "Jarak yang ditempuh 30 m.",
        reason: "Satu putaran tanpa tergelincir menempuh jarak sepanjang satu keliling.",
        check: ["Rumus: n putaran → jarak = n × K ✓", "Cek balik: 30 m ÷ 15 = 2 m ✓", "Satuan: m, sama dengan satuan K ✓", "Wajar: 15 × 2 m = 30 m, sedikit lebih panjang dari lapangan basket (28 m) ✓"],
        interpret: "Setelah rodanya berputar 15 kali, sepeda sudah berpindah sejauh 30 m.",
        plan: {
          known: { options: ["K = 2 m", "15 putaran", "d = 2 m"], correct: [0, 1] },
          asked: { options: ["Jarak tempuh (m)", "Keliling roda", "Banyak putaran"], correct: 0 },
          tool: { options: ["Jarak = n × K", "Jarak = n + K", "K = π × d"], correct: 0 },
          reason: { options: ["1 putaran = 1 keliling", "Karena roda bundar", "Karena 15 bilangan ganjil"], correct: 0 },
        },
      },
      {
        question: "Roda A berdiameter 20 cm, roda B berdiameter 40 cm. Berapa kali keliling B dibanding A?",
        illustration: "circle-d:40 cm",
        known: ["dA = 20 cm", "dB = 40 cm"],
        asked: "Berapa kali keliling B dibanding keliling A",
        steps: ["K = π × d, jadi keliling sebanding dengan diameter.", "dB ÷ dA = 40 cm ÷ 20 cm = 2", "Maka KB ÷ KA = 2"],
        answer: "Keliling B = 2 kali keliling A.",
        reason: "π sama untuk semua lingkaran, jadi keliling hanya bergantung pada diameter.",
        check: ["Konsep: K = π × d (keliling sebanding diameter) ✓", "Cek angka: KA = 3,14 × 20 = 62,8 cm; KB = 3,14 × 40 = 125,6 cm; 125,6 ÷ 62,8 = 2 ✓", "Satuan: perbandingan → tanpa satuan ✓", "Wajar: roda yang lebih besar punya keliling lebih panjang ✓"],
        interpret: "Dalam satu putaran, roda B menempuh jarak dua kali jarak roda A.",
        plan: {
          known: { options: ["dA = 20 cm", "dB = 40 cm", "rA = 20 cm"], correct: [0, 1] },
          asked: { options: ["Perbandingan keliling B dan A", "Jarak tempuh roda A", "Luas roda B"], correct: 0 },
          tool: { options: ["K = π × d (sebanding dengan d)", "K = d + π", "d = 2 × r"], correct: 0 },
          reason: { options: ["π sama untuk semua lingkaran", "Karena 40 lebih besar", "Karena roda B lebih baru"], correct: 0 },
        },
      },
    ],
    funFact: "Para pengukur jalan zaman dulu memakai 'roda pengukur': setiap satu putaran, roda itu berbunyi 'klik' — tinggal hitung kliknya!",
    summary: [
      "Keliling = panjang garis yang mengelilingi lingkaran.",
      "1 putaran roda = jarak sepanjang kelilingnya.",
      "Jarak = banyak putaran × keliling.",
      "Keliling ≈ 3,14 × diameter; diameter dua kali lipat → keliling dua kali lipat.",
    ],
    activity: "rolling-wheel",
    activityTitle: "Aktivitas: Gulirkan Roda",
    activityIntro: "Tekan Mulai dan amati: setelah satu putaran, berapa jauh roda berpindah?",
    meaning: "Odometer sepeda, roda pengukur jalan, dan bianglala memakai ide yang sama: satu putaran = satu keliling. Dengan ide ini kamu bisa menghitung jarak tanpa harus mengukurnya langsung.",
    pemantik: "Jika roda sepedamu berputar 10 kali, apakah jarak yang ditempuh lebih panjang atau lebih pendek daripada 10 kali lebar (diameter) roda? Kenapa?",
    table: {
      caption: "Tabel putaran → jarak (keliling roda 2 m)",
      head: ["Banyak putaran", "Jarak = putaran × K"],
      rows: [
        ["1", "2 m"],
        ["5", "10 m"],
        ["10", "20 m"],
        ["15", "30 m"],
      ],
    },
    faded: {
      question: "Keliling roda skuter 1,5 m. Roda berputar 40 kali. Berapa jarak tempuhnya?",
      illustration: "wheel:K = 1,5 m",
      known: ["K = 1,5 m", "Banyak putaran = 40"],
      asked: "Jarak tempuh skuter (m)",
      plan: "1 putaran = 1 keliling, jadi pakai Jarak = banyak putaran × K.",
      steps: [
        { text: "Jarak = banyak putaran × K" },
        { text: "Jarak = ___ × 1,5 m", blank: { answer: 40 } },
        { text: "Jarak = ___ m", blank: { answer: 60 } },
      ],
      check: ["n putaran → jarak = n × K", "Cek balik: 60 ÷ 40 = 1,5", "Satuan m, sama dengan K", "40 putaran × 1,5 m ≈ 60 m, wajar"],
      interpret: "Skuter berpindah 60 m setelah rodanya berputar 40 kali.",
    },
    transfer: "Jika yang diketahui jarak tempuh dan keliling roda, bagaimana mencari banyak putaran? Apakah idenya sama untuk bianglala dan ujung jarum jam?",
  },
  {
    id: 5,
    slug: "formula-core",
    code: "MISSION 05",
    planet: "Formula Core",
    title: "Rumus Keliling Lingkaran",
    tagline: "Rakit rumus inti — dan pahami dari mana asalnya.",
    colors: ["#FFD76A", "#318BFF"],
    bimoIntro: "Ini dia inti reaktor ORBIT MATH: rumus keliling! Kita tidak sekadar menghafal — kita rakit sendiri rumusnya.",
    objectives: [
      "Menurunkan rumus K = π × d dari pengertian π.",
      "Menurunkan rumus K = 2 × π × r dari d = 2 × r.",
      "Menghitung keliling dari jari-jari atau diameter langkah demi langkah.",
    ],
    sections: [
      {
        title: "Langkah 1: dari π ke rumus",
        body: [
          "Kita tahu π = K ÷ d.",
          "Jika kedua ruas dikali d, kita dapat K = π × d.",
          "Inilah rumus keliling jika diketahui diameter.",
        ],
        formula: "K = π × d",
      },
      {
        title: "Langkah 2: ganti d dengan 2r",
        body: [
          "Ingat d = 2 × r.",
          "Ganti d pada rumus: K = π × (2 × r) = 2 × π × r.",
          "Inilah rumus keliling jika diketahui jari-jari. Dua rumus ini sebenarnya SAMA!",
        ],
        formula: "K = 2 × π × r",
        illustration: "formula-link",
      },
      {
        title: "Arti setiap huruf",
        body: ["K = keliling lingkaran.", "π = konstanta pi (3,14 atau 22/7).", "d = diameter.", "r = jari-jari."],
      },
      {
        title: "Tips menghitung cepat",
        body: [
          "Kelipatan 7? Pakai 22/7, coret 7-nya dulu: 22/7 × 21 = 22 × 3 = 66.",
          "Kelipatan 10? Pakai 3,14 dan geser koma: 3,14 × 10 = 31,4.",
          "Selalu tulis satuan di jawaban akhir (cm, m).",
        ],
      },
    ],
    terms: [
      { term: "K = π × d", meaning: "Rumus keliling dari diameter." },
      { term: "K = 2 × π × r", meaning: "Rumus keliling dari jari-jari." },
      { term: "Substitusi", meaning: "Mengganti huruf dengan angka yang diketahui." },
    ],
    realLife: [
      { title: "Desain roda", text: "Pabrik sepeda menghitung panjang ban dengan K = π × d.", icon: "wheel" },
      { title: "Bingkai jam", text: "Panjang bingkai jam dinding = kelilingnya.", icon: "clock" },
    ],
    examples: [
      {
        question: "Hitung keliling lingkaran dengan jari-jari 7 cm.",
        illustration: "circle-r:7 cm",
        known: ["r = 7 cm", "π = 22/7 (karena 7 kelipatan 7)"],
        asked: "Keliling lingkaran, K (cm)",
        steps: ["Rumus: K = 2 × π × r", "Substitusi: K = 2 × 22/7 × 7 cm", "Coret 7: K = 2 × 22 cm = 44 cm"],
        answer: "Keliling = 44 cm.",
        reason: "Yang diketahui jari-jari, jadi K = 2 × π × r; r = 7 kelipatan 7 sehingga π = 22/7 (7-nya bisa dicoret).",
        check: ["Rumus: data r → K = 2 × π × r ✓", "Hitungan dicek balik: 44 ÷ (2 × 22/7) = 7 ✓", "Satuan: cm, sama dengan satuan r ✓", "Wajar: d = 14 cm dan 3 × 14 = 42 ≈ 44 ✓"],
        interpret: "Seutas benang sepanjang 44 cm pas untuk mengelilingi lingkaran itu tepat satu kali.",
        plan: {
          known: { options: ["r = 7 cm", "d = 7 cm", "K = 7 cm"], correct: [0] },
          asked: { options: ["Keliling K (cm)", "Jari-jari r (cm)", "Luas (cm²)"], correct: 0 },
          tool: { options: ["K = 2 × π × r", "π × r × r", "K = π × d dengan d = 7"], correct: 0 },
          reason: { options: ["Data r; 7 kelipatan 7 → π = 22/7", "Data r; selalu pakai 3,14", "Rumus luas lebih mudah"], correct: 0 },
        },
      },
      {
        question: "Hitung keliling lingkaran dengan diameter 50 cm.",
        illustration: "circle-d:50 cm",
        known: ["d = 50 cm", "π = 3,14 (50 bukan kelipatan 7)"],
        asked: "Keliling lingkaran, K (cm)",
        steps: ["Rumus: K = π × d", "Substitusi: K = 3,14 × 50 cm", "Hitung: K = 157 cm"],
        answer: "Keliling = 157 cm.",
        reason: "Yang diketahui diameter, jadi K = π × d; 50 bukan kelipatan 7 (kelipatan 10) sehingga π = 3,14.",
        check: ["Rumus: data d → K = π × d ✓", "Hitungan dicek balik: 157 ÷ 3,14 = 50 ✓", "Satuan: cm ✓", "Wajar: 3 × 50 = 150 ≈ 157 ✓"],
        interpret: "Dibutuhkan bingkai sepanjang 157 cm untuk mengelilingi lingkaran berdiameter 50 cm.",
        plan: {
          known: { options: ["d = 50 cm", "r = 50 cm", "K = 50 cm"], correct: [0] },
          asked: { options: ["Keliling K (cm)", "Diameter d (cm)", "Jari-jari r (cm)"], correct: 0 },
          tool: { options: ["K = π × d", "K = 2 × π × d", "r = d ÷ 2 saja"], correct: 0 },
          reason: { options: ["Data d; 50 bukan kelipatan 7 → π = 3,14", "Data d; 50 kelipatan 7 → π = 22/7", "Diameter selalu dikali 2"], correct: 0 },
        },
      },
      {
        question: "Keliling lingkaran 88 cm. Berapa jari-jarinya? (π = 22/7)",
        illustration: "circle-k",
        known: ["K = 88 cm", "π = 22/7"],
        asked: "Jari-jari lingkaran, r (cm)",
        steps: ["K = 2 × π × r → 88 cm = 2 × 22/7 × r", "88 = 44/7 × r", "r = 88 × 7/44 = 14 cm"],
        answer: "Jari-jari = 14 cm.",
        reason: "Yang diketahui keliling dan yang dicari jari-jari, jadi rumus K = 2 × π × r dibalik: r = K ÷ (2 × π).",
        check: ["Rumus: K diketahui, r dicari → r = K ÷ (2 × π) ✓", "Cek balik: K = 2 × 22/7 × 14 = 88 ✓", "Satuan: cm ✓", "Wajar: d = 28 cm dan 3 × 28 = 84 ≈ 88 ✓"],
        interpret: "Lingkaran yang kelilingnya 88 cm memiliki jari-jari 14 cm (diameter 28 cm).",
        plan: {
          known: { options: ["K = 88 cm", "r = 88 cm", "π = 22/7"], correct: [0, 2] },
          asked: { options: ["Jari-jari r (cm)", "Keliling K (cm)", "Diameter d (cm)"], correct: 0 },
          tool: { options: ["r = K ÷ (2 × π)", "r = K × 2 × π", "r = K − π"], correct: 0 },
          reason: { options: ["Rumus K = 2 × π × r dibalik", "Agar hasilnya lebih besar", "Karena 88 bilangan genap"], correct: 0 },
        },
      },
    ],
    funFact: "Matematikawan Archimedes (sekitar 250 SM) membuktikan bahwa π berada di antara 3 10/71 dan 3 1/7 — nilai 22/7 berasal dari batas atasnya!",
    summary: [
      "K = π × d (jika diketahui diameter).",
      "K = 2 × π × r (jika diketahui jari-jari).",
      "Kedua rumus sama karena d = 2 × r.",
      "Langkah: tulis diketahui → pilih rumus + alasan → substitusi → hitung → beri satuan → cek.",
    ],
    activity: "formula-builder",
    activityTitle: "Aktivitas: Rakit Rumus",
    activityIntro: "Susun kepingan rumus dengan urutan yang benar, lalu uji rumusmu dengan angka.",
    meaning: "Rumus keliling dipakai pabrik sepeda, tukang pagar, dan perancang lintasan lari. Kalau kamu paham DARI MANA rumus berasal, kamu bisa memilih rumus yang tepat — bukan sekadar menebak atau menghafal.",
    pemantik: "Kamu sudah tahu π = K ÷ d dan d = 2 × r. Menurutmu, bagaimana cara mendapatkan keliling jika yang diketahui hanya jari-jari?",
    extraLab: "radius-lab",
    table: {
      caption: "Tabel r → d → K (pola keliling)",
      head: ["r (cm)", "d = 2 × r (cm)", "K (cm)", "K ÷ d"],
      rows: [
        ["7", "14", "44", "≈ 3,14"],
        ["10", "20", "62,8", "3,14"],
        ["14", "28", "88", "≈ 3,14"],
        ["25", "50", "157", "3,14"],
      ],
    },
    faded: {
      question: "Sebuah jam dinding berjari-jari 21 cm. Berapa panjang lis untuk bingkai kelilingnya?",
      illustration: "clock:r = 21 cm",
      known: ["r = 21 cm", "π = 22/7 (21 kelipatan 7)"],
      asked: "Keliling bingkai, K (cm)",
      plan: "Data r → K = 2 × π × r; 21 kelipatan 7 → π = 22/7 agar 7-nya bisa dicoret.",
      steps: [
        { text: "K = 2 × π × r" },
        { text: "K = 2 × 22/7 × ___ cm", blank: { answer: 21 } },
        { text: "Coret 7: K = 2 × 22 × 3 = ___ cm", blank: { answer: 132 } },
      ],
      check: ["Data r → K = 2 × π × r", "Cek balik: 132 ÷ (2 × 22/7) = 21", "Hasil dalam cm, sama dengan r", "d = 42 cm; 3 × 42 = 126 ≈ 132"],
      interpret: "Lis sepanjang 132 cm cukup untuk mengelilingi bingkai jam satu kali.",
    },
    transfer: "Hitung keliling lingkaran r = 7 cm dengan K = 2 × π × r, lalu dengan K = π × d (d = 14 cm). Apakah hasilnya sama? Kapan kamu memilih masing-masing rumus?",
  },
  {
    id: 6,
    slug: "real-world-galaxy",
    code: "MISSION 06",
    planet: "Real World Galaxy",
    title: "Penerapan Keliling Lingkaran",
    tagline: "Bawa rumus keliling ke dunia nyata.",
    colors: ["#5BE3A1", "#318BFF"],
    bimoIntro: "Rumus sudah di tangan! Sekarang kita terbang ke Real World Galaxy untuk menyelesaikan masalah sehari-hari.",
    objectives: [
      "Menerjemahkan soal cerita menjadi informasi diketahui dan ditanya.",
      "Menyelesaikan masalah keliling dalam kehidupan sehari-hari.",
      "Menyelesaikan soal dengan beberapa langkah (putaran, satuan, biaya).",
    ],
    sections: [
      {
        title: "Strategi 4 langkah",
        body: [
          "1. Baca soal, tulis apa yang DIKETAHUI (r atau d? satuannya?).",
          "2. Tulis apa yang DITANYA (keliling? jarak? banyak putaran?).",
          "3. Pilih rumus dan nilai π yang tepat, lalu hitung.",
          "4. Periksa rumus, hitungan, satuan, dan kewajaran — lalu jawab dengan kalimat lengkap sesuai cerita.",
        ],
      },
      {
        title: "Kata kunci soal cerita",
        body: [
          "'Dipagari', 'dililit pita', 'bingkai', 'satu putaran' → yang dicari adalah KELILING.",
          "'Berputar n kali' → jarak = n × keliling.",
          "Perhatikan satuan: 100 cm = 1 m, 1.000 m = 1 km.",
        ],
      },
    ],
    terms: [
      { term: "Diketahui", meaning: "Informasi yang diberikan soal." },
      { term: "Ditanya", meaning: "Hal yang harus dicari." },
      { term: "Konversi satuan", meaning: "Mengubah satuan, misalnya cm ke m." },
    ],
    realLife: [
      { title: "Roda sepeda", text: "Menghitung jarak tempuh dari banyak putaran.", icon: "wheel" },
      { title: "Pagar taman", text: "Menghitung panjang pagar taman bundar.", icon: "garden" },
      { title: "Lintasan lari", text: "Menghitung jarak beberapa putaran.", icon: "track" },
      { title: "Meja bundar", text: "Menghitung panjang hiasan tepi meja.", icon: "table" },
      { title: "Pita kado", text: "Menghitung panjang pita pembungkus.", icon: "ribbon" },
    ],
    examples: [
      {
        question: "Roda sepeda Sinta berjari-jari 35 cm. Berapa keliling roda tersebut?",
        illustration: "wheel:r = 35 cm",
        known: ["r = 35 cm", "π = 22/7 (35 kelipatan 7)"],
        asked: "Keliling roda, K (cm)",
        steps: ["K = 2 × π × r", "K = 2 × 22/7 × 35 cm", "Coret 7: K = 2 × 22 × 5 = 220 cm"],
        answer: "Keliling roda sepeda Sinta 220 cm.",
        reason: "Data r → K = 2 × π × r; 35 = 5 × 7 sehingga π = 22/7.",
        check: ["Rumus: data r → K = 2 × π × r ✓", "Cek balik: 220 ÷ (2 × 22/7) = 35 ✓", "Satuan: cm ✓", "Wajar: d = 70 cm dan 3 × 70 = 210 ≈ 220 ✓"],
        interpret: "Setiap kali roda berputar satu kali, sepeda Sinta maju 220 cm (2,2 m).",
        plan: {
          known: { options: ["r = 35 cm", "d = 35 cm", "Sepeda Sinta baru"], correct: [0] },
          asked: { options: ["Keliling roda K (cm)", "Jarak ke rumah Sinta", "Diameter roda"], correct: 0 },
          tool: { options: ["K = 2 × π × r", "K = π × r", "K = π × d dengan d = 35"], correct: 0 },
          reason: { options: ["Data r; 35 kelipatan 7 → 22/7", "Data r; pakai 3,14 karena ganjil", "Karena roda selalu dikali 2"], correct: 0 },
        },
      },
      {
        question: "Taman berbentuk lingkaran berdiameter 28 m akan dipagari. Berapa panjang pagar yang dibutuhkan?",
        illustration: "garden:d = 28 m",
        known: ["d = 28 m", "π = 22/7 (28 kelipatan 7)"],
        asked: "Panjang pagar = keliling taman, K (m)",
        steps: ["K = π × d", "K = 22/7 × 28 m", "Coret 7: K = 22 × 4 = 88 m"],
        answer: "Panjang pagar yang dibutuhkan 88 m.",
        reason: "Kata 'dipagari' berarti yang dicari keliling; data d → K = π × d; 28 kelipatan 7 → π = 22/7.",
        check: ["Rumus: data d → K = π × d ✓", "Cek balik: 88 ÷ 22/7 = 28 ✓", "Satuan: m ✓", "Wajar: 3 × 28 = 84 ≈ 88 ✓"],
        interpret: "Pagar sepanjang 88 m cukup untuk mengelilingi taman tepat satu kali.",
        plan: {
          known: { options: ["d = 28 m", "r = 28 m", "Taman berisi bunga"], correct: [0] },
          asked: { options: ["Panjang pagar (= keliling) dalam m", "Luas taman", "Jari-jari taman"], correct: 0 },
          tool: { options: ["K = π × d", "K = 2 × π × d", "Luas = π × r × r"], correct: 0 },
          reason: { options: ["'Dipagari' berarti keliling; 28 kelipatan 7", "Pagar menutupi seluruh tanah taman", "Karena 28 bilangan genap"], correct: 0 },
        },
      },
      {
        question: "Lintasan lari berbentuk lingkaran berjari-jari 49 m. Berapa jarak satu putaran?",
        illustration: "track:r = 49 m",
        known: ["r = 49 m", "π = 22/7 (49 kelipatan 7)"],
        asked: "Jarak satu putaran = keliling lintasan, K (m)",
        steps: ["Jarak 1 putaran = keliling.", "K = 2 × 22/7 × 49 m", "Coret 7: K = 2 × 22 × 7 = 308 m"],
        answer: "Jarak satu putaran 308 m.",
        reason: "Satu putaran = keliling; data r → K = 2 × π × r; 49 = 7 × 7 → π = 22/7.",
        check: ["Rumus: data r → K = 2 × π × r ✓", "Cek balik: 308 ÷ (2 × 22/7) = 49 ✓", "Satuan: m ✓", "Wajar: d = 98 m dan 3 × 98 = 294 ≈ 308 ✓"],
        interpret: "Pelari yang berlari satu putaran penuh menempuh 308 m.",
        plan: {
          known: { options: ["r = 49 m", "1 putaran", "d = 49 m"], correct: [0, 1] },
          asked: { options: ["Jarak satu putaran (m)", "Waktu tempuh", "Banyak putaran"], correct: 0 },
          tool: { options: ["K = 2 × π × r", "K = π × r", "Jarak = r × 1"], correct: 0 },
          reason: { options: ["1 putaran = keliling; 49 kelipatan 7", "Karena lintasannya lurus", "Karena 49 bilangan ganjil"], correct: 0 },
        },
      },
      {
        question: "Meja bundar berdiameter 120 cm. Berapa keliling meja?",
        illustration: "table:d = 120 cm",
        known: ["d = 120 cm", "π = 3,14 (120 bukan kelipatan 7)"],
        asked: "Keliling meja, K (cm)",
        steps: ["K = π × d", "K = 3,14 × 120 cm", "K = 376,8 cm"],
        answer: "Keliling meja 376,8 cm.",
        reason: "Data d → K = π × d; 120 bukan kelipatan 7 → π = 3,14.",
        check: ["Rumus: data d → K = π × d ✓", "Cek balik: 376,8 ÷ 3,14 = 120 ✓", "Satuan: cm ✓", "Wajar: 3 × 120 = 360 ≈ 376,8 ✓"],
        interpret: "Dibutuhkan hiasan renda sekitar 377 cm (±3,8 m) untuk menghias seluruh tepi meja.",
        plan: {
          known: { options: ["d = 120 cm", "r = 120 cm", "Meja berkaki 4"], correct: [0] },
          asked: { options: ["Keliling meja K (cm)", "Luas meja", "Tinggi meja"], correct: 0 },
          tool: { options: ["K = π × d", "K = 2 × π × d", "K = π + d"], correct: 0 },
          reason: { options: ["Data d; 120 bukan kelipatan 7 → 3,14", "Data d; 120 kelipatan 7 → 22/7", "Karena mejanya besar"], correct: 0 },
        },
      },
      {
        question: "Roda berdiameter 63 cm berputar 200 kali. Berapa meter jarak tempuhnya?",
        illustration: "wheel:d = 63 cm",
        known: ["d = 63 cm", "Banyak putaran = 200", "π = 22/7 (63 kelipatan 7)"],
        asked: "Jarak tempuh roda (m)",
        steps: ["K = π × d = 22/7 × 63 cm = 22 × 9 = 198 cm", "Jarak = 200 × 198 cm = 39.600 cm", "Ubah satuan: 39.600 cm ÷ 100 = 396 m"],
        answer: "Jarak tempuh roda 396 m.",
        reason: "Cari K dulu (jarak 1 putaran), kalikan dengan banyak putaran, lalu ubah cm → m karena yang ditanya meter.",
        check: ["Rumus: data d → K = π × d, lalu × putaran ✓", "Cek balik: 396 m = 39.600 cm; 39.600 ÷ 200 = 198 ✓", "Satuan: diminta meter → cm dibagi 100 ✓", "Wajar: ±2 m per putaran × 200 ≈ 400 m ✓"],
        interpret: "Setelah 200 putaran, roda sudah menempuh hampir 400 m, tepatnya 396 m.",
        plan: {
          known: { options: ["d = 63 cm", "200 putaran", "r = 63 cm"], correct: [0, 1] },
          asked: { options: ["Jarak tempuh (m)", "Jarak tempuh (cm) saja", "Keliling roda saja"], correct: 0 },
          tool: { options: ["Jarak = n × (π × d), lalu cm → m", "Jarak = n + π × d", "Jarak = π × d ÷ n"], correct: 0 },
          reason: { options: ["1 putaran = K; soal meminta meter", "Karena 200 bilangan bulat", "Karena rodanya kecil"], correct: 0 },
        },
      },
      {
        question: "Pita dililitkan 1 kali mengelilingi kotak kue bundar berdiameter 21 cm, ditambah 10 cm untuk pita. Berapa panjang pita?",
        illustration: "ribbon:d = 21 cm",
        known: ["d = 21 cm", "Tambahan untuk simpul = 10 cm", "π = 22/7 (21 kelipatan 7)"],
        asked: "Panjang pita yang diperlukan (cm)",
        steps: ["K = π × d = 22/7 × 21 cm = 22 × 3 = 66 cm", "Panjang pita = K + tambahan", "Panjang pita = 66 cm + 10 cm = 76 cm"],
        answer: "Panjang pita yang diperlukan 76 cm.",
        reason: "'Dililitkan 1 kali' berarti keliling; lalu ditambah sisa untuk simpul.",
        check: ["Rumus: data d → K = π × d, lalu + tambahan ✓", "Cek: 76 − 10 = 66 = 22/7 × 21 ✓", "Satuan: cm ✓", "Wajar: 3 × 21 = 63, ditambah 10 ≈ 73 ≈ 76 ✓"],
        interpret: "Siapkan pita 76 cm: 66 cm untuk melilit kotak dan 10 cm untuk simpul.",
        plan: {
          known: { options: ["d = 21 cm", "Tambahan 10 cm", "r = 21 cm"], correct: [0, 1] },
          asked: { options: ["Panjang pita (cm)", "Keliling kotak saja", "Luas tutup kotak"], correct: 0 },
          tool: { options: ["Panjang = π × d + 10", "Panjang = π × d − 10", "Panjang = 2 × π × 21 + 10"], correct: 0 },
          reason: { options: ["Lilitan = keliling, ditambah simpul", "Simpul mengurangi panjang", "Karena 21 adalah jari-jari"], correct: 0 },
        },
      },
    ],
    funFact: "Lintasan atletik standar memiliki dua tikungan setengah lingkaran. Pelari di lajur luar mulai lebih depan karena keliling tikungannya lebih panjang!",
    summary: [
      "Pagar, pita, bingkai, satu putaran → cari keliling.",
      "Berputar n kali → jarak = n × K.",
      "Selalu perhatikan satuan dan konversinya.",
      "Jawab dengan kalimat lengkap dan satuan.",
    ],
    activity: "real-world",
    activityTitle: "Aktivitas: Misi Lapangan",
    activityIntro: "Pilih kasus, hitung sendiri, lalu cocokkan jawabanmu. BIMO akan memberi petunjuk bila perlu.",
    meaning: "Soal cerita adalah tempat matematika bertemu kehidupan nyata: membeli pagar, menyiapkan pita kado, atau mengukur jarak lari. Literasi matematis berarti mampu menerjemahkan cerita menjadi hitungan, lalu menafsirkan hasilnya kembali ke cerita.",
    pemantik: "Pak Budi ingin memagari kolam ikan berbentuk lingkaran. Informasi apa saja yang harus ia ketahui sebelum membeli pagar? Tulis daftarmu!",
    table: {
      caption: "Kata kunci soal cerita → yang dicari",
      head: ["Kata kunci", "Yang dicari", "Rumus"],
      rows: [
        ["dipagari / bingkai / dililit", "Keliling", "K = π × d"],
        ["satu putaran", "Jarak = K", "K = 2 × π × r"],
        ["berputar n kali", "Jarak", "n × K"],
        ["biaya per meter", "Biaya", "K × harga"],
      ],
    },
    faded: {
      question: "Roda gerobak berdiameter 70 cm berputar 50 kali. Berapa meter jarak tempuhnya?",
      illustration: "wheel:d = 70 cm",
      known: ["d = 70 cm", "Banyak putaran = 50", "π = 22/7 (70 kelipatan 7)"],
      asked: "Jarak tempuh gerobak (m)",
      plan: "Cari K (jarak 1 putaran) = π × d, ubah ke meter, lalu kalikan 50.",
      steps: [
        { text: "K = 22/7 × 70 cm = ___ cm", blank: { answer: 220 } },
        { text: "K dalam meter = 220 ÷ 100 = ___ m", blank: { answer: 2.2 } },
        { text: "Jarak = 50 × 2,2 m = ___ m", blank: { answer: 110 } },
      ],
      check: ["d → K = π × d, lalu × putaran", "Cek balik: 110 ÷ 50 = 2,2 m = 220 cm", "Diminta meter → cm dibagi 100", "±2 m × 50 ≈ 100 m, wajar"],
      interpret: "Gerobak berpindah 110 m setelah rodanya berputar 50 kali.",
    },
    transfer: "Pada soal pagar, pita, dan lintasan, langkah mana yang selalu sama? Bagaimana strategimu jika soal menanyakan biaya pagar Rp25.000 per meter?",
  },
  {
    id: 7,
    slug: "final-cosmic-mission",
    code: "MISSION 07",
    planet: "Final Cosmic Mission",
    title: "Evaluasi Keseluruhan",
    tagline: "Gerbang terakhir galaksi: buktikan penguasaanmu!",
    colors: ["#FFD76A", "#8D7CFF"],
    bimoIntro: "Penjelajah hebat! Kamu sudah melewati 6 wilayah. Sebelum Final Examination, ayo kita isi ulang ingatan bersama.",
    objectives: [
      "Mengulang seluruh konsep: lingkaran, unsur, π, keliling, dan rumus.",
      "Mengukur kesiapan melalui kuis pemanasan.",
      "Mengikuti Final Examination.",
    ],
    sections: [
      {
        title: "Peta konsep perjalananmu",
        body: [
          "Lingkaran → kumpulan titik berjarak sama ke pusat.",
          "Unsur → pusat, jari-jari, diameter, tali busur, busur, juring, tembereng.",
          "π → K ÷ d ≈ 3,14 ≈ 22/7.",
          "Keliling → panjang garis yang mengelilingi lingkaran; 1 putaran roda = K.",
          "Rumus → K = π × d = 2 × π × r.",
        ],
        illustration: "formula-link",
      },
      {
        title: "Kesalahan yang sering terjadi",
        body: [
          "Tertukar jari-jari dan diameter. Cek: apakah garisnya melewati pusat sampai ke dua sisi?",
          "Lupa mengalikan 2 saat memakai jari-jari.",
          "Salah memilih π sehingga hitungan jadi rumit.",
          "Lupa mengubah satuan (cm ke m).",
        ],
      },
    ],
    terms: [
      { term: "Evaluasi", meaning: "Kegiatan mengukur pemahaman." },
      { term: "Pembahasan", meaning: "Penjelasan jawaban yang benar setelah evaluasi." },
    ],
    realLife: [
      { title: "Semua di sekitarmu", text: "Roda, jam, piring, lintasan — kini kamu bisa menghitung kelilingnya!", icon: "planet" },
    ],
    examples: [
      {
        question: "Soal campuran: Roda berdiameter 42 cm berputar 25 kali. Berapa meter jarak tempuhnya?",
        illustration: "wheel:d = 42 cm",
        known: ["d = 42 cm", "Banyak putaran = 25", "π = 22/7 (42 kelipatan 7)"],
        asked: "Jarak tempuh roda (m)",
        steps: ["K = 22/7 × 42 cm = 22 × 6 = 132 cm", "Jarak = 25 × 132 cm = 3.300 cm", "Ubah satuan: 3.300 cm ÷ 100 = 33 m"],
        answer: "Jarak tempuh 33 m.",
        reason: "Cari K (jarak 1 putaran) dengan π × d, kalikan banyak putaran, lalu ubah cm → m.",
        check: ["Rumus: data d → K = π × d, lalu × putaran ✓", "Cek balik: 33 m = 3.300 cm; 3.300 ÷ 25 = 132 ✓", "Satuan: diminta meter ✓", "Wajar: ±1,3 m × 25 ≈ 33 m ✓"],
        interpret: "Roda menempuh 33 m — sedikit lebih panjang dari lapangan basket (28 m).",
        plan: {
          known: { options: ["d = 42 cm", "25 putaran", "r = 42 cm"], correct: [0, 1] },
          asked: { options: ["Jarak tempuh (m)", "Keliling (cm) saja", "Banyak putaran"], correct: 0 },
          tool: { options: ["Jarak = n × π × d, lalu cm → m", "Jarak = π × d ÷ n", "Jarak = n × 2 × π × 42"], correct: 0 },
          reason: { options: ["1 putaran = K; soal meminta meter", "Karena 25 kelipatan 5", "Karena roda berjari-jari 42"], correct: 0 },
        },
      },
    ],
    funFact: "Dengan rumus keliling yang sama, ilmuwan bisa memperkirakan panjang khatulistiwa Bumi: sekitar 40.000 km!",
    summary: [
      "Kamu sudah menguasai semua bekal untuk Final Examination.",
      "Kerjakan kuis pemanasan, lalu lanjutkan ke evaluasi akhir.",
      "Nilai lulus evaluasi: 70. Kamu bisa mengulang kapan saja.",
    ],
    activity: "final-recap",
    activityTitle: "Aktivitas: Kartu Kilat",
    activityIntro: "Sebelum membalik kartu, jawab dulu dalam hati (atau tulis di kertas), lalu balik untuk mencocokkan.",
    meaning: "Evaluasi bukan sekadar nilai: ini kesempatan memeriksa cara berpikirmu — bagian mana yang sudah kuat (Input, Elaborasi, Output) dan mana yang perlu diperbaiki sebelum ujian akhir.",
    pemantik: "Dari semua misi, kesalahan apa yang paling sering kamu lakukan: tertukar r dan d, lupa dikali 2, atau lupa satuan? Tulis dengan jujur, ya!",
    table: {
      caption: "Peta kesalahan per fase berpikir",
      head: ["Fase", "Contoh kesalahan", "Cara mencegah"],
      rows: [
        ["Input", "r dan d tertukar", "Tulis Diketahui lengkap dengan satuan"],
        ["Elaborasi", "Lupa dikali 2 / pakai rumus luas", "Susun rencana: rumus + alasan"],
        ["Output", "Lupa ubah cm → m", "Cek rumus, hitungan, satuan, kewajaran"],
      ],
    },
    faded: {
      question: "Diameter roda sepeda 56 cm. Berapa meter jarak tempuhnya jika roda berputar 100 kali?",
      illustration: "wheel:d = 56 cm",
      known: ["d = 56 cm", "Banyak putaran = 100", "π = 22/7 (56 kelipatan 7)"],
      asked: "Jarak tempuh sepeda (m)",
      plan: "Cari K = π × d, kalikan 100 putaran, lalu ubah cm → m.",
      steps: [
        { text: "K = 22/7 × 56 cm = ___ cm", blank: { answer: 176 } },
        { text: "Jarak = 100 × 176 cm = 17.600 cm" },
        { text: "17.600 cm ÷ 100 = ___ m", blank: { answer: 176 } },
      ],
      check: ["d → K = π × d, lalu × putaran", "Cek balik: 176 m = 17.600 cm; ÷ 100 = 176 cm", "Diminta meter → cm dibagi 100", "±1,8 m × 100 ≈ 180 m, wajar"],
      interpret: "Setelah rodanya berputar 100 kali, sepeda menempuh 176 m.",
    },
    transfer: "Tuliskan urutan langkah yang akan kamu pakai untuk SEMUA soal keliling di ujian akhir. Apa saja yang kamu periksa di akhir sebelum menjawab?",
  },
];

export function getMission(slug: string): MissionContent | undefined {
  return MISSIONS.find((m) => m.slug === slug);
}
