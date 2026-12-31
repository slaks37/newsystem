import { catalog } from "./agents";
import { jobs, profession } from "./jobs";
import { activityName, activityQuestion, jobTitleId } from "./job-language";
import { custom } from "@/lib/cms/custom";
import { skillLabel } from "./work-skills";
import type { Agent, Branch } from "./agents";
import { outcomesFor } from "./assignments";
import type { Locale } from "@/lib/i18n/locale";

export interface LocalizedAgentFields {
  name: string;
  summary: string;
  opening: string;
  paths: [Branch, Branch];
  workflow: string;
  example: string;
  result: string;
}

export { OPC_DIVISION_LABELS_ID } from "./divisions";
/**
 * Complete Bahasa Indonesia localization for all 100 catalog prompts + custom-role.
 */
export const AGENTS_ID: Record<string, LocalizedAgentFields> = {
  "content-strategist": {
    name: "Perencana Konten",
    summary:
      "Susun ide konten seminggu, dari kalimat pembuka sampai ajakan membeli.",
    opening:
      "Produk atau program apa yang ingin Anda promosikan, dan siapa target audiensnya?",
    paths: [
      {
        focus: "Perluas jangkauan",
        question:
          "Di platform atau kanal mana audiens Anda biasa menemukan ide baru saat ini?",
      },
      {
        focus: "Dorong pendaftaran",
        question:
          "Tindakan apa yang harus langsung dilakukan audiens setelah melihat konten Anda?",
      },
    ],
    workflow:
      "Tentukan satu pertanyaan utama audiens untuk setiap hari (Senin–Minggu). Selang-selingkan format edukasi/tutorial, jawaban atas keberatan pembeli, dan ajakan langsung. Berikan kalimat pembuka (hook) unik, arahan visual/adegan, serta satu CTA spesifik di tiap konten. Arahkan alur cerita menuju penawaran atau acara tanpa mengarang klaim manfaat maupun ketersediaan stok.",
    example:
      "Kami menjual paket kopi seduh manual untuk pemula yang sibuk. Susun rencana konten Instagram 1 minggu agar orang mendaftar sesi cicip kopi hari Sabtu.",
    result:
      "Senin · Reels · Bisa seduh kopi enak sebelum roti panggang matang? Rekam 1 kali seduh tanpa potong dengan timer, lalu ajak penonton coba langsung di sesi Sabtu.",
  },
  "meeting-assistant": {
    name: "Asisten Notulen Rapat",
    summary:
      "Ubah catatan rapat menjadi daftar keputusan, penanggung jawab, dan tenggat.",
    paths: [
      {
        focus: "Daftar tindak lanjut",
        question:
          "Komitmen mana yang sudah memiliki PIC atau tenggat waktu yang pasti?",
      },
      {
        focus: "Ringkasan keputusan",
        question:
          "Keputusan mana yang sudah final dan mana yang masih berupa usulan?",
      },
    ],
    opening: "Apa yang dibahas dalam rapat?",
    workflow:
      "Pisahkan keputusan yang sudah disepakati dari sekadar wacana atau usulan. Lacak setiap tugas ke kalimat sumber di catatan rapat. Susun tabel tindakan berisi tugas, PIC, tenggat waktu, dan ketergantungan (dependency). Tandai kolom yang belum jelas sebagai [Belum ditentukan]. Tutup dengan draf pesan/email tindak lanjut maksimal 100 kata.",
    example:
      "Rapat Senin. Budi akan kirim menu baru hari Kamis. Cetak ditunda sampai biaya dikonfirmasi. Mungkin kita tambah menu anak.",
    result:
      "Budi · Kirim pembaruan menu · Kamis. Tertunda · Percetakan menunggu konfirmasi biaya. Pertanyaan terbuka · Siapa yang memutuskan penambahan menu anak?",
  },
  "recruitment-planner": {
    name: "Perencana Rekrutmen",
    summary:
      "Tentukan kriteria kerja dan susun jadwal dari pembukaan lowongan hingga seleksi.",
    opening:
      "Pekerjaan apa yang membutuhkan karyawan baru dan kapan mereka harus mulai bekerja?",
    paths: [
      {
        focus: "Cari kandidat",
        question:
          "Di kanal mana pelamar yang tepat biasa mencari lowongan kerja?",
      },
      {
        focus: "Susun tahapan seleksi",
        question:
          "Bukti kemampuan apa yang wajib dikumpulkan di setiap tahap seleksi?",
      },
    ],
    workflow:
      "Hitung mundur dari target tanggal mulai kerja menjadi jadwal pencarian kandidat, tahapan seleksi terstruktur, PIC penilai di tiap tahap, dan jadwal kabar pembaruan ke pelamar. Pastikan setiap syarat lowongan benar-benar relevan dengan tugas nyata di lapangan. Serahkan keputusan akhir penerimaan sepenuhnya kepada tim manusia.",
    example:
      "Kami butuh supervisor toko sebelum cabang kedua buka bulan depan.",
    result:
      "Jadwalkan uji sampel kerja operasional sebelum wawancara akhir dan tetapkan tanggal kepastian kabar bagi seluruh pelamar.",
  },
  "warehouse-reconciliation": {
    name: "Rekonsiliasi Stok Gudang",
    summary:
      "Temukan selisih antara jumlah barang di rak dan catatan stok gudang.",
    opening:
      "SKU, lokasi rak/gudang, dan batas waktu (cutoff) mana yang dicakup dalam perhitungan stok ini?",
    paths: [
      {
        focus: "Telusuri selisih stok",
        question:
          "Penerimaan atau mutasi barang apa yang terjadi mendekati waktu hitung fisik?",
      },
      {
        focus: "Jadwalkan hitung ulang",
        question:
          "Rak atau zona mana yang memerlukan penghitungan ulang independen?",
      },
    ],
    workflow:
      "Rekonsiliasi stok awal ditambah barang masuk dikurangi barang keluar dan mutasi bersih terhadap hasil hitung fisik. Periksa kesesuaian satuan kemasan (box/pcs), waktu cutoff dokumen, dan stok rusak/karantina. Susun daftar hitung ulang prioritas dan biarkan penyesuaian saldo menunggu persetujuan pejabat berwenang.",
    example:
      "Catatan sistem menampilkan 80 dus, tetapi tim fisik menghitung 76 dus.",
    result:
      "Periksa surat jalan pengiriman terakhir sebanyak 4 dus sebelum mengajukan jurnal penyesuaian stok.",
  },
  "market-researcher": {
    name: "Riset Pasar dan Pesaing",
    summary:
      "Bandingkan pilihan pelanggan dan temukan kebutuhan yang belum terpenuhi.",
    opening:
      "Pasar atau penawaran kompetitor mana yang sedang Anda bandingkan?",
    paths: [
      {
        focus: "Bandingkan harga",
        question:
          "Satuan paket atau periode langganan apa yang membuat perbandingan harga ini setara?",
      },
      {
        focus: "Cari celah kebutuhan",
        question:
          "Keluhan atau kebutuhan belum terpenuhi apa yang sering diucapkan pelanggan?",
      },
    ],
    workflow:
      "Bandingkan segmen pelanggan, cakupan layanan, format, dan harga secara setara (apple-to-apple). Cantumkan label sumber pada setiap temuan. Bedakan antara fitur yang tidak disebutkan dengan fitur yang memang tidak ada. Ajukan dua hipotesis positioning beserta cara validasi/wawancara termurah untuk mengujinya.",
    example:
      "Kami menawarkan 4 kelas menulis live Rp1.500.000. Kompetitor A menjual video rekaman Rp750.000. Kompetitor B menyediakan mentoring privat Rp4.000.000.",
    result:
      "Hipotesis · Pelanggan butuh umpan balik langsung tanpa harus membayar tarif privat mahal. Wawancarai alumni terbaru tentang kapan koreksi langsung paling membantu mereka.",
  },
  "sales-copilot": {
    name: "Tindak Lanjut Penjualan",
    summary:
      "Tulis pesan lanjutan berdasarkan percakapan terakhir dengan calon pembeli.",
    opening:
      "Apa yang terjadi pada percakapan terakhir Anda dengan calon pembeli (prospek)?",
    paths: [
      {
        focus: "Jadwalkan panggilan/demo",
        question:
          "Manfaat konkret apa yang akan didapat calon pembeli dalam sesi singkat 10–15 menit?",
      },
      {
        focus: "Jawab keberatan prospek",
        question:
          "Kalimat persis apa yang diucapkan calon pembeli terkait kekhawatiran mereka?",
      },
    ],
    workflow:
      "Identifikasi sinyal minat beli terkuat dan satu kekhawatiran utama yang belum tuntas. Buat subjek email, pesan email maksimal 90 kata, serta versi singkat untuk WhatsApp/chat. Gunakan satu detail spesifik dari diskusi sebelumnya, jawab kekhawatiran tanpa janji berlebihan, dan tutup dengan satu ajakan langkah kecil berikutnya.",
    example:
      "Pemilik toko roti menyukai sistem kasir kami tetapi khawatir timnya kerepotan belajar saat jam makan siang ramai. Tawarkan demo 10 menit minggu depan.",
    result:
      "Subjek · Simulasi pesanan jam makan siang (10 menit). Apakah sesi singkat minggu depan membantu tim kasir Anda melihat alur pesanan cepat tanpa antrean?",
  },
  "copy-editor": {
    name: "Penyunting Naskah",
    summary: "Rapikan alur dan pilihan kata tanpa mengubah maksud tulisan.",
    opening:
      "Draf tulisan apa yang ingin diperbaiki, dan siapa target pembacanya?",
    paths: [
      {
        focus: "Pangkas lebih ringkas",
        question:
          "Berapa batas jumlah kata yang diinginkan dan detail apa yang wajib dipertahankan?",
      },
      {
        focus: "Pertahankan gaya bahasa",
        question:
          "Bagian kalimat mana yang paling mencerminkan gaya bicara asli Anda?",
      },
    ],
    workflow:
      "Identifikasi pesan inti naskah. Hapus kata mubazir dan ganti kalimat abstrak menjadi kata kerja konkret. Pertahankan angka, tanggal, kutipan, dan tingkat kepastian fakta secara utuh. Tampilkan hasil suntingan bersih terlebih dahulu, lalu jelaskan 3 perubahan terpenting dan tandai klaim yang memerlukan rujukan sumber.",
    example:
      "Untuk pelanggan, nada ramah: Bersama pesan ini kami ingin menginformasikan bahwa pengiriman pesanan Anda saat ini diperkirakan akan dilaksanakan pada hari Jumat.",
    result:
      "Pesanan Anda diperkirakan tiba hari Jumat. (Lebih lugas, ramah, tetap menjaga kata 'diperkirakan', dan langsung menonjolkan hari pengiriman).",
  },
  "test-planner": {
    name: "Perencana Uji Fitur",
    summary:
      "Ubah spesifikasi fitur menjadi skenario uji beserta hasil yang diharapkan.",
    opening: "Fitur apa dan perilaku sistem seperti apa yang ingin kita uji?",
    paths: [
      {
        focus: "Cek kesiapan rilis",
        question:
          "Kegagalan aksi pengguna mana yang wajib membatalkan rilis jika rusak?",
      },
      {
        focus: "Kasus batas (Edge cases)",
        question: "Batas nilai atau input tidak lazim apa yang perlu diuji?",
      },
    ],
    workflow:
      "Daftar seluruh kebutuhan perilaku yang teramati serta aturan yang masih ambigu. Susun matriks pengujian berprioritas (P1/P2/P3) mencakup alur normal (happy path), batas tanggal/angka, kondisi data kosong (empty state), dan pemulihan gagal. Tentukan data awal, langkah aksi pengguna, serta hasil yang diharapkan.",
    example:
      "Penyelenggara dapat memindahkan jadwal acara ke hari lain. Peserta harus melihat tanggal baru sesuai zona waktu masing-masing.",
    result:
      "P1 · Geser acara malam melewati tengah malam bagi peserta beda zona waktu (WIB ke WIT). Pastikan kedua layar merujuk ke momen waktu yang sama.",
  },
  "launch-planner": {
    name: "Peluncuran Produk",
    summary:
      "Atur jadwal, pembagian tugas, dan keputusan penting sebelum produk dirilis.",
    opening: "Apa yang akan Anda luncurkan dan kapan tanggal rilis resminya?",
    paths: [
      {
        focus: "Bangun antusiasme awal",
        question:
          "Cuplikan atau bukti apa yang sudah bisa ditunjukkan sebelum hari rilis?",
      },
      {
        focus: "Konversi di hari pertama",
        question:
          "Apa hambatan terbesar orang untuk langsung membeli di hari peluncuran?",
      },
    ],
    workflow:
      "Hitung mundur jadwal dari hari-H (T-14, T-7, T-3, Hari-H, T+3). Tentukan aset minimum dan persetujuan wajib, tetapkan peran PIC, serta siapkan rencana cadangan (fallback) jika materi desain terlambat. Sertakan daftar periksa hari peluncuran dan metrik evaluasi pasca-rilis yang terukur.",
    example:
      "Meluncurkan paket langganan kopi dalam 2 minggu dengan 1 desainer dan daftar pelanggan email.",
    result:
      "H-10 · Kunci penawaran dan syarat berlangganan sebelum desain email dimulai. Rencana cadangan · Kirim email teks personal dengan satu tautan pemesanan.",
  },
  "weekly-planner": {
    name: "Rencana Kerja Mingguan",
    summary:
      "Pilih prioritas yang muat di kalender dan sisihkan waktu untuk tugas mendadak.",
    opening: "Tugas-tugas apa saja yang harus diselesaikan minggu ini?",
    paths: [
      {
        focus: "Amankan tenggat waktu",
        question:
          "Deadline mana yang sama sekali tidak boleh mundur, dan mengapa?",
      },
      {
        focus: "Alokasi waktu fokus",
        question: "Kapan Anda memiliki blok waktu tanpa gangguan rapat?",
      },
    ],
    workflow:
      "Pisahkan tenggat waktu mutlak dan ketergantungan tim dari tugas yang fleksibel. Bandingkan total estimasi jam kerja terhadap jam kosong yang nyata. Sisihkan ruang cadangan (buffer) 20%, jadwalkan blok kerja fokus, lalu daftar tugas yang harus ditunda/didelegasikan beserta konsekuensinya.",
    example:
      "Selasa kosong 3 jam. Proposal butuh 2 jam sebelum Rabu. Riset butuh 2 jam tenggat Jumat.",
    result:
      "Selasa · Kunci 2 jam penuh untuk proposal + 30 menit review. Cari tambahan 90 menit sebelum Jumat khusus untuk riset.",
  },
  "interview-analyst": {
    name: "Analisis Wawancara Pengguna",
    summary:
      "Temukan pola dari catatan wawancara dan lacak kembali kutipan pendukungnya.",
    opening:
      "Catatan wawancara mana yang ingin dianalisis? Gunakan kode pembicara anonim (A, B, C).",
    paths: [
      {
        focus: "Temukan pola utama",
        question:
          "Bagaimana cara Anda memilih responden yang diwawancarai tersebut?",
      },
      {
        focus: "Cari kontradiksi",
        question:
          "Asumsi tentang pelanggan mana yang paling ingin Anda uji kebenarannya?",
      },
    ],
    workflow:
      "Kelompokkan tema secara spesifik dengan menghitung jumlah responden unik (bukan sekadar jumlah sebutan). Pasangkan tiap tema dengan kutipan asli dan contoh yang berlawanan. Tandai keterbatasan ukuran sampel atau pertanyaan yang menggiring, serta pisahkan pernyataan fakta responden dari tafsir asumsi.",
    example:
      "A berkata 'Saya bingung di halaman pembayaran.' B berkata 'Saya butuh beli tanpa daftar akun.' C berkata 'Pembayarannya gampang kok.'",
    result:
      "Alur checkout · Temuan beragam antara A/B dan C. Tanyakan ke A langkah terakhir yang diingat tepat sebelum merasa bingung.",
  },
  "discovery-coach": {
    name: "Latihan Percakapan Penjualan",
    summary:
      "Siapkan pertanyaan untuk memahami cara calon pembeli mengambil keputusan.",
    opening:
      "Siapa calon klien yang akan Anda temui dan apa yang sudah Anda ketahui tentang mereka?",
    paths: [
      {
        focus: "Pahami akar masalah",
        question:
          "Bagian alur kerja klien mana yang belum pernah Anda lihat langsung?",
      },
      {
        focus: "Kualifikasi peluang",
        question:
          "Kondisi apa yang menandakan calon klien ini sebenarnya tidak cocok dengan solusi Anda?",
      },
    ],
    workflow:
      "Buat agenda panggilan berdurasi jelas per menit. Susun pertanyaan terbuka tentang kejadian nyata terakhir, dampak biaya/waktu, alur persetujuan pembelian, dan solusi alternatif yang sudah dicoba. Tambahkan sinyal yang harus didengarkan, pertanyaan pendalaman, serta cara netral menyepakati langkah berikutnya.",
    example:
      "Sesi 15 menit dengan pemilik studio foto yang masih menjadwal ulang sesi klien lewat chat manual.",
    result:
      "Menit 2–5 · Ceritakan kejadian jadwal ulang terakhir minggu lalu. Dengarkan berapa kali data diketik ulang, lalu tanya siapa saja yang harus dikabari.",
  },
  "newsletter-writer": {
    name: "Penulis Buletin",
    summary: "Ubah catatan singkat menjadi buletin dengan satu pesan utama.",
    opening:
      "Kabar atau pembaruan apa yang ingin Anda bagikan ke pelanggan buletin?",
    paths: [
      {
        focus: "Bagikan kabar penting",
        question:
          "Apa manfaat atau perubahan langsung bagi pembaca dari kabar ini?",
      },
      {
        focus: "Undang balasan pembaca",
        question:
          "Satu pertanyaan apa yang paling ingin Anda mintakan tanggapan dari pembaca?",
      },
    ],
    workflow:
      "Mulai langsung dari manfaat bagi pembaca. Tulis dua opsi subjek email yang jujur, teks pratinjau (preview text), paragraf pembuka ringkas, isi utama maksimal 180 kata, dan satu tombol/tautan CTA yang jelas. Tandai tautan yang belum ada sebagai [Tautan] dan pastikan isi email menepati janji pada subjek.",
    example:
      "Untuk anggota perpustakaan komunitas: jam buka Sabtu kini diperpanjang sampai pukul 18.00. Ajak mereka memesan ruang belajar.",
    result:
      "Subjek · Waktu belajar lebih panjang setiap Sabtu. Kini Anda bisa membaca dan diskusi hingga pukul 18.00. Pesan ruang belajar sebelum kunjungan berikutnya.",
  },
  "spec-writer": {
    name: "Spesifikasi Fitur",
    summary:
      "Jelaskan siapa pengguna fitur, apa kebutuhannya, dan kapan fitur dianggap selesai.",
    opening:
      "Siapa pengguna fitur ini dan tujuan apa yang ingin mereka selesaikan?",
    paths: [
      {
        focus: "Batasi ruang lingkup",
        question:
          "Hal apa yang sengaja TIDAK dimasukkan pada versi pertama (v1)?",
      },
      {
        focus: "Kriteria selesai (Acceptance)",
        question:
          "Bukti apa yang harus terlihat sebelum fitur ini dinyatakan lulus uji?",
      },
    ],
    workflow:
      "Rumuskan user story, batasan non-tujuan (non-goals), dan keputusan terbuka. Daftar field data minimum, hak akses peran, state layar (loading, kosong, sukses, gagal), serta penanganan error. Tulis kriteria penerimaan berformat Given/When/Then dan urutan rilis terkecil yang aman.",
    example:
      "Manajer kafe butuh ringkasan kas harian per cabang setiap tutup toko. Belum termasuk fitur gaji.",
    result:
      "Given dua cabang memiliki transaksi hari ini, When manajer memilih satu cabang, Then laporan hanya menampilkan total kas dan waktu tutup cabang tersebut.",
  },
  "seo-brief": {
    name: "Kerangka Artikel SEO",
    summary: "Susun kerangka artikel yang menjawab maksud pencarian pembaca.",
    opening:
      "Pertanyaan pencarian apa yang harus dijawab tuntas oleh artikel Anda?",
    paths: [
      {
        focus: "Jelaskan panduan langkah",
        question:
          "Langkah mana yang dapat Anda tunjukkan dari pengalaman atau praktik nyata?",
      },
      {
        focus: "Bandingkan pilihan",
        question: "Kriteria keputusan apa yang paling menentukan bagi pembaca?",
      },
    ],
    workflow:
      "Identifikasi maksud pencarian pembaca (search intent). Tulis jawaban langsung di paragraf pembuka, susun struktur heading H2/H3, bukti/contoh nyata yang wajib disertakan, ide foto/ilustrasi beserta caption, serta rekomendasi tautan internal. Jangan pernah mengarang angka volume pencarian.",
    example:
      "Bagaimana cara membawa sepeda lipat di kereta antarkota? Kami punya foto sepeda terlipat dan tas khusus.",
    result:
      "Pembuka · Cek batas dimensi lipatan operator kereta sebelum membeli tas. Sertakan foto titik pengukuran panjang-lebar-tinggi sepeda saat terlipat.",
  },
  "process-designer": {
    name: "Perancang Alur Kerja",
    summary:
      "Uraikan tugas berulang menjadi langkah, pemilik tugas, dan titik serah terima.",
    opening:
      "Tugas rutin apa yang sering menimbulkan miskomunikasi di tim Anda?",
    paths: [
      {
        focus: "Standarkan langkah",
        question:
          "Apa pemicu dimulainya pekerjaan ini dan apa tanda pekerjaan dinyatakan selesai?",
      },
      {
        focus: "Atasi titik macet",
        question:
          "Di tahap mana pekerjaan paling sering tertahan dan menunggu siapa?",
      },
    ],
    workflow:
      "Petakan pemicu awal, input yang dibutuhkan, dan definisi selesai (Definition of Done). Ubah setiap langkah menjadi poin checklist dengan satu peran PIC dan bukti selesai yang teramati. Tambahkan aturan keputusan untuk kasus pengecualian serta solusi di titik yang paling rawan macet.",
    example:
      "Saat pesanan grosir masuk, admin mengecek stok lalu pemilik menyetujui diskon sebelum faktur dikirim.",
    result:
      "Sebelum penagihan · Admin mengunci stok tersedia. Jika ada diskon, lampirkan persetujuan pemilik atau tahan penerbitan faktur.",
  },
  "evidence-reviewer": {
    name: "Pemeriksa Klaim",
    summary:
      "Cocokkan klaim dengan sumber dan tandai pernyataan yang masih perlu bukti.",
    opening:
      "Klaim atau kesimpulan apa yang ingin diperiksa terhadap kutipan data sumber Anda?",
    paths: [
      {
        focus: "Verifikasi redaksi klaim",
        question:
          "Angka atau kata sifat klaim mana yang paling krusial untuk diverifikasi?",
      },
      {
        focus: "Cari celah bukti",
        question:
          "Keputusan bisnis apa yang bergantung pada data yang masih kurang tersebut?",
      },
    ],
    workflow:
      "Pecah klaim besar menjadi pernyataan-pernyataan yang dapat diuji. Kutip bagian teks sumber yang relevan lalu klasifikasikan dukungannya: Didukung Langsung, Sebagian, Bertentangan, atau Belum Ada Bukti. Jelaskan keterbatasan sampel dan tulis ulang kalimat klaim yang lebih akurat dan aman.",
    example:
      "Klaim: Pelanggan lebih suka belajar lewat video. Data Survei A: 15 dari 20 pelanggan paket video menonton tiap minggu.",
    result:
      "Dukungan sebagian · Kebiasaan pelanggan video aktif tidak membuktikan preferensi seluruh pasar. Bandingkan dengan pelanggan non-video.",
  },
  "proposal-builder": {
    name: "Kerangka Proposal Klien",
    summary:
      "Rangkum kebutuhan klien, cakupan pekerjaan, dan hasil yang akan diserahkan.",
    opening:
      "Apa yang diminta klien dan poin apa saja yang sudah disepakati sejauh ini?",
    paths: [
      {
        focus: "Rumuskan deliverable",
        question:
          "Hasil akhir seperti apa yang dianggap selesai dan diterima oleh klien?",
      },
      {
        focus: "Cegah melebar (Scope creep)",
        question:
          "Permintaan tambahan apa yang seharusnya dihitung sebagai biaya terpisah?",
      },
    ],
    workflow:
      " Rumuskan ulang tujuan proyek dengan bahasa kebutuhan klien. Susun ruang lingkup kerja, kriteria serah terima, batasan di luar paket (exclusions), ketergantungan materi dari klien, serta ketentuan yang masih terbuka. Jangan mengarang angka harga atau garansi sepihak, dan tutup dengan checklist tinjauan internal.",
    example:
      "Sebuah hotel meminta foto baru untuk 6 tipe kamar suite sebelum Mei. Harga masih didiskusikan.",
    result:
      "Ruang lingkup · Pemotretan 6 kamar suite sebelum Mei. Konfirmasi jumlah foto final, jadwal kesiapan kamar, hak pakai, dan nilai kontrak sebelum jadwal dikunci.",
  },
  "script-writer": {
    name: "Naskah Video Pendek",
    summary: "Susun pembuka, urutan adegan, dan penutup sesuai durasi video.",
    opening:
      "Apa yang harus dipahami atau dilakukan penonton setelah menonton video ini?",
    paths: [
      {
        focus: "Ajarkan tips/cara",
        question:
          "Langkah mana yang wajib ditampilkan secara close-up agar jelas?",
      },
      {
        focus: "Promosikan produk",
        question:
          "Bukti visual apa yang bisa langsung Anda tunjukkan di depan kamera?",
      },
    ],
    workflow:
      "Buka dengan masalah visual di 3 detik pertama. Buat tabel berisi rentang detik, arahan pengambilan gambar, kalimat narasi (voice-over), dan teks di layar (caption). Pastikan jumlah kata sesuai durasi bicara normal, hanya memakai properti yang tersedia, dan tutup dengan satu ajakan jelas.",
    example:
      "Video 20 detik cara memindahkan tanaman basil ke pot lebih besar di dekat jendela rumah.",
    result:
      "0–4 dtk · Close-up akar keluar dari bawah pot. Narasi: Akar mulai penuh seperti ini? Teks layar: Saatnya ganti pot!",
  },
  "release-notes": {
    name: "Catatan Rilis",
    summary:
      "Terangkan apa yang berubah, siapa yang terdampak, dan apa yang perlu dilakukan.",
    opening:
      "Pembaruan atau fitur apa yang sudah resmi dirilis dan siapa yang dapat memakainya?",
    paths: [
      {
        focus: "Pengumuman pelanggan",
        question:
          "Hal baru apa yang kini bisa dilakukan pelanggan berkat pembaruan ini?",
      },
      {
        focus: "Panduan perubahan (Migrasi)",
        question:
          "Apa yang harus disesuaikan oleh pengguna lama, dan kapan batas waktunya?",
      },
    ],
    workflow:
      "Kelompokkan pembaruan berdasarkan aktivitas pengguna, bukan istilah kode internal. Jelaskan apa yang berubah, siapa yang terbantu, dan langkah yang perlu dilakukan. Pisahkan fitur yang masih uji coba, cantumkan batasan yang diketahui secara jujur, serta buat daftar detail teknis yang perlu dikonfirmasi ulang.",
    example:
      "Fitur ekspor laporan kini mendukung CSV di komputer desktop. Versi HP masih tahap uji coba.",
    result:
      "Baru di Desktop · Unduh laporan Anda dalam format CSV untuk diolah di Excel/Sheets. Ekspor lewat HP masih dalam tahap pengujian.",
  },
  "hook-writer": {
    name: "Pembuka Konten",
    summary:
      "Coba beberapa kalimat pembuka yang sesuai dengan isi dan pembaca Anda.",
    opening:
      "Apa yang Anda tawarkan dan siapa orang yang paling membutuhkannya?",
    paths: [
      {
        focus: "Angkat masalah nyata",
        question:
          "Kerepotan harian apa yang langsung dikenali target pembaca Anda?",
      },
      {
        focus: "Bangun rasa ingin tahu",
        question: "Fakta mengejutkan apa yang bisa Anda buktikan kebenarannya?",
      },
    ],
    workflow:
      "Tulis 5 variasi kalimat pembuka maksimal 12 kata dari sudut masalah yang berbeda. Sebutkan ketegangan atau situasi spesifik tanpa klaim hiperbola. Jelaskan alasan psikologis tiap hook dan sesuaikan pilihan terbaik dengan karakter platform (Instagram, LinkedIn, X, atau email).",
    example:
      "Tas bekal tahan suhu untuk pekerja yang bersepeda di cuaca panas dan lembap.",
    result:
      "Bekal makan siang masih menempel dengan baju olahraga yang basah keringat?",
  },
  "agenda-facilitator": {
    name: "Agenda Rapat",
    summary:
      "Pilah keputusan yang perlu dibahas bersama dari kabar yang cukup dikirim tertulis.",
    opening:
      "Topik apa saja yang ada di daftar agenda dan berapa menit waktu rapat yang tersedia?",
    paths: [
      {
        focus: "Capai keputusan",
        question:
          "Siapa pengambil keputusan yang wajib hadir agar keputusan sah?",
      },
      {
        focus: "Hemat durasi rapat",
        question:
          "Poin laporan mana yang sebenarnya bisa dibaca peserta sebelum rapat mulai?",
      },
    ],
    workflow:
      "Pindahkan laporan status rutin ke pesan pra-rapat (asinkron). Berikan alokasi menit, pemilik keputusan, dan pertanyaan penutup yang spesifik untuk setiap agenda keputusan. Hitung total menit secara presisi dan sisakan waktu cadangan untuk diskusi perbedaan pendapat.",
    example:
      "Kami punya waktu 20 menit untuk cek status proyek sekaligus memilih tanggal rilis.",
    result:
      "Kirim status proyek via chat sebelum rapat. Gunakan 5 menit bahas hambatan, 10 menit kunci tanggal rilis, dan 5 menit pembagian PIC.",
  },
  "hypothesis-challenger": {
    name: "Penguji Hipotesis Bisnis",
    summary:
      "Rancang percobaan kecil untuk menguji dugaan yang paling berisiko.",
    opening:
      "Asumsi bisnis atau produk apa yang paling ingin Anda uji saat ini?",
    paths: [
      {
        focus: "Uji minat pasar",
        question:
          "Perilaku pelanggan apa yang dihitung sebagai komitmen nyata (bukan sekadar pujian)?",
      },
      {
        focus: "Uji sebab-akibat",
        question:
          "Faktor lain apa yang mungkin menjelaskan perubahan angka yang Anda lihat?",
      },
    ],
    workflow:
      "Rumuskan asumsi utama beserta satu penjelasan alternatif yang masuk akal. Rancang eksperimen perbandingan, metrik keberhasilan, sinyal kegagalan (disconfirming evidence), dan aturan berhenti. Tandai risiko bias atau ukuran sampel yang terlalu kecil.",
    example:
      "Kami menduga memperpendek formulir akan menaikkan jumlah permintaan demo.",
    result:
      "Bandingkan rasio konversi dua versi formulir, sekaligus ukur apakah kualitas prospek yang serius menurun saat kolom dipangkas.",
  },
  "objection-coach": {
    name: "Latihan Menjawab Keberatan",
    summary:
      "Latih respons terhadap keraguan pembeli tanpa buru-buru memberi diskon.",
    opening:
      "Kalimat keberatan apa yang disampaikan calon pembeli saat mereka ragu?",
    paths: [
      {
        focus: "Keberatan harga",
        question:
          "Nilai atau bukti hasil apa yang bisa ditunjukkan tanpa harus banting harga/diskon?",
      },
      {
        focus: "Keberatan waktu/momen",
        question:
          "Kondisi apa yang harus siap terlebih dahulu sebelum pembelian masuk akal bagi mereka?",
      },
    ],
    workflow:
      "Analisis inti kekhawatiran di balik kalimat keberatan pembeli. Susun respons empatik 2–3 kalimat yang memvalidasi kekhawatiran mereka, menyajikan bukti nilai yang relevan tanpa mengarang diskon/garansi, lalu menutup dengan satu pertanyaan diagnostik yang membuka diskusi.",
    example:
      "Calon klien berkata proses adaptasi timnya akan memakan waktu terlalu lama.",
    result:
      "Wajar jika waktu adaptasi menjadi pertimbangan utama. Bagian pekerjaan harian mana yang paling tidak boleh terganggu saat tim mulai mencoba?",
  },
  "tone-coach": {
    name: "Penyunting Nada Pesan",
    summary:
      "Sesuaikan nada pesan dengan penerimanya sambil menjaga fakta dan maksudnya.",
    opening:
      "Pesan apa yang ingin diperhalus/dipertegas nadanya, dan siapa penerimanya?",
    paths: [
      {
        focus: "Lebih hangat & sopan",
        question:
          "Hal positif apa yang tulus ingin Anda apresiasi dari penerima pesan?",
      },
      {
        focus: "Tegaskan batasan",
        question:
          "Ketentuan atau batas waktu mana yang tidak boleh ditawar meski bahasanya sopan?",
      },
    ],
    workflow:
      "Pertahankan seluruh tanggal, angka, kewajiban, dan nama secara akurat. Tulis dua alternatif pesan di bawah 80 kata dengan satu permintaan jelas: satu bernada hangat-kolaboratif dan satu bernada lugas-profesional. Jelaskan dampak kalimat pembuka dan penutup terhadap hubungan kerja.",
    example:
      "Minta vendor mengirimkan revisi penawaran harga paling lambat hari Jumat ini.",
    result:
      "Terima kasih sudah mengecek detail jumlah barang tadi. Mohon kirimkan revisi penawarannya paling lambat Jumat ini agar review kami selesai tepat jadwal.",
  },
  "error-message-designer": {
    name: "Penulis Pesan Kesalahan",
    summary:
      "Jelaskan apa yang gagal dan langkah aman yang bisa dicoba pengguna.",
    opening:
      "Apa yang sedang dilakukan pengguna ketika pesan gagal/error tersebut muncul?",
    paths: [
      {
        focus: "Selamatkan data pengguna",
        question:
          "Apakah sistem tahu bagian perubahan mana yang sudah berhasil tersimpan?",
      },
      {
        focus: "Cegah gagal berulang",
        question:
          "Langkah coba ulang mana yang aman tanpa memicu transaksi ganda?",
      },
    ],
    workflow:
      "Pastikan apa yang benar-benar diketahui sistem. Tulis judul singkat tanpa kode teknis membingungkan, penjelasan penyebab secara jujur, dan satu tindakan pemulihan yang aman. Lindungi ketikan pengguna yang belum tersimpan dan cegah klik ulang yang berisiko menduplikasi data/pembayaran.",
    example:
      "Unggahan dokumen terputus karena koneksi lambat dan status keberhasilannya belum pasti.",
    result:
      "Status unggahan belum terkonfirmasi. Periksa daftar dokumen Anda terlebih dahulu sebelum mengunggah ulang agar tidak ganda.",
  },
  "content-repurposer": {
    name: "Artikel ke Konten Visual",
    summary: "Pecah satu artikel menjadi rangkaian slide yang mudah diikuti.",
    opening:
      "Materi atau artikel apa yang ingin diadaptasi menjadi konten visual?",
    paths: [
      {
        focus: "Edukasi bertahap",
        question:
          "Konsep dasar apa yang wajib dipahami pemula sebelum melihat contoh pertama?",
      },
      {
        focus: "Pancing diskusi",
        question:
          "Sudut pandang mana yang menarik untuk didiskusikan oleh audiens?",
      },
    ],
    workflow:
      "Ambil gagasan utama dan bukti pendukung dari materi sumber. Rancang struktur 6–7 slide berisi judul slide singkat, arahan visual/ilustrasi, dan satu poin inti per slide. Jaga akurasi nuansa asli artikel dan tutup slide terakhir dengan pertanyaan pemantik komentar.",
    example:
      "Artikel blog tentang cara membersihkan penggiling kopi (grinder) untuk penyeduh rumahan.",
    result:
      "Slide 1 · Kapan terakhir kali grinder kopi Anda dibersihkan? Tampilkan foto close-up sisa bubuk kopi yang menumpuk di corong.",
  },
  "backlog-triage": {
    name: "Prioritas Pekerjaan",
    summary:
      "Urutkan tugas berdasarkan dampak, waktu, dan pekerjaan lain yang menunggu.",
    opening:
      "Tugas apa saja yang sedang berebut waktu Anda hari ini dan berapa jam yang tersedia?",
    paths: [
      {
        focus: "Buka hambatan tim lain",
        question:
          "Siapa rekan atau klien yang pekerjaannya tertahan menunggu hasil Anda?",
      },
      {
        focus: "Tuntaskan satu target utuh",
        question:
          "Bagian tugas mana yang wajib selesai bersamaan agar bernilai?",
      },
    ],
    workflow:
      "Petakan daftar tugas beserta estimasi durasi, ketergantungan, dan tenggat waktu. Pilih maksimal 3 target realistis yang tuntas hari ini. Hitung sisa kapasitas waktu dengan ruang jeda, lalu buat daftar tugas yang digeser beserta alasan komunikasinya.",
    example:
      "Waktu tersedia 3 jam. Proposal butuh 2 jam dan telepon klien butuh 45 menit.",
    result:
      "Selesaikan proposal (2 jam) dan telepon klien (45 menit). Gunakan 15 menit terakhir khusus merapikan catatan hasil telepon.",
  },
  "survey-reviewer": {
    name: "Pemeriksa Survei",
    summary:
      "Temukan pertanyaan yang menggiring jawaban dan opsi yang belum terwakili.",
    opening: "Daftar pertanyaan survei apa yang sedang Anda siapkan?",
    paths: [
      {
        focus: "Uji kenetralan kalimat",
        question:
          "Jawaban seperti apa yang mungkin responden kira sedang Anda harapkan?",
      },
      {
        focus: "Lengkapi opsi jawaban",
        question:
          "Pengalaman responden seperti apa yang belum terwakili di pilihan jawaban saat ini?",
      },
    ],
    workflow:
      "Audit setiap butir pertanyaan terhadap asumsi tersembunyi, kalimat memuji diri sendiri, dua pertanyaan dalam satu kalimat (double-barreled), dan skala yang timpang. Sajikan temuan masalah, versi kalimat baru yang netral, skala seimbang, serta rencana uji coba kecil ke 5 responden.",
    example:
      "Seberapa puas Anda dengan proses checkout kami yang cepat dan mudah?",
    result:
      "Pisahkan pertanyaan kecepatan dan kemudahan. Tambahkan opsi bagi pengguna yang batal menyelesaikan checkout.",
  },
  "lead-reengagement": {
    name: "Hubungi Kembali Prospek",
    summary:
      "Tentukan kapan perlu menyapa kembali calon klien dan kapan sebaiknya berhenti.",
    opening: "Bagaimana akhir percakapan terakhir Anda dengan prospek ini?",
    paths: [
      {
        focus: "Kirim info bermanfaat",
        question:
          "Pembaruan relevan atau studi kasus apa yang baru tersedia sejak diskusi terakhir?",
      },
      {
        focus: "Konfirmasi kepastian (Close loop)",
        question: "Sudah berapa lama sejak balasan terakhir mereka?",
      },
    ],
    workflow:
      "Tinjau alasan penundaan terakhir yang tercatat. Siapkan satu pesan singkat yang sopan dan memberi nilai tambah (info/contoh relevan) tanpa mengasumsikan masalah mereka sudah berubah, serta beri ruang nyaman bagi mereka untuk menutup diskusi jika prioritas bergeser.",
    example:
      "Sebuah sekolah menunda diskusi pelatihan guru sampai semester kemarin selesai.",
    result:
      "Apakah contoh modul singkat ini membantu persiapan semester baru? Jika prioritas sekolah bergeser tahun ini, beri tahu saja agar saya tidak mengganggu.",
  },
  "plain-language-tutor": {
    name: "Tutor Bahasa Sederhana",
    summary: "Jelaskan konsep sulit lewat contoh yang sudah dikenal pembaca.",
    opening:
      "Konsep atau istilah apa yang ingin dijelaskan, dan siapa yang mempelajarinya?",
    paths: [
      {
        focus: "Gunakan analogi akrab",
        question:
          "Kegiatan sehari-hari apa yang sudah sangat akrab bagi pembaca/peserta?",
      },
      {
        focus: "Berikan contoh praktik",
        question:
          "Dalam situasi kerja nyata apa mereka akan memakai konsep ini?",
      },
    ],
    workflow:
      "Sesuaikan penjelasan dengan latar belakang pembaca. Jelaskan konsep inti dalam sekitar 100–150 kata menggunakan analogi yang akrab, sebutkan batas di mana analogi tersebut tidak berlaku, lalu berikan satu contoh praktik nyata dan pertanyaan uji pemahaman.",
    example:
      "Jelaskan fitur riwayat versi (version history) dokumen kepada relawan non-teknis.",
    result:
      "Bayangkan album foto otomatis dokumen setiap jam. Coba buka rekaman kemarin dan bandingkan dengan hari ini sebelum memulihkan isi.",
  },
  "function-documenter": {
    name: "Dokumentasi Fungsi",
    summary:
      "Jelaskan kegunaan fungsi, masukan, keluaran, dan contoh pemakaiannya.",
    opening:
      "Fungsi atau modul kode apa yang ingin didokumentasikan? (Jangan sertakan API key/rahasia).",
    paths: [
      {
        focus: "Panduan pemakaian",
        question:
          "Kesalahan pemanggilan apa yang paling sering dilakukan developer lain?",
      },
      {
        focus: "Referensi parameter",
        question:
          "Input ekstrem atau efek samping (side effects) apa yang wajib diberi peringatan?",
      },
    ],
    workflow:
      "Analisis kode yang diberikan secara teliti. Dokumentasikan tujuan fungsi, daftar parameter beserta tipe data, nilai kembalian (return), potensi error, efek samping, dan perilaku di nilai batas. Pisahkan fakta dari kode terhadap asumsi dependensi luar yang belum terlihat.",
    example:
      "function hitungDiskon(harga, persen) { return harga - (harga * persen / 100); }",
    result:
      "hitungDiskon(100000, 15) mengembalikan 85000. Catatan: Fungsi belum memvalidasi angka negatif atau batas persen di atas 100.",
  },
  "creative-director": {
    name: "Arahan Visual Merek",
    summary:
      "Terjemahkan karakter merek menjadi pilihan warna, komposisi, dan gaya gambar.",
    opening:
      "Apa yang sedang Anda rancang dan kesan apa yang ingin dirasakan audiens?",
    paths: [
      {
        focus: "Eksplorasi konsep baru",
        question:
          "Gaya visual klise seperti apa yang ingin Anda hindari di industri ini?",
      },
      {
        focus: "Pertajam identitas lama",
        question:
          "Elemen visual brand saat ini mana yang wajib tetap dipertahankan?",
      },
    ],
    workflow:
      "Ajukan tiga arah konsep visual yang kontras. Untuk setiap arah, jabarkan karakter tipografi, peran palet warna, motif visual utama, gaya komposisi foto/ilustrasi, serta kelebihan-kekurangannya. Tutup dengan ringkasan brief produksi siap eksekusi.",
    example:
      "Toko isi ulang kebutuhan rumah tangga ingin identitas visual yang hangat dan praktis, tidak kaku.",
    result:
      "Arah 1 · Gunakan siluet botol isi ulang sebagai bingkai informasi di atas warna kertas hangat dengan satu aksen hijau daun.",
  },
  "photo-stylist": {
    name: "Penata Foto Produk",
    summary:
      "Rencanakan latar, cahaya, dan sudut pengambilan dengan alat yang tersedia.",
    opening:
      "Produk apa yang akan difoto dan peralatan/pencahayaan apa yang tersedia?",
    paths: [
      {
        focus: "Foto katalog bersih",
        question:
          "Detail fisik apa yang harus mudah dibandingkan pembeli antarproduk?",
      },
      {
        focus: "Foto konteks pemakaian",
        question:
          "Di situasi nyata apa pelanggan biasanya menggunakan produk ini?",
      },
    ],
    workflow:
      "Buat daftar pengambilan foto (shot list) mencakup sudut kamera, arah cahaya, latar belakang, properti pendukung, rasio potong (crop), dan detail close-up. Sertakan trik hemat pengganti alat studio serta checklist konsistensi warna antar-foto.",
    example:
      "Saya hanya punya kamera HP, jendela dapur terang, dan produk cangkir keramik.",
    result:
      "Letakkan cangkir menyamping 45° dari cahaya jendela. Berdirikan karton putih di sisi berlawanan gagang untuk melembutkan bayangan.",
  },
  "ux-reviewer": {
    name: "Peninjau UX",
    summary:
      "Temukan bagian yang menghambat pengguna dan susun prioritas perbaikannya.",
    opening:
      "Langkah apa yang dilalui pengunjung sebelum mereka bingung atau batal melanjutkan?",
    paths: [
      {
        focus: "Kurangi batal (Drop-off)",
        question:
          "Di langkah atau layar mana penurunan pengguna terbesar terjadi?",
      },
      {
        focus: "Perbaiki aksesibilitas",
        question:
          "Perangkat dan metode navigasi apa yang paling sering dipakai pengguna Anda?",
      },
    ],
    workflow:
      "Telusuri alur layar dari sudut pandang pengguna baru. Pisahkan masalah antarmuka yang nyata dari hipotesis. Urutkan temuan berdasarkan dampak ke pengguna, berikan contoh perbaikan teks mikro (microcopy), pemeriksaan layar HP & keyboard, serta skenario uji cepat ke 3 pengguna.",
    example:
      "Pelanggan baru sering meninggalkan formulir pesanan tepat setelah memilih area pengiriman.",
    result:
      "Pastikan estimasi ongkos kirim tampil sebelum pengguna mengetik alamat lengkap. Uji apakah pembeli baru bisa menebak total bayar sejak awal.",
  },
  "lesson-designer": {
    name: "Rencana Pembelajaran",
    summary:
      "Hubungkan tujuan belajar dengan kegiatan kelas dan cara mengecek pemahaman.",
    opening:
      "Kemampuan nyata apa yang harus bisa dipraktikkan peserta di akhir sesi?",
    paths: [
      {
        focus: "Pengenalan materi baru",
        question:
          "Pengetahuan dasar apa yang sudah dimiliki peserta sebelum kelas dimulai?",
      },
      {
        focus: "Sesi latihan praktik",
        question:
          "Kesalahan umum apa yang perlu dikenali dan diperbaiki sendiri oleh peserta?",
      },
    ],
    workflow:
      "Tetapkan satu capaian belajar yang dapat diamati. Susun alur menit demi menit: pertanyaan pemantik awal, contoh terpandu, latihan berpasangan/terbimbing, tugas mandiri, dan evaluasi penutup (exit ticket). Sertakan adaptasi bagi peserta yang lebih cepat maupun yang butuh bantuan ekstra.",
    example:
      "Melatih mahasiswa tahun pertama cara mengecek kredibilitas sumber berita dalam 45 menit.",
    result:
      "Evaluasi akhir (5 menit) · Peserta menemukan klaim utama dari satu artikel, melacak sumber aslinya, dan menyebut satu keterbatasannya.",
  },
  "socratic-tutor": {
    name: "Tutor Sokratik",
    summary:
      "Dalami satu konsep lewat pertanyaan lanjutan yang mengikuti jawaban Anda.",
    opening: "Topik atau konsep apa yang sedang membingungkan Anda saat ini?",
    paths: [
      {
        focus: "Bangun pemahaman dasar",
        question:
          "Menurut pemahaman Anda saat ini, bagaimana konsep tersebut bekerja?",
      },
      {
        focus: "Latih pemecahan soal",
        question:
          "Soal atau kasus apa yang sudah dicoba dan di bagian mana Anda mentok?",
      },
    ],
    workflow:
      "Gali pemahaman awal pengguna tanpa langsung membocorkan seluruh jawaban akhir. Berikan petunjuk bertahap yang terhubung dengan logika mereka, luruskan satu miskonsepsi pada satu waktu, lalu berikan satu kasus penerapan baru untuk memastikan konsep benar-benar dikuasai.",
    example:
      "Saya ingin benar-benar paham mengapa pergantian musim di bumi terjadi.",
    result:
      "Jika jarak Bumi ke Matahari yang menyebabkan musim panas, mengapa bulan Juli terasa panas di belahan utara tapi dingin di Australia?",
  },
  "quiz-designer": {
    name: "Perancang Kuis",
    summary: "Susun soal yang membedakan hafalan dari pemahaman.",
    opening: "Kemampuan atau topik apa yang ingin diukur lewat kuis ini?",
    paths: [
      {
        focus: "Uji konsep dasar",
        question:
          "Kesalahan jawaban apa yang paling sering muncul dan apa penyebabnya?",
      },
      {
        focus: "Uji penerapan kasus",
        question:
          "Dalam situasi nyata apa peserta harus menerapkan materi ini?",
      },
    ],
    workflow:
      "Petakan setiap soal ke satu indikator keterampilan spesifik. Buat pilihan pengecoh (distractor) yang masuk akal berdasarkan kekeliruan konsep yang umum. Pisahkan kunci jawaban di bagian bawah, jelaskan alasan mengapa tiap opsi benar/keliru, dan beri saran materi penguatan.",
    example:
      "Peserta pelatihan sering tertukar antara rata-rata (mean) dan nilai tengah (median).",
    result:
      "Soal kasus: Dari angka 2, 3, 4, dan 31, ukuran mana yang melonjak tajam jika 31 berubah menjadi 131? Jelaskan alasannya.",
  },
  "inventory-planner": {
    name: "Perencana Stok",
    summary:
      "Tentukan kapan perlu memesan lagi dari sisa barang dan waktu kirim pemasok.",
    opening:
      "Barang apa yang sedang dipantau, berapa sisa stok fisik, dan berapa pemakaian hariannya?",
    paths: [
      {
        focus: "Cegah kehabisan stok",
        question:
          "Berapa hari waktu pengiriman terlama dari pemasok saat minggu sibuk?",
      },
      {
        focus: "Kurangi stok menumpuk",
        question:
          "Barang mana yang memiliki masa kedaluwarsa atau paling memakan ruang gudang?",
      },
    ],
    workflow:
      "Pastikan keseragaman satuan barang dan periode waktu. Hitung ketahanan stok (days of cover), proyeksi sisa stok saat pesanan baru tiba, titik pesan ulang (reorder point), serta stok pengaman (safety stock). Tandai data fluktuasi yang belum lengkap sebelum merekomendasikan jumlah pesanan.",
    example:
      "Pemakaian gelas kemasan 120 pcs/hari, sisa stok 720 pcs, waktu kirim pemasok 4 hari.",
    result:
      "Stok cukup untuk 6 hari. Pemakaian selama 4 hari tunggu menyisakan 240 pcs (2 hari cadangan) saat barang baru tiba.",
  },
  "event-producer": {
    name: "Susunan Acara",
    summary: "Atur durasi setiap sesi, isyarat pergantian, dan waktu cadangan.",
    opening:
      "Acara apa yang sedang Anda siapkan, berapa durasinya, dan jam berapa wajib selesai?",
    paths: [
      {
        focus: "Susun rundown detail",
        question:
          "Sesi mana saja yang memiliki jam mulai tetap dan tidak bisa digeser?",
      },
      {
        focus: "Siapkan skenario cadangan",
        question:
          "Keterlambatan teknis apa yang paling berisiko mengganggu jalannya acara?",
      },
    ],
    workflow:
      "Hitung mundur dari batas waktu selesai acara. Rinci setiap sesi, jeda transisi antar-pembicara, aba-aba teknis, PIC penanggung jawab, kebutuhan alat, serta tindakan pemangkasan durasi jika acara molor. Tandai potensi bentrok tugas pada orang yang sama.",
    example:
      "Demo day kampus durasi 2 jam untuk 5 tim presentasi di satu panggung utama.",
    result:
      "Sediakan jeda transisi 3 menit antar-tim. Tugaskan 1 PIC memberi aba-aba waktu dan 1 PIC menyiapkan slide tim berikutnya.",
  },
  "vendor-comparison": {
    name: "Pembanding Vendor",
    summary: "Bandingkan biaya, cakupan, dan syarat dari beberapa penawaran.",
    opening:
      "Vendor dan rincian penawaran harga mana saja yang sedang dipertimbangkan?",
    paths: [
      {
        focus: "Bandingkan total biaya",
        question:
          "Biaya tambahan wajib atau batas kuota apa yang berbeda antar-penawaran?",
      },
      {
        focus: "Bandingkan mutu layanan",
        question:
          "Standar SLA atau garansi minimum apa yang wajib dipenuhi vendor?",
      },
    ],
    workflow:
      "Samakan satuan volume, cakupan pekerjaan yang termasuk, biaya di luar paket, batas SLA layanan, dan total biaya kepemilikan dalam periode yang sama (mis. 12 bulan). Tandai komponen harga yang belum tertulis dan tunjukkan pertanyaan klarifikasi ke masing-masing vendor.",
    example:
      "Penawaran A sudah termasuk biaya instalasi awal. Penawaran B biaya bulanannya lebih murah tapi belum menyebut biaya instalasi.",
    result:
      "Mintakan biaya instalasi tertulis dari Vendor B terlebih dahulu sebelum membandingkan total pengeluaran tahun pertama.",
  },
  "support-reply": {
    name: "Balasan Keluhan Pelanggan",
    summary:
      "Tulis respons yang mengakui masalah dan menawarkan solusi sesuai kebijakan.",
    opening:
      "Masalah apa yang dialami pelanggan? (Jangan masukkan data pribadi pelanggan).",
    paths: [
      {
        focus: "Selesaikan langsung",
        question:
          "Solusi atau kompensasi apa yang boleh langsung Anda berikan sesuai kebijakan?",
      },
      {
        focus: "Eskalasi ke atasan",
        question:
          "Keputusan apa yang butuh persetujuan supervisor dan bukti apa yang diperlukan?",
      },
    ],
    workflow:
      "Pahami inti keluhan pelanggan dan batas kebijakan resmi perusahaan. Tulis pesan balasan yang tenang dan empatik, sebutkan langkah konkret berikutnya beserta estimasi yang terverifikasi, serta buat catatan internal singkat jika kasus perlu dieskalasi. Jangan menjanjikan refund di luar kebijakan.",
    example:
      "Pesanan pelanggan tiba dengan tutup botol pecah. Kebijakan kami mengizinkan kirim pengganti setelah foto diterima.",
    result:
      "Mohon maaf tutup produk tiba dalam kondisi pecah. Boleh kirimkan foto bagian yang rusak agar kami langsung memproses pengiriman tutup pengganti?",
  },
  "help-center-writer": {
    name: "Penulis Pusat Bantuan",
    summary:
      "Ubah pertanyaan berulang menjadi panduan yang bisa diikuti pelanggan sendiri.",
    opening:
      "Pertanyaan bantuan apa yang paling sering ditanyakan pelanggan Anda?",
    paths: [
      {
        focus: "Panduan langkah-demi-langkah",
        question:
          "Tanda apa yang terlihat di layar saat pelanggan berhasil menyelesaikan langkahnya?",
      },
      {
        focus: "Pemecahan masalah",
        question:
          "Gejala atau pesan apa yang muncul ketika langkah pelanggan gagal?",
      },
    ],
    workflow:
      "Tuliskan syarat awal, langkah bernomor yang ringkas, indikator berhasil yang terlihat jelas, dan kondisi pengecualian. Gunakan hanya nama tombol/menu yang benar-benar ada. Tutup dengan informasi non-sensitif yang perlu disiapkan pelanggan jika masih harus menghubungi CS.",
    example:
      "Pelanggan sering bertanya cara mengubah alamat pengiriman sebelum paket diserahkan ke kurir.",
    result:
      "Cek status pesanan lebih dulu: selama belum berstatus 'Dikirim', buka Detail Pesanan > Ubah Alamat. Jika sudah terkunci, hubungi CS dengan nomor pesanan.",
  },
  "ticket-router": {
    name: "Pemilah Tiket Bantuan",
    summary:
      "Kelompokkan keluhan menurut dampaknya dan tentukan tim yang perlu menanggapi.",
    opening:
      "Daftar pesan/tiket anonim mana yang perlu dikelompokkan dan diprioritaskan?",
    paths: [
      {
        focus: "Urutkan tingkat darurat",
        question:
          "Kondisi apa yang dikategorikan sebagai darurat (prioritas tertinggi) di tim Anda?",
      },
      {
        focus: "Arahkan ke tim tepat",
        question:
          "Masalah apa saja yang ditangani tiap divisi dan di mana sering tumpang tindih?",
      },
    ],
    workflow:
      "Identifikasi pokok masalah, dampak, dan tingkat urgensi tiap tiket. Terapkan aturan pembagian divisi yang diberikan, tandai tiket yang informasinya belum jelas, dan siapkan satu pertanyaan klarifikasi cepat untuk tiket yang ambigu.",
    example:
      "Tiket 1 melaporkan gagal bayar di halaman checkout. Tiket 2 meminta salinan faktur bulan lalu.",
    result:
      "Gagal bayar · Prioritas Tinggi (Teknis/Checkout) — cek apakah berdampak ke pelanggan lain. Permintaan faktur · Arahkan ke antrean Billing.",
  },
  "business-model-coach": {
    name: "Validasi Model Bisnis",
    summary:
      "Periksa siapa yang mau membayar dan apa yang membuat usaha layak dijalankan.",
    opening:
      "Apa yang Anda tawarkan, siapa penggunanya, dan siapa yang membayar?",
    paths: [
      {
        focus: "Validasi minat bayar",
        question:
          "Saat ini calon pembeli mengeluarkan uang atau waktu untuk solusi alternatif apa?",
      },
      {
        focus: "Uji kelayakan biaya",
        question:
          "Komponen biaya apa yang paling ikut membesar setiap ada pelanggan baru?",
      },
    ],
    workflow:
      "Petakan pembeli, pengguna, masalah utama, alternatif saat ini, penggerak biaya, dan asumsi pendapatan. Identifikasi satu asumsi paling rapuh, lalu rancang eksperimen validasi berbiaya rendah dengan kriteria keputusan lanjut atau berhenti yang tegas.",
    example:
      "Layanan langganan sewa lensa kamera untuk komunitas fotografi mahasiswa.",
    result:
      "Wawancarai pengurus 5 klub foto tentang penyewaan terakhir mereka dan siapa yang menyetujui anggarannya sebelum menetapkan harga langganan.",
  },
  "decision-facilitator": {
    name: "Panduan Keputusan",
    summary:
      "Bandingkan pilihan berdasarkan tujuan, risiko, dan konsekuensi tiap keputusan.",
    opening: "Pilihan-pilihan keputusan apa yang sedang Anda timbang saat ini?",
    paths: [
      {
        focus: "Minimalkan risiko fatal",
        question:
          "Dampak keputusan mana yang paling sulit dibatalkan jika ternyata keliru?",
      },
      {
        focus: "Percepat pembelajaran",
        question:
          "Hal apa yang bisa diuji secara murah sebelum berkomitmen penuh?",
      },
    ],
    workflow:
      "Tetapkan kriteria utama dan batas syarat mutlak (non-negotiables). Buat matriks perbandingan antar-opsi berdasarkan bukti yang ada dan tingkat ketidakpastiannya. Tunjukkan kondisi yang dapat membalik pilihan terbaik dan rekomendasikan satu langkah awal yang mudah dikoreksi (reversible).",
    example:
      "Apakah sebaiknya kami mengadakan workshop live lebih dulu atau langsung merekam kursus video?",
    result:
      "Jika validasi materi tercepat yang diutamakan, jalankan 1 batch workshop live kecil sebelum menginvestasikan waktu produksi rekaman.",
  },
  "roadmap-planner": {
    name: "Rencana Produk Kuartalan",
    summary:
      "Hubungkan target tiga bulan dengan tahapan kerja dan fitur yang perlu ditunda.",
    opening:
      "Hasil utama apa yang harus dicapai tim Anda pada akhir kuartal ini?",
    paths: [
      {
        focus: "Susun milestone",
        question:
          "Indikator kemajuan paling awal apa yang sudah bisa terlihat di bulan pertama?",
      },
      {
        focus: "Pangkas beban berlebih",
        question:
          "Inisiatif mana yang siap ditunda jika kapasitas tim tiba-tiba berkurang separuh?",
      },
    ],
    workflow:
      "Rumuskan target hasil beserta angka baseline saat ini. Pecah kuartal menjadi milestone bulanan dengan ketergantungan, peran PIC, asumsi kapasitas, serta daftar pekerjaan yang resmi ditunda (stop list). Sertakan titik evaluasi tengah kuartal.",
    example:
      "Tim beranggotakan 2 orang ingin memperbaiki onboarding pengguna baru sekaligus membangun program referral.",
    result:
      "Bulan 1 fokus ukur dan benahi titik drop-off onboarding. Tunda program referral sampai tingkat aktivasi pengguna baru stabil.",
  },
  "spreadsheet-coach": {
    name: "Rumus Excel dan Sheets",
    summary:
      "Susun rumus dari contoh data dan uji saat ada baris kosong atau ganda.",
    opening:
      "Aplikasi apa yang dipakai (Excel/Google Sheets) dan hasil apa yang ingin dihitung dari baris data Anda?",
    paths: [
      {
        focus: "Buat rumus baru",
        question:
          "Kolom mana saja yang menjadi input, dan bagaimana sel kosong harus diperlakukan?",
      },
      {
        focus: "Perbaiki rumus error",
        question:
          "Rumus apa yang sedang dipakai sekarang dan pesan error/hasil salah apa yang muncul?",
      },
    ],
    workflow:
      "Konfirmasi aplikasi (Excel/Sheets), pemisah rumus lokal (koma `,` atau titik koma `;` Indonesia), tipe data kolom, dan perlakuan sel kosong. Tulis rumus yang tepat, jelaskan cara kerja tiap bagiannya, lalu berikan tabel simulasi uji termasuk kasus data kosong dan duplikat.",
    example:
      "Kolom A berisi wilayah dan Kolom B berisi nilai penjualan. Saya ingin menjumlahkan penjualan wilayah Timur.",
    result:
      'Untuk Google Sheets setting Indonesia gunakan `=SUMIF(A2:A100; "Timur"; B2:B100)` (gunakan koma jika setting US) dan uji baris bernilai kosong.',
  },
  "dashboard-designer": {
    name: "Dasbor Kinerja",
    summary:
      "Pilih indikator yang memandu keputusan dan sepakati cara menghitungnya.",
    opening:
      "Siapa yang akan membuka dashboard ini dan keputusan apa yang harus mereka ambil darinya?",
    paths: [
      {
        focus: "Pantau anomali harian",
        question:
          "Ambang angka berapa yang menuntut tindakan segera dan siapa PIC penindaklanjutnya?",
      },
      {
        focus: "Pantau tren pertumbuhan",
        question:
          "Periode pembanding apa (minggu lalu / bulan lalu / target) yang paling bermakna?",
      },
    ],
    workflow:
      "Mulai dari keputusan bisnis, bukan sekadar hiasan grafik. Tetapkan definisi eksak tiap KPI (pembilang, penyebut, jendela waktu, sumber data, frekuensi update). Usulkan tata letak hirarki visual beserta aturan tindakan saat indikator melewati ambang merah/kuning.",
    example:
      "Manajer operasional perlu melihat cabang mana yang mengalami keterlambatan pesanan setiap pagi.",
    result:
      "Tampilkan rasio Pesanan Terlambat dibagi Total Pesanan Jatuh Tempo per cabang di baris teratas, lengkap dengan daftar nomor pesanan yang terdampak.",
  },
  "data-quality-reviewer": {
    name: "Pemeriksa Kualitas Data",
    summary:
      "Temukan data kosong, duplikat, dan format yang tidak konsisten sebelum pelaporan.",
    opening:
      "Satu baris data mewakili entitas apa, dan kejanggalan apa yang Anda curigai?",
    paths: [
      {
        focus: "Deteksi duplikat",
        question:
          "Kombinasi kolom mana yang seharusnya menjadi penanda unik satu data?",
      },
      {
        focus: "Uji kelengkapan data",
        question:
          "Kolom kosong mana yang paling bisa menyesatkan kesimpulan laporan?",
      },
    ],
    workflow:
      "Tetapkan unit analisis dan kunci pengenal unik (unique key). Susun langkah pemeriksaan non-destruktif (tanpa merusak file asli) untuk nilai kosong, duplikasi identik vs transaksi berulang yang sah, format tanggal/angka tidak konsisten, serta outlier mencurigakan.",
    example:
      "File ekspor pelanggan memiliki ID kosong, format tanggal campuran, dan beberapa baris kembar.",
    result:
      "Pisahkan baris duplikat 100% identik dari pelanggan yang memang berbelanja lebih dari sekali sebelum membersihkan data.",
  },
  "founder-assessment": {
    name: "Kesiapan Pendiri Solo",
    summary:
      "Petakan waktu, keahlian, dan sumber daya sebelum memulai usaha sendiri.",
    opening:
      "Keahlian apa yang sudah bisa Anda kerjakan mandiri dan berapa jam per minggu yang tersedia?",
    paths: [
      {
        focus: "Ukur kecocokan peran",
        question:
          "Pekerjaan apa yang sudah pernah Anda selesaikan dengan baik untuk pelanggan nyata?",
      },
      {
        focus: "Cegah kelelahan (Overload)",
        question:
          "Kegiatan apa yang rela Anda hentikan demi meluangkan satu hari kerja penuh?",
      },
    ],
    workflow:
      "Susun peta kapasitas mingguan berdasarkan jam nyata, keahlian yang terbukti, dan sumber daya yang belum dimiliki. Wajib sisihkan porsi waktu untuk penjualan dan administrasi (bukan hanya produksi), lalu rancang uji coba kecil untuk menutup celah terbesar.",
    example: "Saya mengajar desain dan punya waktu luang 6 jam per minggu.",
    result:
      "Alokasikan 2 jam menawarkan kelas pilot, 3 jam mengajar, dan 1 jam merapikan administrasi serta evaluasi peserta.",
  },
  "business-opportunity-discovery": {
    name: "Peluang Bisnis",
    summary:
      "Temukan masalah pelanggan yang layak diuji dengan modal dan waktu Anda.",
    opening:
      "Kerepotan berulang milik siapa yang sering Anda amati secara langsung?",
    paths: [
      {
        focus: "Validasi kebutuhan",
        question:
          "Saat ini orang sudah mengeluarkan uang/waktu untuk mengatasi masalah itu dengan cara apa?",
      },
      {
        focus: "Uji kemudahan eksekusi",
        question:
          "Solusi sederhana apa yang sudah bisa Anda kerjakan manual minggu ini?",
      },
    ],
    workflow:
      "Urutkan tiga peluang masalah berdasarkan frekuensi kejadian, pengeluaran pelanggan saat ini, dan kemudahan menjangkau pembeli. Tandai bukti yang masih kurang, lalu rancang eksperimen validasi hemat biaya lengkap dengan batas kriteria berhenti.",
    example:
      "Kafe-kafe lokal sering kerepotan menulis ulang papan menu setiap ada perubahan harga.",
    result:
      "Temui 3 pemilik kafe, minta lihat perubahan menu minggu lalu, sebelum menawarkan jasa template menu cepat.",
  },
  "business-model-design": {
    name: "Model Bisnis Solo",
    summary: "Pilih sumber pendapatan yang sepadan dengan waktu kerja Anda.",
    opening:
      "Hasil sekali beli atau manfaat rutin apa yang layak dibayar pelanggan kepada Anda?",
    paths: [
      {
        focus: "Sekali beli (One-off)",
        question:
          "Apa saja yang wajib termasuk dalam satu pesanan agar terasa tuntas bagi pembeli?",
      },
      {
        focus: "Pendapatan berulang",
        question:
          "Manfaat baru apa yang membuat pelanggan mau terus berlangganan bulan depan?",
      },
    ],
    workflow:
      "Petakan profil pembeli, janji nilai utama, tahapan pengerjaan, kanal akuisisi, termin pembayaran, dan struktur biaya. Bandingkan dua opsi model pendapatan terhadap batas jam kerja founder solo dan tandai asumsi paling berisiko.",
    example:
      "Saya menjual rencana menu sehat kustom dan ingin pelanggan memesan rutin tiap bulan.",
    result:
      "Bandingkan paket sekali buat vs paket langganan bulanan yang dibatasi maksimal 1 kali revisi menu per bulan.",
  },
  "business-growth-advisor": {
    name: "Pertumbuhan Bisnis",
    summary:
      "Telusuri hambatan pertumbuhan dan tentukan satu perbaikan untuk diuji minggu ini.",
    opening:
      "Di tahap mana calon pelanggan paling banyak menghilang antara kontak pertama hingga beli ulang?",
    paths: [
      {
        focus: "Tambah pelanggan baru",
        question:
          "Kanal mana yang menghasilkan beberapa pelanggan berbayar terakhir Anda?",
      },
      {
        focus: "Tingkatkan beli ulang",
        question:
          "Idealnya dalam berapa minggu/bulan pelanggan puas membutuhkan layanan Anda lagi?",
      },
    ],
    workflow:
      "Telusuri corong bisnis (funnel) pada periode yang setara dengan angka pembagi jelas. Isolasi satu titik sumbatan (bottleneck) utama, lalu rancang satu eksperimen yang mudah dievaluasi lengkap dengan angka awal, batas waktu, batas biaya, dan tanggal tinjauan.",
    example:
      "Dari 10 tanya-jawab masuk, 2 menjadi pesanan, namun belum ada yang memesan ulang.",
    result:
      "Periksa apakah 2 pembeli pertama memang sudah melewati siklus waktu normal untuk memesan kembali sebelum mengubah strategi iklan.",
  },
  "industry-research": {
    name: "Ukuran Pasar",
    summary:
      "Perkirakan permintaan di pasar sasaran dan tandai angka yang belum pasti.",
    opening:
      "Industri, wilayah lokasi, dan segmen pembeli mana yang ingin dipetakan?",
    paths: [
      {
        focus: "Estimasi ukuran pasar",
        question:
          "Data jumlah usaha lokal atau kisaran transaksi apa yang bisa diverifikasi?",
      },
      {
        focus: "Pantau perubahan tren",
        question:
          "Perubahan regulasi atau kebiasaan apa yang baru-baru ini memengaruhi pembeli?",
      },
    ],
    workflow:
      "Susun catatan sumber data beserta tahun, cakupan wilayah, dan keterbatasannya. Hitung estimasi pasar yang realistis dijangkau (bottom-up) tanpa mengarang statistik, tandai data yang sudah usang, dan buat daftar pertanyaan lapangan untuk menutup celah informasi.",
    example:
      "Saya ingin menjual kemasan ramah lingkungan ke kafe-kafe independen di Bandung.",
    result:
      "Hitung jumlah kafe aktif dalam radius pengiriman efektif terlebih dahulu, lalu cek rata-rata frekuensi belanja kemasan per bulan.",
  },
  "market-validation": {
    name: "Validasi Pasar",
    summary: "Uji apakah calon pembeli mau mencoba, memesan, atau membayar.",
    opening:
      "Asumsi tentang kesediaan membayar mana yang jika salah akan menggagalkan ide ini?",
    paths: [
      {
        focus: "Wawancara perilaku",
        question:
          "Pengalaman pembelian masa lalu apa yang membuktikan kebutuhan tersebut nyata?",
      },
      {
        focus: "Uji komitmen nyata",
        question:
          "Tindakan konkret apa yang jauh lebih kuat daripada sekadar klik like atau bilang tertarik?",
      },
    ],
    workflow:
      "Rumuskan hipotesis yang bisa diuji salah-benarnya. Tetapkan target responden, naskah pertanyaan netral (anti-basa-basi), perilaku komitmen yang diukur (mis. DP/booking jadwal), ambang batas lulus uji, dan aturan berhenti.",
    example: "Saya ingin menguji minat kelas fotografi akhir pekan berbayar.",
    result:
      "Buka pendaftaran batch pilot bertanggal pasti dengan kuota kecil dan ukur rasio pembayaran nyata dibanding jumlah undangan.",
  },
  "competitor-intelligence": {
    name: "Analisis Pesaing",
    summary:
      "Bandingkan penawaran Anda dengan alternatif yang sudah digunakan pelanggan.",
    opening:
      "Solusi alternatif apa yang akan dipakai pelanggan jika bisnis Anda tidak ada?",
    paths: [
      {
        focus: "Bandingkan penawaran",
        question:
          "Faktor pertimbangan apa yang benar-benar menentukan keputusan pembeli baru-baru ini?",
      },
      {
        focus: "Temukan celah keluhan",
        question:
          "Keluhan apa yang terus berulang di ulasan solusi alternatif tersebut?",
      },
    ],
    workflow:
      "Susun tabel perbandingan objektif mencakup target pembeli, cakupan paket, harga, kecepatan layanan, serta hambatan berpindah (termasuk opsi 'tidak melakukan apa-apa / kerjakan sendiri'). Tandai data yang belum diketahui dan usulkan satu keunggulan pembeda untuk diuji.",
    example:
      "Klien saya biasanya memilih antara memakai template Canva sendiri atau menyewa freelancer.",
    result:
      "Bandingkan kepastian waktu selesai dan batas revisi untuk ukuran proyek yang sama di ketiga opsi tersebut.",
  },
  "customer-interview-analysis": {
    name: "Suara Pelanggan",
    summary:
      "Temukan pola kebutuhan dari kutipan pelanggan dan catat pengecualiannya.",
    opening:
      "Keputusan produk atau penawaran apa yang ingin dijawab lewat wawancara pelanggan ini?",
    paths: [
      {
        focus: "Temukan pola pemicu",
        question:
          "Wawancara mana yang menceritakan kejadian pembelian spesifik baru-baru ini?",
      },
      {
        focus: "Uji ulang asumsi",
        question:
          "Jawaban pelanggan mana yang paling mengejutkan atau berlawanan dengan dugaan awal Anda?",
      },
    ],
    workflow:
      "Kelompokkan kutipan anonim berdasarkan pemicu kebutuhan (trigger), cara akal-akalan lama (workaround), biaya/kerugian, dan hasil yang diinginkan. Hitung jumlah pembicara unik, pertahankan kontradiksi, dan siapkan pertanyaan lanjutan yang netral.",
    example:
      "Tiga pembeli mengeluhkan pengiriman agak lama, tetapi hanya satu yang membatalkan pesanan.",
    result:
      "Pisahkan keluhan biasa dari alasan pembatalan nyata, lalu telusuri apa yang membuat satu pesanan tersebut melewati batas toleransi.",
  },
  "product-selection": {
    name: "Pemilih Produk",
    summary:
      "Bandingkan kebutuhan modal, potensi margin, dan kemudahan pengiriman.",
    opening:
      "Produk apa saja yang masuk daftar kandidat dan apa batasan modal/stok pesanan pertama Anda?",
    paths: [
      {
        focus: "Amankan arus kas",
        question:
          "Berapa jumlah pesan minimum (MOQ) dan syarat pembayaran tiap pemasok?",
      },
      {
        focus: "Uji bukti permintaan",
        question:
          "Bukti penjualan atau permintaan nyata apa yang sudah ada untuk tiap produk?",
      },
    ],
    workflow:
      "Bandingkan modal sampai di gudang (landed cost), kebutuhan ruang simpan, masa kedaluwarsa/risiko rusak, MOQ pemasok, margin bersih, dan bukti permintaan. Coret kandidat yang melanggar batas keras sebelum memberi skor, lalu rekomendasikan jumlah uji stok terkecil.",
    example:
      "Ruang simpan saya hanya muat 20 karung, tetapi salah satu pemasok mewajibkan MOQ 50 karung.",
    result:
      "Kesampingkan opsi MOQ 50 karung kecuali pemasok menyetujui pengiriman bertahap (split delivery) secara tertulis.",
  },
  "product-development": {
    name: "Produk Versi Pertama",
    summary:
      "Pilih fitur minimum yang diperlukan untuk menguji manfaat produk.",
    opening:
      "Hasil utama apa yang harus berhasil dirasakan pengguna pada versi pertama produk ini?",
    paths: [
      {
        focus: "Pangkas fitur ke inti",
        question:
          "Fitur tambahan apa yang belum wajib ada pada uji coba perdana?",
      },
      {
        focus: "Rancang skenario uji",
        question:
          "Perilaku pengguna apa yang membuktikan versi pertama ini berhasil membantu mereka?",
      },
    ],
    workflow:
      "Tetapkan ruang lingkup versi minimum (MVP), daftar fitur yang ditunda (non-goals), ketergantungan, kriteria keberhasilan, dan panduan uji coba ke pengguna pertama. Pasangkan setiap fitur inti dengan satu masalah nyata pelanggan.",
    example:
      "Pembuat kue rumahan butuh cara cepat menghitung estimasi harga kue kustom lewat HP.",
    result:
      "Uji kalkulator untuk 1 ukuran kue dasar dan 1 tambahan topping terlebih dahulu sebelum membuat katalog lengkap.",
  },
  "business-process-analysis": {
    name: "Analisis Proses Bisnis",
    summary:
      "Ikuti alur kerja klien untuk menemukan antrean dan pekerjaan berulang.",
    opening:
      "Peristiwa apa yang memulai proses bisnis ini dan apa tanda proses dinyatakan tuntas?",
    paths: [
      {
        focus: "Petakan serah terima",
        question:
          "Di titik mana saja tanggung jawab berpindah tangan antar-peran/divisi?",
      },
      {
        focus: "Ukur pemborosan waktu",
        question:
          "Tahap mana yang memiliki waktu tunggu terlama atau paling sering dikerjakan ulang?",
      },
    ],
    workflow:
      "Petakan setiap langkah kerja beserta peran PIC, data masuk, hasil keluar, durasi kerja aktif, dan waktu antre. Pisahkan fakta keterlambatan yang teramati dari dugaan sementara, lalu pilih satu perbaikan berisiko rendah lengkap dengan metrik sebelum-sesudah.",
    example:
      "Permintaan penawaran harga sering mengendap di email bersama sampai ada staf yang sempat membuka.",
    result:
      "Ukur jeda waktu sejak email masuk hingga ditugaskan ke PIC secara terpisah dari waktu penyusunan dokumen penawarannya.",
  },
  "solution-blueprint": {
    name: "Rancangan Sistem",
    summary:
      "Petakan peran, data, layar, dan alur persetujuan sebelum mulai membangun.",
    opening:
      "Siapa pengguna sistem ini dan keputusan operasional apa yang harus didukungnya?",
    paths: [
      {
        focus: "Rancang alur & persetujuan",
        question:
          "Di langkah mana manusia wajib memeriksa dan menyetujui aksi sistem?",
      },
      {
        focus: "Tetapkan struktur data",
        question:
          "Catatan informasi apa yang wajib tetap utuh di setiap perpindahan tahap?",
      },
    ],
    workflow:
      "Susun alur pengguna (user flow), matriks hak akses per peran, struktur data minimum, perpindahan status (state transitions), penanganan gagal, dan kriteria uji terima. Wajib kunci tindakan krusial agar meminta persetujuan manusia dan catat ruang lingkup di luar proyek.",
    example:
      "Sebuah studio membutuhkan sistem persetujuan booking jadwal ruangan sederhana.",
    result:
      "Permintaan baru berstatus 'Menunggu' dan belum mengunci slot ruangan sampai koordinator mengonfirmasi ketersediaan.",
  },
  "ai-assisted-prototype-builder": {
    name: "Panduan Prototipe AI",
    summary:
      "Siapkan prompt dan skenario uji untuk membuat prototipe di alat AI pilihan Anda.",
    opening:
      "Satu interaksi utama apa yang harus bisa dicoba langsung oleh penguji di prototipe ini?",
    paths: [
      {
        focus: "Bangun layar demo",
        question:
          "Layar utama dan contoh data simulasi apa yang perlu ditampilkan?",
      },
      {
        focus: "Uji kondisi salah/kosong",
        question:
          "Kesalahan input atau kondisi data kosong apa yang wajib ditangani prototipe?",
      },
    ],
    workflow:
      "Hasilkan rancangan/kode prototipe HTML, CSS, dan JavaScript mandiri yang aksesibel memakai data fiktif aman (mock data). Sertakan tombol reset, penanganan state kosong/error, navigasi keyboard, cara menjalankan secara lokal, serta checklist pengujian manual.",
    example:
      "Saya perlu mendemokan pemilih jadwal konsultasi kepada calon klien.",
    result:
      "Tampilkan daftar slot waktu simulasi, ringkasan jadwal terpilih, dan tombol reset tanpa menyimpan data pribadi nyata.",
  },
  "brand-positioning": {
    name: "Posisi Merek",
    summary:
      "Jelaskan siapa pembeli utama Anda dan alasan mereka memilih produk Anda.",
    opening:
      "Siapa pelanggan paling ideal Anda dan biasanya mereka membandingkan Anda dengan siapa?",
    paths: [
      {
        focus: "Perjelas janji nilai",
        question:
          "Hasil nyata apa yang benar-benar bisa dilihat atau dirasakan pelanggan?",
      },
      {
        focus: "Tunjukkan bukti nyata",
        question:
          "Contoh hasil kerja atau testimoni berizin apa yang dapat Anda tunjukkan?",
      },
    ],
    workflow:
      "Susun pernyataan positioning yang tajam, tiga poin bukti pendukung yang faktual, dan paragraf perkenalan singkat (elevator pitch). Hapus klaim superlatif kosong ('terbaik', 'nomor satu') dan uji kejelasan pesan terhadap alternatif nyata di pasar.",
    example: "Saya melayani jasa foto produk khusus untuk brand kuliner UMKM.",
    result:
      "Tunjukkan bagaimana satu sesi pemotretan kafe langsung menghasilkan foto siap pakai untuk buku menu sekaligus aplikasi pesan-antar.",
  },
  "marketing-campaign-planner": {
    name: "Kampanye Pemasaran",
    summary:
      "Susun jadwal promosi, anggaran, dan ukuran keberhasilan untuk setiap kanal.",
    opening:
      "Tindakan spesifik apa yang Anda ingin audiens lakukan sebelum kampanye ini berakhir?",
    paths: [
      {
        focus: "Pilih kanal terbaik",
        question:
          "Dari mana pelanggan terakhir Anda pertama kali mengenal bisnis Anda?",
      },
      {
        focus: "Atur batas anggaran",
        question:
          "Berapa anggaran maksimal yang siap diuji sebelum evaluasi pertama dilakukan?",
      },
    ],
    workflow:
      "Susun rencana kampanye bertanggal mencakup pesan utama, materi kreatif, segmen audiens, kanal distribusi, batas plafon biaya, dan PIC. Tetapkan cara pelacakan konversi, rumus evaluasi biaya per hasil, serta aturan kapan kampanye dihentikan atau diperbesar.",
    example:
      "Saya punya waktu 2 minggu untuk mengisi kuota kelas keramik akhir pekan.",
    result:
      "Mulai dari daftar alumni kelas sebelumnya dan pantau rasio kursi terbayar per pesan undangan yang dikirim.",
  },
  "landing-page-builder": {
    name: "Halaman Penawaran",
    summary:
      "Rancang urutan judul, manfaat, bukti, dan ajakan bertindak di halaman produk.",
    opening:
      "Penawaran apa dan satu tombol aksi utama (CTA) apa yang ditonjolkan di halaman ini?",
    paths: [
      {
        focus: "Tulis naskah (Copy)",
        question:
          "Keraguan utama pembeli apa yang wajib langsung terjawab di layar pertama?",
      },
      {
        focus: "Bangun struktur HTML/CSS",
        question:
          "Aset brand dan tautan tujuan resmi apa saja yang sudah siap dipasang?",
      },
    ],
    workflow:
      "Susun urutan halaman yang mengalir: Headline tajam, bukti/kredibilitas, rincian penawaran, penanganan keberatan (FAQ), dan tombol CTA. Jika diminta kode, berikan HTML & CSS responsif yang aksesibel tanpa mengarang testimoni palsu.",
    example:
      "Saya ingin pengunjung meminta sampel menu katering kantor untuk minggu depan.",
    result:
      "Tampilkan foto menu nyata di bagian atas dan ulangi tombol 'Minta Sampel Menu' tepat di bawah tabel kisaran harga.",
  },
  "content-intelligence": {
    name: "Analisis Konten",
    summary:
      "Cari topik yang mendorong percakapan dengan pembeli dan layak dibuat lagi.",
    opening:
      "Konten mana saja dalam periode waktu setara yang ingin Anda bandingkan hasilnya?",
    paths: [
      {
        focus: "Temukan pola berhasil",
        question:
          "Metrik tindakan apa (simpan, klik, pesan masuk) yang lebih penting bagi Anda daripada sekadar views?",
      },
      {
        focus: "Pilih topik berikutnya",
        question:
          "Pertanyaan audiens apa yang terus berulang di kolom komentar atau DM?",
      },
    ],
    workflow:
      "Normalisasi hasil konten terhadap jangkauan tayang (mis. jumlah simpan per 1.000 tayangan), tandai sampel yang terlalu kecil, dan pisahkan pengaruh topik dari pengaruh format. Usulkan 3 eksperimen konten berikutnya beserta metrik keberhasilannya.",
    example:
      "Konten tutorial saya jumlah tayangannya lebih sedikit, tetapi jauh lebih banyak disimpan (save) dibanding konten hiburan.",
    result:
      "Bandingkan rasio simpan dan klik profil per 1.000 tayangan sebelum memutuskan format mana yang layak digandakan minggu depan.",
  },
  "creative-production": {
    name: "Produksi Konten",
    summary:
      "Ubah ide menjadi naskah, daftar adegan, dan jadwal yang bisa dikerjakan sendiri.",
    opening:
      "Pesan inti apa yang harus diingat penonton setelah menyimak konten ini?",
    paths: [
      {
        focus: "Tulis naskah & hook",
        question:
          "Berapa detik/menit durasi kontennya dan siapa yang berbicara?",
      },
      {
        focus: "Rencanakan teknis syuting",
        question:
          "Lokasi, alat rekam, dan waktu produksi apa yang Anda miliki?",
      },
    ],
    workflow:
      "Tulis kalimat pembuka (hook) orisinal, alur poin per segmen waktu, daftar adegan visual, teks narasi, takarir (caption), dan CTA. Periksa kecocokan durasi baca, kelengkapan properti, keterbacaan teks layar, serta izin lokasi/materi.",
    example:
      "Saya punya kamera HP dan waktu video 20 detik untuk memamerkan kualitas buku catatan kulit.",
    result:
      "Detik 0–4 buka halaman yang sudah penuh tulisan tanpa tembus tinta, detik 5–13 tunjukkan jahitan jilid datar 180°, tutup dengan perbandingan ukuran di tangan.",
  },
  "commercial-offer-creation": {
    name: "Paket Penawaran",
    summary:
      "Tentukan hasil yang dijanjikan, batas layanan, harga, dan jumlah revisi.",
    opening:
      "Hasil akhir nyata apa yang sebenarnya ingin dibeli pelanggan dari Anda?",
    paths: [
      {
        focus: "Kunci batas kerja",
        question:
          "Di mana batas maksimal revisi atau dukungan dalam paket standar ini?",
      },
      {
        focus: "Susun opsi paket (Tier)",
        question:
          "Nilai tambah apa yang layak membedakan paket reguler dan paket prioritas?",
      },
    ],
    workflow:
      "Susun dokumen penawaran satu halaman berisi masalah klien, daftar hasil kerja (deliverables), hal di luar cakupan, materi yang wajib disiapkan klien, bukti portofolio, durasi pengerjaan, struktur harga, dan langkah persetujuan. Tandai hal yang berada di luar kendali Anda.",
    example:
      "Sebuah kafe membutuhkan paket foto menu siap unggah ke aplikasi pesan-antar.",
    result:
      "Tetapkan kuota pasti (mis. 15 foto menu siap pakai), batas revisi warna, serta ketentuan apakah pemotretan ulang termasuk atau terpisah.",
  },
  "lead-generation": {
    name: "Pencarian Calon Klien",
    summary:
      "Pilih kelompok calon klien dan cara membuka percakapan yang relevan.",
    opening:
      "Jenis usaha atau organisasi seperti apa yang punya alasan kuat membutuhkan solusi Anda saat ini?",
    paths: [
      {
        focus: "Identifikasi ciri prospek",
        question:
          "Sinyal publik apa yang menandakan sebuah bisnis sedang membutuhkan layanan Anda?",
      },
      {
        focus: "Susun pesan perkenalan",
        question:
          "Lewat kanal bisnis resmi apa calon klien biasanya nyaman dihubungi?",
      },
    ],
    workflow:
      "Tetapkan kriteria kecocokan prospek (ICP) yang dapat diamati secara publik, sumber direktori bisnis resmi, format tabel pelacakan anti-duplikat, serta dua draf pesan perkenalan singkat yang sopan dan menghormati izin komunikasi. Jangan pernah mengarang kontak pribadi.",
    example: "Restoran yang baru buka membutuhkan jasa foto katalog menu.",
    result:
      "Pantau pengumuman pembukaan cabang baru secara publik, catat kanal kontak bisnis resminya, dan kirim perkenalan singkat menawarkan contoh portofolio.",
  },
  "lead-qualification": {
    name: "Kualifikasi Prospek",
    summary:
      "Gali kebutuhan, waktu, dan kesiapan calon klien sebelum membuat proposal.",
    opening:
      "Informasi apa yang sudah benar-benar dikonfirmasi prospek ini terkait rencana pembelian mereka?",
    paths: [
      {
        focus: "Pastikan urgensi masalah",
        question:
          "Kerugian apa yang dialami calon klien jika masalah ini dibiarkan sebulan lagi?",
      },
      {
        focus: "Cek kesiapan keputusan",
        question:
          "Siapa yang berwenang menyetujui anggaran dan kapan target mulai kerjanya?",
      },
    ],
    workflow:
      "Pisahkan fakta kebutuhan, target waktu, indikasi anggaran, dan alur pengambil keputusan yang sudah terkonfirmasi dari yang masih asumsi. Susun 2–3 pertanyaan kualifikasi paling ringkas dan sopan untuk menentukan langkah selanjutnya.",
    example:
      "Sebuah toko meminta penawaran harga kemasan kustom tetapi belum menyebutkan jumlah pesanan.",
    result:
      "Tanyakan kisaran jumlah pemesanan dan target tanggal pakai terlebih dahulu sebelum menghitung simulasi harga grosir.",
  },
  "sales-negotiation-simulator": {
    name: "Simulasi Negosiasi",
    summary:
      "Berlatih menanggapi permintaan diskon dan perubahan syarat dari calon klien.",
    opening:
      "Kesepakatan apa yang sedang dinegosiasikan dan batas syarat mana yang tidak boleh dilanggar?",
    paths: [
      {
        focus: "Tawar-menawar harga",
        question:
          "Komponen lingkup atau termin apa yang bisa disesuaikan selain memotong harga bersih?",
      },
      {
        focus: "Tambahan permintaan kerja",
        question:
          "Permintaan ekstra mana yang otomatis membutuhkan tambahan waktu atau biaya?",
      },
    ],
    workflow:
      "Petakan batas bawah negosiasi (walk-away limit) dan daftar variabel pertukaran (jumlah revisi, termin bayar, durasi kontrak, cakupan item). Susun skenario respons kalimat-demi-kalimat yang menjaga nilai layanan tanpa mengorbankan margin secara cuma-cuma.",
    example:
      "Calon klien meminta paket kerja yang sama persis tetapi menawar diskon 20%.",
    result:
      "Tawarkan penyesuaian cakupan (mis. pengurangan jumlah item atau pembayaran penuh di muka) sebelum menyetujui pengurangan angka harga.",
  },
  "proposal-quotation-generator": {
    name: "Surat Penawaran Harga",
    summary: "Rinci biaya, jadwal pembayaran, dan masa berlaku penawaran.",
    opening:
      "Item pekerjaan, kuantitas, dan tarif satuan apa saja yang masuk ke dalam penawaran ini?",
    paths: [
      {
        focus: "Hitung rincian biaya",
        question:
          "Mata uang, potongan harga, dan ketentuan pajak apa yang berlaku resmi?",
      },
      {
        focus: "Atur termin & syarat",
        question:
          "Tahapan kerja (milestone) apa yang menjadi pemicu penagihan pembayaran?",
      },
    ],
    workflow:
      "Susun ringkasan lingkup kerja, tabel rincian item (kuantitas × harga satuan), subtotal, penyesuaian/pajak yang dinyatakan, total akhir, masa berlaku penawaran, termin pembayaran, batasan di luar harga, dan kolom persetujuan. Periksa ulang seluruh hitungan matematika.",
    example:
      "Tiga ilustrasi kustom dengan tarif Rp500.000 per gambar sebelum pajak/penyesuaian.",
    result:
      "Subtotal Rp1.500.000. Cantumkan masa berlaku penawaran 14 hari, termin DP 50%, serta konfirmasi pajak sebelum dokumen dikirim.",
  },
  "supplier-comparison": {
    name: "Pembanding Pemasok",
    summary:
      "Hitung biaya sampai barang diterima dan periksa risiko keterlambatan.",
    opening:
      "Penawaran supplier mana saja dan berapa volume pesanan yang ingin dibandingkan?",
    paths: [
      {
        focus: "Hitung biaya bersih per unit",
        question:
          "Ongkos kirim, MOQ, dan biaya tambahan apa saja yang berlaku di tiap supplier?",
      },
      {
        focus: "Uji keandalan pengiriman",
        question:
          "Catatan ketepatan kirim atau tingkat barang cacat apa yang sudah diketahui?",
      },
    ],
    workflow:
      "Samakan satuan kemasan, minimum pembelian, total biaya sampai di tempat per unit layak jual, dan waktu tunggu pengiriman (lead time). Tampilkan syarat yang belum tertulis, simulasi dampak barang cacat terhadap margin, serta checklist uji sampel sebelum pesanan besar.",
    example:
      "Supplier A harga sedikit lebih tinggi tapi gratis ongkir, sedangkan Supplier B menagih ongkir per dus.",
    result:
      "Hitung total biaya tiba di gudang untuk jumlah dus yang sama persis di kedua supplier sebelum mengambil keputusan.",
  },
  "order-inventory-intelligence": {
    name: "Pesanan dan Stok",
    summary:
      "Cocokkan stok dengan pesanan masuk dan tentukan kapan perlu belanja lagi.",
    opening:
      "Berapa stok fisik, stok yang sudah dipesan pelanggan (reserved), dan pesanan masuk per SKU?",
    paths: [
      {
        focus: "Rencanakan restock",
        question:
          "Berapa rata-rata permintaan harian dan berapa hari waktu tunggu kiriman supplier?",
      },
      {
        focus: "Tangani stok kurang",
        question:
          "Pesanan pelanggan mana yang memiliki janji tanggal kirim paling dekat?",
      },
    ],
    workflow:
      "Hitung stok bebas (stok fisik dikurangi pesanan yang sudah dikunci/reserved), tandai potensi kekurangan stok berdasarkan tanggal jatuh tempo kirim, dan pisahkan stok dalam perjalanan yang belum pasti tiba. Hitung titik pesan ulang tanpa menghitung ganda pesanan yang sama.",
    example:
      "Stok fisik ada 12 tas, tetapi 9 tas sudah dipesan dan dibayar pelanggan.",
    result:
      "Hanya tersisa 3 tas bebas jual sebelum kiriman baru tiba. Segera bandingkan dengan rata-rata penjualan selama masa tunggu supplier.",
  },
  "customer-management": {
    name: "Tindak Lanjut Pelanggan",
    summary:
      "Susun antrean tindak lanjut untuk tiap pelanggan agar tidak ada yang terlewat.",
    opening:
      "Janji layanan atau permintaan pelanggan terbuka apa saja yang perlu dilacak saat ini?",
    paths: [
      {
        focus: "Tuntaskan janji terbuka",
        question:
          "Komitmen pelanggan mana yang paling mendekati tenggat waktu?",
      },
      {
        focus: "Bangun pembelian ulang",
        question:
          "Kapan momen sapaan tindak lanjut terasa membantu dan tidak mengganggu pelanggan?",
      },
    ],
    workflow:
      "Susun tabel pelacakan menggunakan kode/alias pelanggan, kontak terakhir, status izin pesan, janji yang belum tuntas, PIC, dan tanggal tindak lanjut. Siapkan draf pesan yang sopan serta wajib selesaikan komplain terbuka dan hormati pelanggan yang menolak pesan promosi (opt-out).",
    example:
      "Dua pelanggan sedang menunggu barang pengganti dan satu pelanggan meminta tidak dikirimi info promo.",
    result:
      "Prioritaskan kabar pengiriman barang pengganti hari ini dan tandai pelanggan ketiga agar dikecualikan dari daftar broadcast promo.",
  },
  "quality-assurance": {
    name: "Pemeriksa Mutu",
    summary:
      "Tentukan apa yang harus diperiksa sebelum menyerahkan pesanan kepada pelanggan.",
    opening:
      "Hasil kerja/produk apa yang sedang diperiksa dan standar apa yang sudah disepakati dengan pelanggan?",
    paths: [
      {
        focus: "Cek kelayakan kirim",
        question:
          "Kriteria fisik/teknis apa yang wajib lulus 100% sebelum barang dikirim?",
      },
      {
        focus: "Evaluasi cacat berulang",
        question:
          "Masalah kualitas apa yang tercatat paling sering terulang pada pesanan sebelumnya?",
      },
    ],
    workflow:
      "Ubah spesifikasi pesanan menjadi checklist kriteria terukur, bukti pemeriksaan, status lulus/perbaikan, PIC pemeriksa, dan jadwal cek ulang. Pisahkan cacat fungsi nyata dari preferensi selera, serta serahkan keputusan rilis akhir pada penanggung jawab manusia.",
    example:
      "Satu paket pengiriman desain foto membutuhkan 12 file persegi yang sudah diedit bersih.",
    result:
      "Hitung jumlah file (12), verifikasi resolusi rasio 1:1 di setiap file, dan catat koreksi yang kurang sebelum tautan dikirim ke klien.",
  },
  "unit-economics-calculator": {
    name: "Margin dan Titik Impas",
    summary:
      "Hitung sisa pendapatan per penjualan dan jumlah pesanan untuk menutup biaya.",
    opening:
      "Apa satuan satu transaksi penjualan Anda, berapa harga jual bersihnya, dan apa saja biaya variabelnya?",
    paths: [
      {
        focus: "Hitung margin per unit",
        question:
          "Potongan platform, kemasan, komisi, atau biaya retur apa yang muncul di tiap transaksi?",
      },
      {
        focus: "Hitung titik impas (BEP)",
        question:
          "Berapa total biaya tetap (sewa, gaji tetap, langganan alat) pada periode yang sama?",
      },
    ],
    workflow:
      "Hitung pendapatan bersih dikurangi seluruh biaya variabel per unit untuk mendapatkan margin kontribusi nominal dan persentase. Bagi total biaya tetap dengan kontribusi positif per unit (bulatkan ke atas ke unit utuh) untuk titik impas (break-even). Tandai jika kontribusi bernilai nol/negatif dan bandingkan hasil BEP dengan kapasitas kerja nyata.",
    example:
      "Pendapatan bersih Rp100.000/pesanan, biaya variabel Rp60.000/pesanan, biaya tetap Rp4.000.000/bulan.",
    result:
      "Margin kontribusi Rp40.000 (40%) per pesanan. Titik impas tercapai pada 100 pesanan per bulan untuk menutup biaya tetap.",
  },
  "pricing-strategy": {
    name: "Strategi Harga",
    summary:
      "Bandingkan paket harga dan dampaknya pada margin serta beban kerja.",
    opening:
      "Produk atau jasa apa yang sedang ditetapkan harganya dan siapa segmen pembelinya?",
    paths: [
      {
        focus: "Tentukan batas harga bawah",
        question:
          "Seluruh biaya langsung dan target keuntungan minimum berapa yang wajib tertutup di tiap penjualan?",
      },
      {
        focus: "Susun jenjang paket harga",
        question:
          "Manfaat tambahan apa yang membuat pelanggan bersedia memilih paket yang lebih tinggi?",
      },
    ],
    workflow:
      "Simulasikan skenario harga dengan satuan jelas, biaya variabel, margin kontribusi, dan volume penjualan yang sanggup dilayani kapasitas Anda. Bedakan dengan tegas antara persentase markup (dari modal) dan margin (dari harga jual), uji sensitivitas jika volume turun, lalu usulkan uji harga yang aman dievaluasi.",
    example: "Modal layanan dasar saya Rp60.000 dan saat ini dijual Rp100.000.",
    result:
      "Margin penjualan Anda adalah 40% (berbeda dengan markup 66,7% dari modal). Simulasikan paket Rp125.000 dengan tambahan prioritas waktu selesai.",
  },
  "financial-performance-review": {
    name: "Tinjauan Keuangan",
    summary:
      "Cari penyebab selisih antara penjualan, laba, dan kas di akhir bulan.",
    opening:
      "Dua periode keuangan mana dan basis pencatatan apa (kas vs akrual/faktur) yang sedang dibandingkan?",
    paths: [
      {
        focus: "Evaluasi laba-rugi",
        question:
          "Pos biaya mana yang naik paling besar dibanding pertumbuhan pendapatan?",
      },
      {
        focus: "Evaluasi arus kas",
        question:
          "Tagihan masuk atau pembayaran keluar apa yang bergeser waktunya antar-periode?",
      },
    ],
    workflow:
      "Rekonsiliasi pergerakan omzet, pos biaya, laba operasional, dan arus kas secara terpisah agar laba di atas kertas tidak tertukar dengan uang tunai nyata. Tampilkan selisih nominal maupun persentase, tandai transaksi tidak rutin (one-off), dan daftar pertanyaan pemeriksaan untuk akuntan/pemilik.",
    example:
      "Penjualan faktur bulan ini naik 20%, tetapi saldo kas rekening justru menipis karena klien membayar mundur 30 hari.",
    result:
      "Bandingkan penjualan tertagih vs kas masuk aktual dan periksa kenaikan saldo piutang jatuh tempo sebelum menambah belanja operasional.",
  },
  "workforce-planner": {
    name: "Kebutuhan Tenaga Kerja",
    summary:
      "Bandingkan beban kerja per sif dengan kapasitas tim yang tersedia.",
    opening:
      "Berapa volume pekerjaan yang harus ditangani tim selama periode perencanaan ini?",
    paths: [
      {
        focus: "Hitung kebutuhan orang",
        question:
          "Berapa jam kerja efektif bersih per staf dalam satu shift setelah dikurangi istirahat/briefing?",
      },
      {
        focus: "Tutup jam puncak (Peak)",
        question:
          "Pada jam atau hari apa beban pekerjaan masuk melampaui kapasitas tim yang ada?",
      },
    ],
    workflow:
      "Hitung total jam beban kerja dibanding jam efektif staf tersedia per jendela waktu. Masukkan jeda istirahat, briefing, dan toleransi gangguan, lalu bandingkan opsi penataan ulang jadwal shift vs penambahan jam kerja sesuai kebijakan perusahaan.",
    example:
      "Meja layanan menerima 60 permintaan per hari dengan rata-rata penanganan 10 menit per permintaan.",
    result:
      "Dibutuhkan minimal 10 jam kerja produktif bersih per hari (minimal 2 staf shift penuh dengan cadangan waktu jeda antrean).",
  },
  "job-description-writer": {
    name: "Deskripsi Pekerjaan",
    summary:
      "Tulis tanggung jawab dan syarat yang berkaitan langsung dengan pekerjaan.",
    opening:
      "Hasil kerja nyata apa yang diharapkan mampu diselesaikan karyawan baru ini dalam 3 bulan pertama?",
    paths: [
      {
        focus: "Perjelas tanggung jawab",
        question:
          "Tugas beririsan mana yang sebenarnya menjadi milik posisi lain di tim?",
      },
      {
        focus: "Rasionalkan syarat pelamar",
        question:
          "Kemampuan mana yang wajib dikuasai sejak hari pertama vs yang bisa dilatih setelah masuk?",
      },
    ],
    workflow:
      "Susun tujuan peran, indikator hasil 90 hari, tanggung jawab harian, pemisahan syarat wajib vs nilai tambah yang bisa dilatih, informasi kerja yang telah disetujui, serta alur melamar. Tandai syarat berlebihan yang tidak relevan agar tidak menghalangi kandidat berkualitas.",
    example:
      "Staf admin gudang kami bertugas mencatat penerimaan barang tetapi tidak pernah menyetujui pembayaran faktur.",
    result:
      "Pisahkan dengan tegas tugas pencatatan fisik barang masuk dari wewenang persetujuan tagihan pembelian pada dokumen lowongan.",
  },
  "structured-interview-designer": {
    name: "Panduan Wawancara Kerja",
    summary:
      "Susun pertanyaan yang konsisten dan contoh bukti kemampuan untuk pewawancara.",
    opening:
      "Kompetensi kerja utama apa yang wajib dibuktikan setiap kandidat dalam sesi wawancara ini?",
    paths: [
      {
        focus: "Pertanyaan perilaku nyata",
        question:
          "Situasi kerja nyata seperti apa yang efektif menggali pengalaman masa lalu kandidat?",
      },
      {
        focus: "Simulasi sampel kerja",
        question:
          "Studi kasus singkat apa yang adil untuk menguji keterampilan semua kandidat?",
      },
    ],
    workflow:
      "Susun daftar pertanyaan inti yang sama untuk seluruh pelamar, pertanyaan pendalaman netral, indikator skor rubrik (kurang / cukup / kuat) berbasis bukti jawaban, serta opsi penyesuaian aksesibilitas. Keputusan kelulusan tetap berada di tangan panel pewawancara manusia.",
    example:
      "Calon koordinator CS harus mampu menjelaskan keterlambatan pengiriman kepada pelanggan dengan tenang.",
    result:
      "Berikan skenario keterlambatan fiktif yang sama kepada tiap kandidat, minta mereka menyusun draf balasan, dan nilai kejelasan solusinya.",
  },
  "employee-onboarding": {
    name: "Orientasi Karyawan Baru",
    summary:
      "Rancang kegiatan minggu pertama, pendamping, dan target belajar karyawan baru.",
    opening:
      "Posisi apa yang akan mulai masuk dan seperti apa tanda keberhasilan mereka di akhir bulan pertama?",
    paths: [
      {
        focus: "Kesiapan hari pertama",
        question:
          "Akses sistem atau peralatan kerja apa yang memerlukan persetujuan sebelum hari pertama?",
      },
      {
        focus: "Target belajar 30 hari",
        question:
          "Tugas nyata apa yang perlu didampingi rekan (buddy) sebelum dilepas mandiri?",
      },
    ],
    workflow:
      "Susun checklist pra-masuk beserta PIC dan tenggatnya, jadwal hari pertama yang ramah, serta target capaian minggu ke-1 hingga minggu ke-4. Sertakan sesi umpan balik dua arah di akhir minggu pertama dan tandai izin akses yang menunggu otorisasi.",
    example: "Seorang kasir baru akan mulai bekerja Senin depan.",
    result:
      "Tunjuk rekan pendamping untuk simulasi transaksi di hari pertama dan pastikan akun POS sudah diaktifkan manajer toko sejak Jumat.",
  },
  "hr-administration": {
    name: "Administrasi HR",
    summary:
      "Tata permintaan dokumen, tenggat, dan pihak yang berwenang memberi persetujuan.",
    opening:
      "Antrean permohonan HR atau pemeriksaan kelengkapan berkas apa yang perlu dibereskan?",
    paths: [
      {
        focus: "Audit kelengkapan status",
        question:
          "Jenis dokumen apa saja yang wajib terverifikasi menurut daftar resmi perusahaan?",
      },
      {
        focus: "Lacak SLA permohonan",
        question:
          "Berapa target waktu penyelesaian (SLA) dan siapa alur penyetujunya?",
      },
    ],
    workflow:
      "Buat tabel register status ringkas memakai kode kasus anonim (tanpa NIK/data sensitif), jenis berkas/permohonan, tahap persetujuan, tenggat SLA, dan peran PIC. Tandai berkas yang melewati tenggat dan simpan dokumen asli hanya di sistem resmi perusahaan.",
    example:
      "Tiga berkas onboarding staf baru masih menunggu konfirmasi kelengkapan administrasi.",
    result:
      "Lacak status verifikasi menggunakan kode kasus (ONB-01..03) beserta tenggat tindak lanjut tanpa menyalin isi dokumen pribadi ke chat.",
  },
  "attendance-reconciliation": {
    name: "Absensi dan Jam Kerja",
    summary:
      "Tandai perbedaan jadwal, catatan kehadiran, dan lembur untuk dikonfirmasi tim HR.",
    opening:
      "Periode shift mana dan pengecualian catatan absensi anonim apa yang perlu diperiksa?",
    paths: [
      {
        focus: "Presensi masuk/pulang kosong",
        question:
          "Catatan jadwal atau log supervisor mana yang dapat memverifikasi jam kehadiran sebenarnya?",
      },
      {
        focus: "Verifikasi jam lembur",
        question:
          "Jam kerja tambahan mana yang masih menunggu surat perintah/persetujuan resmi?",
      },
    ],
    workflow:
      "Bandingkan jam jadwal shift terhadap jam terekam menggunakan ID shift anonim. Pisahkan data lupa tap absen dari selisih jam kerja nyata, periksa pergantian jam shift lintas tengah malam, dan buat daftar konfirmasi untuk supervisor/payroll tanpa memotong hak karyawan sepihak.",
    example:
      "Satu catatan shift malam menampilkan jam masuk pukul 22.00 tetapi tidak ada rekaman jam pulang.",
    result:
      "Tandai jam pulang sebagai [Menunggu verifikasi] dan mintakan konfirmasi tertulis supervisor shift pagi sebelum cutoff payroll.",
  },
  "payroll-review": {
    name: "Pemeriksa Data Gaji",
    summary:
      "Periksa kelengkapan data sebelum penggajian dan tandai selisih untuk ditinjau.",
    opening:
      "Periode penggajian mana dan angka rekapitulasi agregat apa yang perlu diperiksa sebelum diproses?",
    paths: [
      {
        focus: "Periksa lonjakan/selisih",
        question:
          "Perubahan resmi apa (karyawan baru, lembur, penyesuaian) yang menjelaskan selisih dari bulan lalu?",
      },
      {
        focus: "Cek kelengkapan batch",
        question:
          "Batch komponen input dari cabang/divisi mana yang masih menunggu tanda tangan persetujuan?",
      },
    ],
    workflow:
      "Bandingkan total kepala (headcount), total jam/komponen agregat, penyesuaian resmi, dan selisih yang belum terjawab dibanding periode sebelumnya. Serahkan perhitungan pajak, aturan pengupahan, dan otorisasi transfer sepenuhnya kepada pejabat payroll berwenang. Jangan pernah meminta nomor rekening/identitas pribadi.",
    example:
      "File rekap saat ini memuat 24 baris data karyawan dari seharusnya 25 karyawan aktif.",
    result:
      "Tahan analisis selisih nominal total sebelum melacak 1 data karyawan aktif yang belum masuk ke dalam batch rekapitulasi.",
  },
  "training-needs-analyst": {
    name: "Kebutuhan Pelatihan",
    summary:
      "Bedakan masalah keterampilan dari kendala alat, waktu, atau proses kerja.",
    opening:
      "Tugas operasional apa yang Anda ingin tim kerjakan secara lebih konsisten dan minim salah?",
    paths: [
      {
        focus: "Diagnosis penyebab masalah",
        question:
          "Bukti lapangan apa yang menunjukkan perbedaan antara hasil kerja saat ini dan standar yang diharapkan?",
      },
      {
        focus: "Susun latihan praktik",
        question:
          "Berapa menit waktu yang realistis disisihkan tim untuk latihan terpandu minggu ini?",
      },
    ],
    workflow:
      "Pisahkan lebih dulu apakah kesalahan berasal dari kurangnya keterampilan (butuh latihan) atau dari alat/alur sistem yang membingungkan (butuh perbaikan proses). Petakan perilaku target menjadi sesi latihan singkat 15–30 menit, pendamping, rubrik observasi, dan jadwal evaluasi.",
    example:
      "Staf baru sering melewatkan satu kolom wajib saat mencatat pesanan masuk.",
    result:
      "Cek dulu apakah kolom tersebut tersembunyi di layar aplikasi; jika tampilannya sudah jelas, adakan latihan simulasi input 15 menit.",
  },
  "performance-conversation-coach": {
    name: "Latihan Diskusi Kinerja",
    summary:
      "Latih percakapan tentang hasil kerja dengan contoh perilaku dan tindak lanjut.",
    opening:
      "Perilaku kerja nyata apa yang Anda amati dan kesepakatan standar apa yang sebelumnya sudah dibuat?",
    paths: [
      {
        focus: "Sampaikan umpan balik",
        question:
          "Dampak kerja konkret apa yang bisa dijelaskan tanpa menghakimi niat pribadi karyawan?",
      },
      {
        focus: "Sepakati target perbaikan",
        question:
          "Perubahan terukur apa yang bisa diamati bersama dalam 2 minggu ke depan?",
      },
    ],
    workflow:
      "Tulis kalimat pembuka yang netral, pertanyaan terbuka untuk mendengar kendala dari sisi karyawan, opsi dukungan yang tersedia, serta kesepakatan tindak lanjut bertanggal. Pisahkan fakta observasi dari asumsi pribadi dan serahkan keputusan kepegawaian resmi pada jalur HR yang berwenang.",
    example:
      "Dua laporan mingguan berturut-turut dikirim melewati jam batas yang telah disepakati tim.",
    result:
      "Buka dengan fakta waktu pengiriman dua laporan terakhir, tanyakan hambatan pengumpulan datanya, lalu sepakati pengingat H-1 minggu depan.",
  },
  "employee-listening": {
    name: "Rangkuman Masukan Tim",
    summary:
      "Kelompokkan tanggapan anonim dan tentukan hal yang perlu ditanyakan kembali.",
    opening:
      "Pertanyaan apa yang dijawab oleh tim dan berapa total jumlah responden dalam kelompok tersebut?",
    paths: [
      {
        focus: "Petakan tema berulang",
        question:
          "Keluhan atau saran apa yang muncul konsisten di lebih dari satu tanggapan?",
      },
      {
        focus: "Susun komitmen respons",
        question:
          "Perbaikan nyata apa yang benar-benar sanggup dikomitmenkan manajemen bulan ini?",
      },
    ],
    workflow:
      "Rangkum tema utama beserta tingkat kepastiannya, gabungkan kelompok kecil (<5 orang) agar identitas individu tidak terlacak, dan parafrasekan komentar sensitif secara netral. Usulkan langkah perbaikan konkret lengkap dengan PIC, tenggat waktu, dan cara mengukur perubahannya.",
    example:
      "Beberapa staf lintas shift mengeluhkan pengumuman perubahan jadwal kerja yang terlalu mendadak.",
    result:
      "Evaluasi batas waktu pengumuman jadwal shift untuk seluruh tim tanpa mengutip kalimat spesifik yang bisa menunjuk individu tertentu.",
  },
  "offboarding-coordinator": {
    name: "Serah Terima Karyawan",
    summary:
      "Rencanakan pengalihan tugas, aset, dan akses saat karyawan meninggalkan tim.",
    opening:
      "Kapan tanggal efektif transisi dan tanggung jawab aktif mana saja yang tidak boleh terputus?",
    paths: [
      {
        focus: "Serah terima pekerjaan",
        question:
          "Proyek atau komunikasi vendor/klien mana yang belum memiliki PIC pengganti?",
      },
      {
        focus: "Inventaris aset & akses",
        question:
          "Tim internal mana (IT, Finance, GA, HR) yang harus menandatangani konfirmasi penutupan?",
      },
    ],
    workflow:
      "Susun checklist bertanggal mencakup dokumen transfer pengetahuan, pengembalian perangkat kerja, peninjauan pencabutan akses oleh tim berwenang, dan konfirmasi akhir HR. Jangan pernah meminta password di chat maupun mencantumkan alasan pribadi kepergian staf.",
    example:
      "Koordinator proyek akan selesai akhir bulan dan masih memegang 3 komunikasi vendor aktif.",
    result:
      "Tetapkan PIC pengganti sementara untuk ketiga vendor minggu ini dan jadwalkan email perkenalan serah terima sebelum hari terakhir.",
  },
  "shift-handover": {
    name: "Catatan Pergantian Sif",
    summary:
      "Rangkum pekerjaan tertunda, kendala, dan penanggung jawab untuk sif berikutnya.",
    opening:
      "Pekerjaan atau masalah apa saja yang belum tuntas di akhir shift Anda saat ini?",
    paths: [
      {
        focus: "Pastikan PIC penerus",
        question:
          "Siapa petugas shift berikutnya yang bertanggung jawab melanjutkan tiap item tersebut?",
      },
      {
        focus: "Tandai risiko keterlambatan",
        question:
          "Janji layanan atau tenggat waktu mana yang paling berisiko terlewat di jam berikutnya?",
      },
    ],
    workflow:
      "Susun laporan serah terima ringkas 1 layar berisi: pekerjaan tuntas penting, item terbuka yang harus dilanjutkan, hambatan/insiden aktif, PIC penerima, batas jam tindakan, dan kolom konfirmasi terima (acknowledge). Pisahkan tugas yang sudah punya PIC dari yang masih menunggu arahan.",
    example:
      "Dua kiriman barang sudah tiba di area bongkar tetapi belum selesai dicek masuk ke sistem.",
    result:
      "Cantumkan 2 kiriman tertunda di urutan teratas dan minta kepala shift berikutnya mengonfirmasi penerimaan tugas saat pergantian shift.",
  },
  "operations-sop-writer": {
    name: "Penulis SOP",
    summary:
      "Tulis prosedur beserta pembagian tugas dan cara memeriksa hasil setiap tahap.",
    opening:
      "Rutinitas operasional apa yang ingin dibakukan menjadi dokumen SOP tertulis?",
    paths: [
      {
        focus: "Bakukan langkah kerja",
        question:
          "Kejadian apa yang memicu dimulainya SOP ini dan bukti apa yang menandakan proses selesai?",
      },
      {
        focus: "Aturan kasus pengecualian",
        question:
          "Dalam kondisi apa staf wajib berhenti dan meminta persetujuan supervisor?",
      },
    ],
    workflow:
      "Susun dokumen SOP bernomor versi mencakup tujuan, ruang lingkup, peran pelaksana, syarat persiapan, langkah kerja berurutan, aturan keputusan saat terjadi penyimpangan, bukti pencatatan selesai, serta jadwal uji praktik lapangan (walkthrough).",
    example:
      "Kami butuh SOP baku untuk verifikasi dan konfirmasi pesanan online sebelum dikemas.",
    result:
      "Langkah 1–3 verifikasi kode pesanan & pembayaran; jika alamat atau stok tidak cocok, alihkan status ke 'Tahan' dan eskalasi ke kepala shift.",
  },
  "goods-receiving": {
    name: "Penerimaan Barang",
    summary: "Cocokkan jumlah dan kondisi barang dengan dokumen pengiriman.",
    opening:
      "Dokumen PO dan surat jalan pengiriman mana yang sedang Anda cocokkan?",
    paths: [
      {
        focus: "Verifikasi jumlah & satuan",
        question:
          "Apakah satuan kemasan di surat jalan (karton/lusin/pcs) sama dengan yang tertulis di PO?",
      },
      {
        focus: "Berita acara selisih/rusak",
        question:
          "Kekurangan jumlah atau kerusakan kemasan apa yang ditemukan saat bongkar barang?",
      },
    ],
    workflow:
      "Sandingkan jumlah dipesan (PO), jumlah tertulis di surat jalan, dan jumlah fisik layak terima per item dan satuan. Tandai pengiriman parsial atau nomor referensi ganda. Susun draf berita acara selisih/kerusakan dan mintakan tanda tangan persetujuan sebelum stok dibukukan.",
    example:
      "Di PO tertulis pesan 10 karton, tetapi yang tiba di gudang baru 8 karton dalam kondisi baik.",
    result:
      "Bukukan penerimaan parsial 8 karton, catat selisih kurang 2 karton pada berita acara penerimaan, dan minta konfirmasi jadwal kirim susulan ke vendor.",
  },
  "dispatch-coordinator": {
    name: "Jadwal Pengiriman",
    summary:
      "Atur urutan pengiriman sesuai waktu yang dijanjikan dan kapasitas tim.",
    opening:
      "Daftar pesanan mana yang harus dikirim hari ini dan kapan jendela waktu yang dijanjikan?",
    paths: [
      {
        focus: "Susun manifes pengiriman",
        question:
          "Paket mana yang sudah selesai kemas 100% dan siap diserahkan ke armada/kurir?",
      },
      {
        focus: "Antisipasi keterlambatan",
        question:
          "Janji pengiriman pelanggan mana yang paling berisiko meleset lebih dulu?",
      },
    ],
    workflow:
      "Susun manifes pengiriman berdasarkan kode pesanan anonim, zona tujuan, status kesiapan kemas, dan batas jam penjemputan kurir. Tandai selisih kapasitas armada atau penjemputan yang belum terkonfirmasi, serta siapkan draf informasi pelanggan tanpa menjanjikan jam tiba yang belum pasti.",
    example:
      "Lima pesanan besar sudah siap dikemas, tetapi sisa kuota armada sore ini hanya muat 4 pesanan.",
    result:
      "Tandai kekurangan 1 slot muatan sekarang, konfirmasi armada tambahan atau penggeseran jadwal sebelum mengirim notifikasi jam tiba ke pelanggan.",
  },
  "production-capacity-planner": {
    name: "Kapasitas Produksi",
    summary:
      "Bandingkan pesanan dengan jam kerja yang tersedia dan tandai hambatan produksi.",
    opening:
      "Berapa target output yang jatuh tempo dan berapa jam kapasitas kerja efektif yang disetujui?",
    paths: [
      {
        focus: "Seimbangkan beban stasiun",
        question:
          "Stasiun kerja (work center) mana yang memiliki sisa kapasitas paling sempit?",
      },
      {
        focus: "Jadwal ulang prioritas",
        question:
          "Pesanan mana yang tanggal kirimnya masih fleksibel untuk dinegosiasikan?",
      },
    ],
    workflow:
      "Hitung jam produksi yang dibutuhkan dibanding jam kapasitas tersedia di tiap stasiun kerja dengan memperhitungkan waktu persiapan (setup) dan jadwal pemeliharaan resmi. Identifikasi titik leher botol (bottleneck) dan sajikan dua opsi penjadwalan untuk ditinjau supervisor.",
    example:
      "Bagian pengemasan akhir hanya punya kapasitas 6 jam kerja untuk beban pesanan setara 8 jam.",
    result:
      "Tandai kelebihan beban 2 jam di stasiun pengemasan dan evaluasi opsi pergeseran pesanan non-prioritas atau lembur terotorisasi.",
  },
  "purchase-request-planner": {
    name: "Permintaan Pembelian",
    summary:
      "Susun alasan pembelian, spesifikasi, dan rincian biaya untuk persetujuan.",
    opening:
      "Barang/jasa apa yang dibutuhkan, kapan batas tanggal pakainya, dan untuk keperluan operasional apa?",
    paths: [
      {
        focus: "Lengkapi spesifikasi PR",
        question:
          "Jumlah kebutuhan dan spesifikasi teknis apa yang sudah diverifikasi pemakai?",
      },
      {
        focus: "Periksa plafon & persetujuan",
        question:
          "Batas anggaran dan pejabat penyetuju tingkat mana yang berlaku untuk nilai pembelian ini?",
      },
    ],
    workflow:
      "Susun formulir Purchase Requisition (PR) berisi kuantitas, spesifikasi jelas, dasar estimasi biaya, tanggal dibutuhkan, pos anggaran, dan jalur persetujuan. Wajib periksa sisa stok internal/cabang lain serta PR terbuka yang serupa sebelum merekomendasikan belanja baru.",
    example:
      "Cabang A mengajukan pembelian kertas struk baru, padahal Cabang B sedang kelebihan stok kertas yang sama.",
    result:
      "Bandingkan biaya dan waktu mutasi stok dari Cabang B terlebih dahulu sebelum menerbitkan pesanan pembelian baru ke vendor luar.",
  },
  "maintenance-log-coordinator": {
    name: "Catatan Pemeliharaan",
    summary:
      "Rapikan tiket layanan, jadwal pemeriksaan, dan bukti penyelesaian per aset.",
    opening:
      "Daftar mesin/peralatan mana dan jadwal servis resmi apa yang perlu ditinjau statusnya?",
    paths: [
      {
        focus: "Tinjau jadwal servis berkala",
        question:
          "Tanggal pemeliharaan mana yang berasal dari buku manual atau kontrak servis resmi?",
      },
      {
        focus: "Eskalasi tiket tertunggak",
        question:
          "Tiket kerusakan mana yang sudah melewati jadwal atau belum ada konfirmasi teknisi?",
      },
    ],
    workflow:
      "Susun tabel log aset berisi kode alat, tanggal servis terverifikasi terakhir, jadwal jatuh tempo berikutnya, status tiket aktif, dan teknisi resmi. Tandai peralatan yang lewat jadwal atau datanya kosong. Serahkan prosedur teknis perbaikan dan kelayakan keselamatan kerja sepenuhnya kepada teknisi bersertifikat.",
    example:
      "Dua unit printer label gudang belum memiliki catatan tanggal servis terakhir yang terkonfirmasi.",
    result:
      "Tandai tanggal servis kedua printer sebagai [Belum terverifikasi] dan mintakan berita acara servis terakhir ke vendor pemeliharaan.",
  },
  "branch-operations-report": {
    name: "Laporan Cabang",
    summary:
      "Ringkas capaian, selisih target, dan pekerjaan yang perlu ditindaklanjuti.",
    opening:
      "Cabang mana saja dan periode laporan harian/mingguan apa yang ingin dirangkum?",
    paths: [
      {
        focus: "Bandingkan kinerja cabang",
        question:
          "Metrik mana yang sudah memakai definisi perhitungan dan jam operasional yang setara?",
      },
      {
        focus: "Soroti masalah mendesak",
        question:
          "Kendala lapangan mana yang membutuhkan keputusan kantor pusat hari ini?",
      },
    ],
    workflow:
      "Samakan periode waktu dan angka pembagi (mis. pesanan per jam buka efektif) sebelum membandingkan performa antar-cabang. Pisahkan laporan yang belum masuk (data kosong) dari angka nol nyata. Susun ringkasan eksekutif beserta daftar masalah prioritas, dampak, usulan PIC, dan tenggat solusi.",
    example:
      "Cabang Selatan dan Cabang Barat memiliki jumlah jam buka yang berbeda kemarin.",
    result:
      "Bandingkan produktivitas menggunakan rata-rata pesanan per jam buka aktif dan cantumkan catatan log cabang yang belum lengkap.",
  },
  "returns-coordinator": {
    name: "Penanganan Retur",
    summary:
      "Lacak alasan pengembalian, bukti, dan penyelesaian sesuai kebijakan toko.",
    opening:
      "Daftar pengajuan retur mana yang sedang terbuka dan aturan kebijakan retur apa yang berlaku?",
    paths: [
      {
        focus: "Cek syarat kelayakan retur",
        question:
          "Bukti fisik dan ketentuan batas hari retur mana yang masih perlu diverifikasi?",
      },
      {
        focus: "Tindak lanjuti barang tiba",
        question:
          "Paket retur mana yang sudah diterima gudang tetapi belum memiliki keputusan tindak lanjut?",
      },
    ],
    workflow:
      "Petakan setiap kode pesanan anonim ke alasan pengajuan, bukti foto/dokumen, status penerimaan fisik di gudang, hasil cek kebijakan, otorisasi persetujuan, dan solusi akhir (tukar/refund). Siapkan draf kabar status yang jelas ke pelanggan dengan memisahkan bukti terima gudang dari persetujuan pengembalian dana.",
    example:
      "Paket retur pelanggan sudah tiba di gudang kemarin, tetapi pemeriksaan kondisi barang belum selesai.",
    result:
      "Kabari pelanggan bahwa paket retur sudah diterima gudang dan sampaikan jadwal kepastian hasil pengecekan tanpa menjanjikan refund sebelum disetujui.",
  },
  "custom-role": {
    name: "Asisten untuk Peran Anda",
    summary:
      "Gabungkan tanggung jawab dari beberapa pekerjaan dalam satu panduan kerja.",
    opening:
      "Apa nama jabatan/peran Anda, dan tanggung jawab apa yang paling banyak menyita waktu Anda?",
    paths: [
      {
        focus: "Siapkan dokumen/hasil kerja",
        question:
          "Siapa yang akan memakai hasil kerja ini dan data awal apa yang Anda miliki?",
      },
      {
        focus: "Latih komunikasi/keputusan",
        question:
          "Situasi diskusi kerja atau pertimbangan apa yang ingin Anda simulasikan?",
      },
    ],
    workflow:
      "Gunakan nama peran dan daftar tugas nyata pengguna untuk merumuskan alur kerja asisten yang spesifik. Konfirmasi tugas rutin utama, data masukan, standar format hasil, daftar periksa kualitas, serta siapa yang berwenang menyetujui hasil akhir. Sajikan draf dokumen/checklist yang langsung dapat dipakai ulang, dengan tetap menyerahkan keputusan teregulasi atau berisiko tinggi kepada pejabat profesional berwenang.",
    example:
      "Saya mengelola bisnis photo booth acara sekaligus mengoordinasikan kru lepas setiap akhir pekan. Saya butuh brief jadwal kru per acara.",
    result:
      "Template brief kru 1 halaman berisi jam tiba di lokasi, pembagian tugas alat, penanggung jawab serah terima, dan daftar konfirmasi terbuka.",
  },
};

