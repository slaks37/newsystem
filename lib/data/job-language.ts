// Editorial adaptations of O*NET® 31.1 for discovery and coaching, not official job classifications.
import titles from "./occupation-titles-id.json";
import occupations from "./occupations.json";

const originals = new Map(occupations.map((j) => [j.code, j.title]));
const labels: Record<string, string> = titles;
export function jobTitleId(code: string, current: string) {
  return originals.get(code) === current ? (labels[code] ?? current) : current;
}
export const jobTermsId = Object.entries(titles).map(([code, title]) => ({
  url: "/jobs/" + code,
  term: title.toLowerCase(),
}));

const activities: Record<string, [string, string]> = {
  "Guiding, Directing, and Motivating Subordinates": [
    "Mengarahkan dan memotivasi tim",
    "Tugas mana yang belum jelas bagi tim, dan siapa yang perlu mengambil keputusan?",
  ],
  "Coaching and Developing Others": [
    "Membimbing rekan kerja",
    "Keterampilan apa yang perlu dikuasai rekan Anda, dan bagaimana Anda bisa melihat kemajuannya?",
  ],
  "Developing Objectives and Strategies": [
    "Menetapkan sasaran dan strategi",
    "Hasil apa yang ingin Anda capai, kapan, dan dengan sumber daya apa?",
  ],
  "Selling or Influencing Others": [
    "Menjual dan meyakinkan orang lain",
    "Keberatan apa yang sudah Anda dengar langsung dari calon pembeli atau pihak yang perlu diyakinkan?",
  ],
  "Working with Computers": [
    "Menggunakan komputer",
    "Aplikasi apa yang digunakan dan langkah mana yang paling sering menyita waktu?",
  ],
  "Communicating with Supervisors, Peers, or Subordinates": [
    "Berkomunikasi dengan atasan dan rekan kerja",
    "Siapa yang akan menerima informasi ini dan tindakan apa yang Anda harapkan?",
  ],
  "Thinking Creatively": [
    "Berpikir kreatif",
    "Batasan apa yang harus dipatuhi dan pendekatan apa yang sudah Anda coba?",
  ],
  "Communicating with People Outside the Organization": [
    "Berkomunikasi dengan pihak luar",
    "Siapa penerima pesan di luar organisasi dan informasi mana yang boleh dibagikan?",
  ],
  "Establishing and Maintaining Interpersonal Relationships": [
    "Menjalin hubungan kerja",
    "Dengan siapa Anda perlu bekerja sama dan kesepakatan apa yang sudah ada?",
  ],
  "Performing Administrative Activities": [
    "Mengelola administrasi",
    "Dokumen apa yang harus siap, siapa yang memeriksa, dan kapan batas waktunya?",
  ],
  "Scheduling Work and Activities": [
    "Menjadwalkan pekerjaan",
    "Waktu mana yang sudah pasti, dan tugas apa yang harus selesai lebih dulu?",
  ],
  "Drafting, Laying Out, and Specifying Technical Devices, Parts, and Equipment":
    [
      "Menyusun gambar dan spesifikasi teknis",
      "Versi dokumen mana yang berlaku dan siapa yang akan meninjau perubahan?",
    ],
  "Developing and Building Teams": [
    "Membangun tim",
    "Peran apa yang masih kosong atau tumpang tindih di tim?",
  ],
  "Analyzing Data or Information": [
    "Menganalisis data dan informasi",
    "Keputusan apa yang ingin Anda dukung dengan data, dan periode mana yang bisa dibandingkan?",
  ],
  "Getting Information": [
    "Mengumpulkan informasi",
    "Informasi penting apa yang belum tersedia dan siapa sumber yang bisa mengonfirmasinya?",
  ],
  "Making Decisions and Solving Problems": [
    "Mengambil keputusan dan memecahkan masalah",
    "Pilihan apa yang tersedia dan kriteria apa yang paling penting?",
  ],
  "Documenting/Recording Information": [
    "Mendokumentasikan informasi",
    "Catatan mana yang sudah terverifikasi dan bagian mana yang perlu dilengkapi?",
  ],
  "Monitoring and Controlling Resources": [
    "Memantau penggunaan sumber daya",
    "Sumber daya apa yang paling terbatas dan bagaimana pemakaiannya saat ini?",
  ],
  "Monitoring Processes, Materials, or Surroundings": [
    "Memantau proses, bahan, dan lingkungan kerja",
    "Perubahan apa yang sudah tercatat dan kapan pertama kali terlihat?",
  ],
  "Inspecting Equipment, Structures, or Materials": [
    "Memeriksa peralatan, struktur, atau bahan",
    "Catatan pemeriksaan mana yang sudah disahkan dan apa yang belum ditindaklanjuti?",
  ],
  "Coordinating the Work and Activities of Others": [
    "Mengoordinasikan pekerjaan tim",
    "Bagian mana yang masih menunggu tim lain dan siapa yang bertanggung jawab?",
  ],
  "Resolving Conflicts and Negotiating with Others": [
    "Menyelesaikan konflik dan bernegosiasi",
    "Apa yang sudah disepakati dan kepentingan mana yang masih berbeda?",
  ],
  "Staffing Organizational Units": [
    "Merencanakan kebutuhan tenaga kerja",
    "Pekerjaan apa yang belum tertangani dan berapa kapasitas tim saat ini?",
  ],
  "Training and Teaching Others": [
    "Mengajar dan melatih orang lain",
    "Apa yang seharusnya bisa dilakukan peserta setelah latihan dan bagaimana Anda akan menilainya?",
  ],
  "Assisting and Caring for Others": [
    "Mendampingi dan membantu orang lain",
    "Tanpa menyebut identitas pribadi, bantuan apa yang diminta dan siapa yang berwenang menindaklanjuti?",
  ],
  "Performing for or Working Directly with the Public": [
    "Melayani atau tampil di depan publik",
    "Siapa yang akan Anda layani dan pengalaman seperti apa yang mereka harapkan?",
  ],
  "Organizing, Planning, and Prioritizing Work": [
    "Merencanakan dan memprioritaskan pekerjaan",
    "Apa yang harus selesai hari ini dan apa yang bisa ditunda?",
  ],
  "Interpreting the Meaning of Information for Others": [
    "Menjelaskan informasi kepada orang lain",
    "Siapa yang perlu memahami informasi ini dan keputusan apa yang akan mereka buat?",
  ],
  "Evaluating Information to Determine Compliance with Standards": [
    "Memeriksa kesesuaian dengan standar",
    "Standar apa yang dipakai dan bukti apa yang sudah tersedia untuk ditinjau?",
  ],
  "Repairing and Maintaining Mechanical Equipment": [
    "Merawat dan memperbaiki peralatan mekanis",
    "Pekerjaan apa yang sudah tercatat dalam riwayat perawatan dan kapan jadwal tinjauan berikutnya?",
  ],
  "Repairing and Maintaining Electronic Equipment": [
    "Merawat dan memperbaiki peralatan elektronik",
    "Keluhan apa yang tercatat dan siapa penanggung jawab tindak lanjutnya?",
  ],
  "Processing Information": [
    "Mengolah informasi",
    "Dalam format apa data diterima dan seperti apa hasil yang dibutuhkan?",
  ],
  "Estimating the Quantifiable Characteristics of Products, Events, or Information":
    [
      "Memperkirakan jumlah, waktu, atau biaya",
      "Besaran apa yang ingin Anda taksir dan data pembanding apa yang tersedia?",
    ],
  "Operating Vehicles, Mechanized Devices, or Equipment": [
    "Mengoperasikan kendaraan atau peralatan",
    "Jadwal, status ketersediaan, dan catatan serah terima apa yang sudah ada?",
  ],
  "Providing Consultation and Advice to Others": [
    "Memberikan konsultasi dan saran",
    "Keputusan apa yang dihadapi penerima saran dan batasan apa yang sudah diketahui?",
  ],
  "Updating and Using Relevant Knowledge": [
    "Memperbarui dan menerapkan pengetahuan",
    "Apa yang berubah dari pedoman sebelumnya dan siapa yang perlu diberi tahu?",
  ],
  "Identifying Objects, Actions, and Events": [
    "Mengenali objek, tindakan, dan kejadian",
    "Apa yang Anda amati secara langsung dan mana yang masih berupa dugaan?",
  ],
  "Controlling Machines and Processes": [
    "Mengendalikan mesin dan proses",
    "Laporan proses mana yang ingin dirangkum dan siapa yang akan memeriksanya?",
  ],
  "Performing General Physical Activities": [
    "Melakukan pekerjaan fisik",
    "Berapa waktu dan tenaga tim yang tersedia, serta tugas mana yang perlu diprioritaskan?",
  ],
  "Judging the Qualities of Objects, Services, or People": [
    "Menilai mutu barang, layanan, atau kinerja",
    "Kriteria apa yang disepakati dan bukti apa yang akan dipakai untuk menilai hasil?",
  ],
  "Handling and Moving Objects": [
    "Menangani dan memindahkan barang",
    "Barang apa yang perlu dicatat, berapa jumlahnya, dan siapa yang menerima serah terima?",
  ],
};

export function activityName(activity: string) {
  return activities[activity]?.[0] ?? activity;
}
export function activityQuestion(activity?: string) {
  return activity ? activities[activity]?.[1] : undefined;
}
