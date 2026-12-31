// NewSystem exercises indexed by O*NET transferable skill names. Only the selected skills are sent per role.
const prompts: Record<string, [string, string, string]> = {
  "Management of Financial Resources": [
    "Pengelolaan anggaran",
    "Cocokkan satu pos anggaran dengan bukti dan jelaskan selisih.",
    "Reconcile one budget line with evidence and explain the variance.",
  ],
  "Judgment and Decision Making": [
    "Pengambilan keputusan",
    "Tulis opsi, alasan memilih dan bukti yang akan mengubah keputusan.",
    "Record alternatives, selection criteria and evidence that would change the choice.",
  ],
  "Management of Material Resources": [
    "Pengelolaan bahan",
    "Bandingkan kebutuhan bahan, stok tersedia dan waktu tunggu.",
    "Compare material needs, available stock and wait times.",
  ],
  "Systems Evaluation": [
    "Evaluasi sistem",
    "Bandingkan hasil yang diharapkan dan hasil yang diamati pada satu alur.",
    "Compare expected and observed outcomes for one workflow.",
  ],
  "Systems Analysis": [
    "Analisis sistem",
    "Petakan masukan, keluaran dan pihak yang terpengaruh bila satu aturan berubah.",
    "Map inputs, outputs and affected parties when one rule changes.",
  ],
  Persuasion: [
    "Komunikasi persuasif",
    "Latih penyampaian satu usulan dan tanggapi keberatan dengan bukti.",
    "Pitch one proposal and respond to an objection with evidence.",
  ],
  "Management of Personnel Resources": [
    "Pengelolaan tim",
    "Susun pembagian beban kerja anonim dan identifikasi celah kapasitas.",
    "Draft an anonymous workload allocation and identify capacity gaps.",
  ],
  Coordination: [
    "Koordinasi",
    "Simulasikan serah terima dengan konfirmasi penerimaan dan satu detail yang kurang.",
    "Simulate a handoff with acknowledgment and a missing detail.",
  ],
  "Social Perceptiveness": [
    "Kepekaan sosial",
    "Bedakan pengamatan dan dugaan saat merangkum kekhawatiran lawan bicara.",
    "Distinguish observations from interpretations of a colleague’s concerns.",
  ],
  Negotiation: [
    "Negosiasi",
    "Latih penawaran balik yang menjaga batas kesepakatan kedua pihak.",
    "Practice a counteroffer respecting both parties’ boundaries.",
  ],
  "Complex Problem Solving": [
    "Pemecahan masalah kompleks",
    "Pecah kendala menjadi dua hipotesis dan tentukan bukti pembeda.",
    "Break a constraint into two hypotheses and identify distinguishing evidence.",
  ],
  "Time Management": [
    "Manajemen waktu",
    "Urutkan tiga tugas ketika satu tenggat dimajukan.",
    "Reprioritize three tasks when a deadline moves forward.",
  ],
  "Service Orientation": [
    "Pelayanan",
    "Ringkas kebutuhan pengguna dan sepakati tindak lanjut yang bisa dipenuhi.",
    "Restate user needs and agree on an achievable next step.",
  ],
  "Quality Control Analysis": [
    "Analisis mutu",
    "Susun kriteria penerimaan dan contoh bukti yang belum cukup.",
    "List acceptance criteria and an example of insufficient evidence.",
  ],
  Instructing: [
    "Mengajar",
    "Jelaskan satu konsep dengan analogi lalu periksa pemahaman.",
    "Explain a concept by analogy and check understanding.",
  ],
  "Operations Analysis": [
    "Analisis operasional",
    "Hubungkan satu kebutuhan pengguna dengan hambatan dalam alur kerja.",
    "Connect one user need to a workflow constraint.",
  ],
  "Operations Monitoring": [
    "Pemantauan operasional",
    "Bandingkan laporan dua periode dan tandai status yang perlu konfirmasi.",
    "Compare reports across two periods and flag uncertain status.",
  ],
  Programming: [
    "Pemrograman",
    "Tuliskan cerita pengguna dan dua skenario penerimaan untuk fungsi sederhana.",
    "Write a user story and two acceptance scenarios for a simple feature.",
  ],
  Troubleshooting: [
    "Pemetaan kendala",
    "Buat catatan masalah yang memisahkan gejala, dampak dan asumsi.",
    "Draft an issue report separating symptoms, impact and assumptions.",
  ],
  Installation: [
    "Koordinasi instalasi",
    "Susun formulir persetujuan jadwal dan serah terima administrasi.",
    "Draft an appointment confirmation and administrative handover.",
  ],
  Repairing: [
    "Pencatatan perbaikan",
    "Lengkapi tiket layanan dengan status dan tanggal tinjauan teknisi.",
    "Complete a service ticket with status and technician review date.",
  ],
  "Operation and Control": [
    "Pencatatan operasi",
    "Tinjau kelengkapan catatan pergantian sif tanpa instruksi pengoperasian.",
    "Review shift records for completeness without operating instructions.",
  ],
  "Technology Design": [
    "Perancangan teknologi",
    "Gambarkan kebutuhan pengguna dan batas lingkup fitur.",
    "Outline user needs and feature boundaries.",
  ],
  "Equipment Selection": [
    "Administrasi peralatan",
    "Susun pertanyaan pengadaan tentang garansi dan dukungan pemasok.",
    "Draft procurement questions about warranties and support.",
  ],
  "Equipment Maintenance": [
    "Administrasi pemeliharaan",
    "Rangkum jadwal layanan dan konfirmasi penyedia jasa.",
    "Summarize service schedules and vendor confirmations.",
  ],
};
export const skillLabel = (skill: string) => prompts[skill]?.[0] ?? skill;
export function skillDrill(skill: string, id: boolean) {
  const key = id
    ? Object.keys(prompts).find((v) => skillLabel(v) === skill)
    : skill;
  return key ? prompts[key]?.[id ? 1 : 2] : undefined;
}