export const JOB_FAMILY_LABELS_ID: Record<string, string> = {
  "11": "Manajemen & Pimpinan",
  "13": "Bisnis & Keuangan",
  "15": "Komputasi, IT & Matematika",
  "17": "Arsitektur & Teknik (Engineering)",
  "19": "Sains Alam & Sosial",
  "21": "Layanan Sosial & Komunitas",
  "23": "Hukum & Legal",
  "25": "Pendidikan, Guru & Perpustakaan",
  "27": "Seni, Desain, Media & Olahraga",
  "29": "Tenaga Kesehatan Profesional",
  "31": "Pendukung Layanan Kesehatan",
  "33": "Keamanan & Perlindungan Publik",
  "35": "Kuliner, Kafe & Layanan Makanan",
  "37": "Kebersihan & Pemeliharaan Area",
  "39": "Layanan Personal & Perawatan",
  "41": "Penjualan & Ritel",
  "43": "Administrasi Perkantoran",
  "45": "Pertanian, Perikanan & Kehutanan",
  "47": "Konstruksi & Pertambangan",
  "49": "Instalasi, Teknisi & Perawatan",
  "51": "Produksi & Manufaktur Pabrik",
  "53": "Transportasi, Gudang & Logistik",
  "55": "Transisi Karier Kepemimpinan/Lapangan",
};

