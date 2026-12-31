import type { Locale } from "@/lib/i18n/locale";
export const levels = ["basic", "intermediate", "expert"] as const;
export type Level = (typeof levels)[number];
export type Outcomes = [string, string, string];
export const levelNames = {
  id: ["Dasar", "Menengah", "Ahli"],
  en: ["Basic", "Intermediate", "Expert"],
};
// Original practice exercises inspired by the WEF skills outlook and Microsoft's New Future of Work report.
export const exercises = [
  [
    "analysis",
    "Berpikir analitis",
    "Analytical thinking",
    "Minta satu klaim penting. Buat tabel bukti pendukung, bukti penyangkal dan data yang bisa mengubah kesimpulan.",
    "Choose one claim. Tabulate evidence for and against it and what could change the conclusion.",
  ],
  [
    "ai",
    "Literasi AI dan data",
    "AI and data literacy",
    "Pilih tiga klaim dari draf AI. Tandai sumber, bagian yang perlu verifikasi manusia dan satu cara mengecek kesalahan data.",
    "Audit three claims in the AI draft. Name sources, where human review matters and one data error check.",
  ],
  [
    "creative",
    "Berpikir kreatif",
    "Creative thinking",
    "Usulkan tiga pendekatan yang memakai sumber daya berbeda. Minta saya memilih satu untuk diuji dalam satu jam.",
    "Offer three approaches using different resources. Ask which I can test in an hour.",
  ],
  [
    "change",
    "Adaptasi",
    "Adaptability",
    "Ubah satu batasan di tengah latihan. Tunggu rencana revisi saya, lalu periksa apa yang perlu dipertahankan atau ditunda.",
    "Change one constraint mid-exercise. Wait for my revised plan and review what to retain or defer.",
  ],
  [
    "people",
    "Kepemimpinan",
    "Leadership",
    "Simulasikan rapat singkat dengan dua prioritas yang bersaing. Minta saya menyampaikan keputusan, alasan dan ruang keberatan.",
    "Role-play a meeting with competing priorities. Ask me to communicate a decision, rationale and room for dissent.",
  ],
  [
    "empathy",
    "Mendengar aktif",
    "Active listening",
    "Mainkan satu pihak yang ragu. Tunggu saya merangkum kebutuhannya, lalu tunjukkan satu detail yang belum saya tangkap.",
    "Play a hesitant stakeholder. Wait for my paraphrase and flag one need I may have missed.",
  ],
  [
    "learning",
    "Belajar mandiri",
    "Learning to learn",
    "Beri tugas kecil tanpa kunci jawaban. Setelah saya mencoba, nilai dengan dua kriteria dan ulangi bagian tersulit.",
    "Set a small task without an answer key. Review my attempt on two criteria and repeat the hardest part.",
  ],
  [
    "systems",
    "Berpikir sistem",
    "Systems thinking",
    "Petakan input, penerima hasil dan satu efek lanjutan yang tidak diinginkan. Tentukan indikator awalnya.",
    "Map inputs, recipients and one unintended downstream effect with an early warning signal.",
  ],
  [
    "digital",
    "Literasi teknologi",
    "Technology literacy",
    "Bandingkan cara manual dan bantuan alat digital. Tentukan batas izin, titik pemeriksaan manusia dan cara kembali ke proses manual.",
    "Compare a manual workflow with a digital tool. Specify permissions, human checkpoints and a manual fallback.",
  ],
  [
    "privacy",
    "Privasi dan keamanan digital",
    "Digital safety",
    "Identifikasi data yang perlu dihapus dari draf, penerima yang berhak dan persetujuan sebelum berbagi. Pakai contoh fiktif.",
    "Identify details to redact, authorized recipients and approvals before sharing. Use fictional details.",
  ],
  [
    "quality",
    "Kendali mutu",
    "Quality control",
    "Buat tiga kriteria penerimaan dan satu contoh yang gagal. Minta saya memperbaikinya lalu uji kembali dengan kriteria semula.",
    "Set three acceptance criteria and one failed example. Ask me to improve it, then recheck using the same criteria.",
  ],
  [
    "capacity",
    "Pengelolaan sumber daya",
    "Resource management",
    "Bandingkan kebutuhan jam kerja dan kapasitas. Batasi pekerjaan berlangsung dan tetapkan satu hal yang bisa ditunda.",
    "Compare workload in hours with capacity. Limit simultaneous work and identify one item to defer.",
  ],
  [
    "sustain",
    "Keberlanjutan",
    "Environmental stewardship",
    "Pilih satu sumber pemborosan. Rencanakan pengukuran awal, perubahan kecil dan pemeriksaan dampak tanpa mengarang angka.",
    "Identify one source of waste. Plan a baseline measurement, a small change and an impact check without inventing data.",
  ],
  [
    "coaching",
    "Pengembangan tim",
    "Talent development",
    "Buat simulasi tugas anonim untuk melatih satu kompetensi, lalu minta peserta menilai hasilnya sendiri sebelum menerima umpan balik.",
    "Design an anonymous task to practice one competency and request self-assessment before feedback.",
  ],
  [
    "reflection",
    "Motivasi dan refleksi diri",
    "Motivation and self-awareness",
    "Minta saya memilih satu kebiasaan yang menghambat tugas ini. Tentukan pemicu, percobaan kecil dan pertanyaan evaluasi setelah satu minggu.",
    "Ask me to pick one habit that gets in the way. Identify its trigger, design a small change and review it in a week.",
  ],
  [
    "service",
    "Orientasi layanan",
    "Service orientation",
    "Simulasikan permintaan pengguna yang sulit dipenuhi. Tunggu respons saya lalu tinjau empati, kejelasan batas dan alternatif yang saya tawarkan.",
    "Simulate a request that is hard to fulfill. Wait for my reply, then review empathy, clarity of limits and the alternatives I offered.",
  ],
] as const;

export function practice(
  locale: Locale,
  level: Level,
  goals: Outcomes,
  skill?: string,
) {
  const index = levels.indexOf(level),
    id = locale === "id";
  const exercise = exercises.find((x) => x[0] === skill);
  const rule = (
    id
      ? [
          "Tunjukkan satu contoh kecil dengan data fiktif yang diberi label. Jelaskan istilah baru saat pertama dipakai. Minta saya mencoba satu langkah dan tunggu sebelum memberi koreksi.",
          "Siapkan draf berdasarkan masukan saya. Untuk setiap bagian penting, tunjukkan sumber, penanggung jawab dan cara mengecek hasil. Minta saya memperbaiki satu bagian yang masih lemah.",
          "Bandingkan dua opsi dengan kriteria yang sama. Uji skenario buruk, cari bukti yang membantah pilihan utama dan jelaskan kapan keputusan berubah. Tetapkan tolok ukur dan siapa yang harus menyetujui.",
        ]
      : [
          "Walk through a small, clearly fictional example. Define new terms once. Ask me to try the first step and wait before giving feedback.",
          "Produce a draft from my inputs. For each key part, give its source, owner and verification check. Ask me to revise one weak point.",
          "Compare two options on identical criteria. Stress-test an adverse scenario, seek disconfirming evidence and state when the decision would change. Set a benchmark and approval owner.",
        ]
  )[index];
  return {
    name: levelNames[locale][index],
    goal: goals[index],
    rule,
    exercise: exercise
      ? exercise[id ? 1 : 2] + " — " + exercise[id ? 3 : 4]
      : "",
  };
}