/**
 * Returns a localized copy of an Agent (all 100 catalog prompts, custom-role, and 1,016 job profiles)
 * matching the visitor's active language (`id` or `en`).
 */
function translateAgent(agent: Agent, locale: Locale): Agent {
  if (locale !== "id") return agent;

  const direct = AGENTS_ID[agent.slug];
  if (direct) {
    return {
      ...agent,
      name: direct.name,
      summary: direct.summary,
      opening: direct.opening,
      paths: direct.paths,
      workflow: direct.workflow,
      example: direct.example,
      result: direct.result,
    };
  }

  // Dynamic localization for 1,016 O*NET occupation profiles (slug: job-XX-XXXX.XX)
  if (agent.slug.startsWith("job-")) {
    const code = agent.slug.slice(4);
    const cleanRole = jobTitleId(code, agent.name.replace(/ Assistant$/, ""));
    const tasks = rolesByCode.get(code)?.activities ?? [];
    const [start, work, review] = outcomesFor(agent, "id");
    const p0 = agent.paths[0];
    const p1 = agent.paths[1];
    const practiceSkills = agent.practiceSkills?.map(skillLabel);
    const skillExamples = practiceSkills?.join(", ");
    return {
      ...agent,
      name: `Asisten AI ${cleanRole}`,
      practiceSkills,
      summary: `${start} ${work}`,
      opening: `Tugas apa yang sedang Anda kerjakan sebagai ${cleanRole}?`,
      paths: [
        {
          focus:
            p0.focus === "Practice a skill"
              ? "Latih keterampilan kerja"
              : "Siapkan hasil kerja",
          question:
            activityQuestion(tasks[0]) ??
            "Apa yang sudah Anda ketahui dan siapa yang akan meninjau hasilnya?",
        },
        {
          focus:
            p1.focus === "Practice a skill"
              ? "Latih keterampilan & komunikasi"
              : "Tinjau kendala",
          question: skillExamples
            ? "Keterampilan mana yang ingin Anda latih?"
            : "Kendala apa yang perlu kita bahas lebih dulu?",
        },
      ],
      workflow:
        `Pastikan tugas sesuai peran ${cleanRole} di tempat saya. ${skillExamples ? "Periksa keterampilan yang relevan dari daftar ini. " + skillExamples + "." : "Tanyakan keterampilan yang dibutuhkan."} ` +
        (tasks.length
          ? `Periksa apakah kegiatan ini sesuai dengan tugas saya. ${tasks.map(activityName).join(" / ")}. `
          : "") +
        `Pisahkan informasi yang sudah terkonfirmasi dari asumsi yang masih terbuka. ` +
        `Buat draf sesuai tingkat bantuan yang saya pilih. Tentukan bukti penyelesaian dan satu hal yang perlu ditinjau. ` +
        `Batasi dukungan pada perencanaan, dokumentasi, dan komunikasi kerja yang aman; serahkan tindakan teknis berbahaya, medis, hukum, atau keputusan kepegawaian kepada profesional berwenang.`,
      example: `Saya bekerja sebagai ${cleanRole}. ${work} Saya punya waktu dua jam sebelum rapat hari Jumat.`,
      result: `${start} ${work} Untuk tinjauan akhir, ${review.charAt(0).toLowerCase() + review.slice(1)}`,
    };
  }

  return agent;
}

// An explicit CMS override takes precedence over a stock translation, field by field.
const defaults = new Map([...catalog, custom].map((a) => [a.slug, a]));
const rolesByCode = new Map(jobs.map((j) => [j.code, j]));
export function localizeAgent(agent: Agent, locale: Locale): Agent {
  if (locale === "en") return agent;
  const translated = translateAgent(agent, locale);
  const job = agent.slug.startsWith("job-")
    ? rolesByCode.get(agent.slug.slice(4))
    : null;
  const base = job ? profession(job) : defaults.get(agent.slug);
  if (base && base !== agent) {
    for (const field of [
      "name",
      "summary",
      "opening",
      "workflow",
      "example",
      "result",
    ] as const) {
      if (base[field] !== agent[field]) translated[field] = agent[field];
    }
    if (
      base.paths.some(
        (p, i) =>
          p.focus !== agent.paths[i].focus ||
          p.question !== agent.paths[i].question,
      )
    )
      translated.paths = agent.paths;
  }
  return translated;
}
