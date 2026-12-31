import type { Agent, Branch } from "./agents";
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

export const OPC_DIVISION_LABELS_ID: Record<string, string> = {
  Strategy: "Strategi Bisnis",
  "Market Research": "Riset Pasar",
  Product: "Produk & Solusi",
  Marketing: "Pemasaran",
  Content: "Konten & Kreatif",
  Sales: "Penjualan",
  "Operations & Customers": "Operasional & Pelanggan",
  Finance: "Keuangan & Harga",
};

/**
 * Complete Bahasa Indonesia localization for all 100 catalog prompts + custom-role.
 */
export const AGENTS_ID: Record<string, LocalizedAgentFields> = {
  "content-strategist": {
    name: "Perancang Strategi Konten",
    summary:
      "Ubah brief produk menjadi jadwal konten seminggu lengkap dengan hook dan ajakan bertindak (CTA) yang jelas.",
    opening: "Produk atau program apa yang ingin Anda promosikan, dan siapa target audiensnya?",
    paths: [
      {
        focus: "Perluas jangkauan",
        question: "Di platform atau kanal mana audiens Anda biasa menemukan ide baru saat ini?",
      },
      {
        focus: "Dorong pendaftaran",
        question: "Tindakan apa yang harus langsung dilakukan audiens setelah melihat konten Anda?",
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
      "Ekstrak keputusan resmi, penanggung jawab (PIC), dan tenggat waktu dari catatan rapat yang berantakan.",
    paths: [
      {
        focus: "Daftar tindakan (Action list)",
        question: "Komitmen mana yang sudah memiliki PIC atau tenggat waktu yang pasti?",
      },
      {
        focus: "Ringkasan keputusan",
        question: "Keputusan mana yang sudah final dan mana yang masih berupa usulan?",
      },
    ],
    opening:
      "Rapat apa yang ingin dirapikan? Tempel catatan mentah atau ringkasan singkat rapat Anda.",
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
      "Susun tahapan rekrutmen karyawan dengan kriteria kerja objektif dan jadwal yang realistis.",
    opening: "Pekerjaan apa yang membutuhkan karyawan baru dan kapan mereka harus mulai bekerja?",
    paths: [
      {
        focus: "Cari kandidat",
        question: "Di kanal mana pelamar yang tepat biasa mencari lowongan kerja?",
      },
      {
        focus: "Susun tahapan seleksi",
        question: "Bukti kemampuan apa yang wajib dikumpulkan di setiap tahap seleksi?",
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
      "Cocokkan hasil hitung fisik (stock opname) dengan catatan kartu stok/sistem gudang.",
    opening: "SKU, lokasi rak/gudang, dan batas waktu (cutoff) mana yang dicakup dalam perhitungan stok ini?",
    paths: [
      {
        focus: "Telusuri selisih stok",
        question: "Penerimaan atau mutasi barang apa yang terjadi mendekati waktu hitung fisik?",
      },
      {
        focus: "Jadwalkan hitung ulang",
        question: "Rak atau zona mana yang memerlukan penghitungan ulang independen?",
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
    name: "Periset Pasar & Kompetitor",
    summary:
      "Bandingkan penawaran kompetitor dan temukan celah pasar yang layak diuji ke pelanggan.",
    opening: "Pasar atau penawaran kompetitor mana yang sedang Anda bandingkan?",
    paths: [
      {
        focus: "Bandingkan harga",
        question: "Satuan paket atau periode langganan apa yang membuat perbandingan harga ini setara?",
      },
      {
        focus: "Cari celah kebutuhan",
        question: "Keluhan atau kebutuhan belum terpenuhi apa yang sering diucapkan pelanggan?",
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
    name: "Asisten Tindak Lanjut Sales",
    summary:
      "Tulis pesan follow-up prospek yang personal dari catatan diskusi dan pertanyaan yang belum terjawab.",
    opening: "Apa yang terjadi pada percakapan terakhir Anda dengan calon pembeli (prospek)?",
    paths: [
      {
        focus: "Jadwalkan panggilan/demo",
        question: "Manfaat konkret apa yang akan didapat calon pembeli dalam sesi singkat 10–15 menit?",
      },
      {
        focus: "Jawab keberatan prospek",
        question: "Kalimat persis apa yang diucapkan calon pembeli terkait kekhawatiran mereka?",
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
    name: "Penyunting Naskah (Copy Editor)",
    summary:
      "Pertajam dan ringkas draf tulisan sambil menjaga akurasi fakta serta gaya bahasa khas Anda.",
    opening: "Draf tulisan apa yang ingin diperbaiki, dan siapa target pembacanya?",
    paths: [
      {
        focus: "Pangkas lebih ringkas",
        question: "Berapa batas jumlah kata yang diinginkan dan detail apa yang wajib dipertahankan?",
      },
      {
        focus: "Pertahankan gaya bahasa",
        question: "Bagian kalimat mana yang paling mencerminkan gaya bicara asli Anda?",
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
    name: "Perencana Pengujian Fitur (QA)",
    summary:
      "Susun skenario uji terima (acceptance test) yang sistematis dari deskripsi fitur aplikasi.",
    opening: "Fitur apa dan perilaku sistem seperti apa yang ingin kita uji?",
    paths: [
      {
        focus: "Cek kesiapan rilis",
        question: "Kegagalan aksi pengguna mana yang wajib membatalkan rilis jika rusak?",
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
    name: "Perencana Peluncuran Produk",
    summary:
      "Susun jadwal mundur dari hari peluncuran menjadi rencana kampanye yang sanggup dieksekusi tim.",
    opening: "Apa yang akan Anda luncurkan dan kapan tanggal rilis resminya?",
    paths: [
      {
        focus: "Bangun antusiasme awal",
        question: "Cuplikan atau bukti apa yang sudah bisa ditunjukkan sebelum hari rilis?",
      },
      {
        focus: "Konversi di hari pertama",
        question: "Apa hambatan terbesar orang untuk langsung membeli di hari peluncuran?",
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
    name: "Perencana Kerja Mingguan",
    summary:
      "Atur tumpukan tugas di sela jadwal rapat tetap dengan alokasi waktu fokus yang realistis.",
    opening: "Tugas-tugas apa saja yang harus diselesaikan minggu ini?",
    paths: [
      {
        focus: "Amankan tenggat waktu",
        question: "Deadline mana yang sama sekali tidak boleh mundur, dan mengapa?",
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
    name: "Analis Wawancara Pengguna",
    summary:
      "Kelompokkan catatan masukan pelanggan menjadi tema pola yang didukung kutipan nyata.",
    opening: "Catatan wawancara mana yang ingin dianalisis? Gunakan kode pembicara anonim (A, B, C).",
    paths: [
      {
        focus: "Temukan pola utama",
        question: "Bagaimana cara Anda memilih responden yang diwawancarai tersebut?",
      },
      {
        focus: "Cari kontradiksi",
        question: "Asumsi tentang pelanggan mana yang paling ingin Anda uji kebenarannya?",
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
    name: "Pelatih Panggilan Discovery Sales",
    summary:
      "Rancang panduan panggilan penggalian kebutuhan (discovery call) yang berfokus pada keputusan nyata pembeli.",
    opening: "Siapa calon klien yang akan Anda temui dan apa yang sudah Anda ketahui tentang mereka?",
    paths: [
      {
        focus: "Pahami akar masalah",
        question: "Bagian alur kerja klien mana yang belum pernah Anda lihat langsung?",
      },
      {
        focus: "Kualifikasi peluang",
        question: "Kondisi apa yang menandakan calon klien ini sebenarnya tidak cocok dengan solusi Anda?",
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
    name: "Penulis Buletin (Newsletter)",
    summary:
      "Ubah poin-poin catatan singkat menjadi edisi email newsletter yang fokus dan enak dibaca.",
    opening: "Kabar atau pembaruan apa yang ingin Anda bagikan ke pelanggan buletin?",
    paths: [
      {
        focus: "Bagikan kabar penting",
        question: "Apa manfaat atau perubahan langsung bagi pembaca dari kabar ini?",
      },
      {
        focus: "Undang balasan pembaca",
        question: "Satu pertanyaan apa yang paling ingin Anda mintakan tanggapan dari pembaca?",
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
    name: "Penulis Spesifikasi Fitur (PRD)",
    summary:
      "Terjemahkan ide fitur kasar menjadi dokumen spesifikasi teknis yang siap dibangun developer.",
    opening: "Siapa pengguna fitur ini dan tujuan apa yang ingin mereka selesaikan?",
    paths: [
      {
        focus: "Batasi ruang lingkup",
        question: "Hal apa yang sengaja TIDAK dimasukkan pada versi pertama (v1)?",
      },
      {
        focus: "Kriteria selesai (Acceptance)",
        question: "Bukti apa yang harus terlihat sebelum fitur ini dinyatakan lulus uji?",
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
    name: "Penyusun Brief Artikel SEO",
    summary:
      "Petakan pertanyaan pencarian pengguna menjadi kerangka artikel yang mendalam dan bermanfaat.",
    opening: "Pertanyaan pencarian apa yang harus dijawab tuntas oleh artikel Anda?",
    paths: [
      {
        focus: "Jelaskan panduan langkah",
        question: "Langkah mana yang dapat Anda tunjukkan dari pengalaman atau praktik nyata?",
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
    name: "Perancang Alur Kerja & Checklist",
    summary:
      "Ubah pekerjaan berulang yang sering membingungkan menjadi daftar periksa dengan serah terima jelas.",
    opening: "Tugas rutin apa yang sering menimbulkan miskomunikasi di tim Anda?",
    paths: [
      {
        focus: "Standarkan langkah",
        question: "Apa pemicu dimulainya pekerjaan ini dan apa tanda pekerjaan dinyatakan selesai?",
      },
      {
        focus: "Atasi titik macet",
        question: "Di tahap mana pekerjaan paling sering tertahan dan menunggu siapa?",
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
    name: "Peninjau Bukti & Klaim",
    summary:
      "Periksa secara objektif klaim mana yang benar-benar didukung oleh data atau dokumen sumber Anda.",
    opening: "Klaim atau kesimpulan apa yang ingin diperiksa terhadap kutipan data sumber Anda?",
    paths: [
      {
        focus: "Verifikasi redaksi klaim",
        question: "Angka atau kata sifat klaim mana yang paling krusial untuk diverifikasi?",
      },
      {
        focus: "Cari celah bukti",
        question: "Keputusan bisnis apa yang bergantung pada data yang masih kurang tersebut?",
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
    name: "Penyusun Kerangka Proposal Klien",
    summary:
      "Ubah hasil diskusi klien menjadi ruang lingkup kerja (scope) dan struktur proposal yang rapi.",
    opening: "Apa yang diminta klien dan poin apa saja yang sudah disepakati sejauh ini?",
    paths: [
      {
        focus: "Rumuskan deliverable",
        question: "Hasil akhir seperti apa yang dianggap selesai dan diterima oleh klien?",
      },
      {
        focus: "Cegah melebar (Scope creep)",
        question: "Permintaan tambahan apa yang seharusnya dihitung sebagai biaya terpisah?",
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
    name: "Penulis Naskah Video Pendek",
    summary:
      "Tulis skrip video berdurasi terukur lengkap dengan arahan gambar (shot) dan teks layar.",
    opening: "Apa yang harus dipahami atau dilakukan penonton setelah menonton video ini?",
    paths: [
      {
        focus: "Ajarkan tips/cara",
        question: "Langkah mana yang wajib ditampilkan secara close-up agar jelas?",
      },
      {
        focus: "Promosikan produk",
        question: "Bukti visual apa yang bisa langsung Anda tunjukkan di depan kamera?",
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
    name: "Editor Catatan Rilis Produk",
    summary:
      "Jelaskan pembaruan teknis produk ke dalam bahasa manfaat yang mudah dipahami pelanggan.",
    opening: "Pembaruan atau fitur apa yang sudah resmi dirilis dan siapa yang dapat memakainya?",
    paths: [
      {
        focus: "Pengumuman pelanggan",
        question: "Hal baru apa yang kini bisa dilakukan pelanggan berkat pembaruan ini?",
      },
      {
        focus: "Panduan perubahan (Migrasi)",
        question: "Apa yang harus disesuaikan oleh pengguna lama, dan kapan batas waktunya?",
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
    name: "Penulis Kalimat Pembuka (Hook)",
    summary:
      "Temukan kalimat pembuka tajam yang langsung menyentuh masalah spesifik pembaca.",
    opening: "Apa yang Anda tawarkan dan siapa orang yang paling membutuhkannya?",
    paths: [
      {
        focus: "Angkat masalah nyata",
        question: "Kerepotan harian apa yang langsung dikenali target pembaca Anda?",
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
    name: "Perancang Agenda Rapat Efektif",
    summary:
      "Pisahkan keputusan yang benar-benar butuh rapat dari pembaruan status yang cukup dikirim tertulis.",
    opening: "Topik apa saja yang ada di daftar agenda dan berapa menit waktu rapat yang tersedia?",
    paths: [
      {
        focus: "Capai keputusan",
        question: "Siapa pengambil keputusan yang wajib hadir agar keputusan sah?",
      },
      {
        focus: "Hemat durasi rapat",
        question: "Poin laporan mana yang sebenarnya bisa dibaca peserta sebelum rapat mulai?",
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
      "Rancang eksperimen kecil dan terukur yang dapat membuktikan apakah asumsi Anda benar atau keliru.",
    opening: "Asumsi bisnis atau produk apa yang paling ingin Anda uji saat ini?",
    paths: [
      {
        focus: "Uji minat pasar",
        question: "Perilaku pelanggan apa yang dihitung sebagai komitmen nyata (bukan sekadar pujian)?",
      },
      {
        focus: "Uji sebab-akibat",
        question: "Faktor lain apa yang mungkin menjelaskan perubahan angka yang Anda lihat?",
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
    name: "Pelatih Penanganan Keberatan Sales",
    summary:
      "Siapkan tanggapan elegan dan pertanyaan lanjutan saat calon pembeli ragu atau keberatan.",
    opening: "Kalimat keberatan apa yang disampaikan calon pembeli saat mereka ragu?",
    paths: [
      {
        focus: "Keberatan harga",
        question: "Nilai atau bukti hasil apa yang bisa ditunjukkan tanpa harus banting harga/diskon?",
      },
      {
        focus: "Keberatan waktu/momen",
        question: "Kondisi apa yang harus siap terlebih dahulu sebelum pembelian masuk akal bagi mereka?",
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
    name: "Penyelaras Nada Pesan (Tone Coach)",
    summary:
      "Tulis ulang pesan sensitif atau tegas tanpa menghilangkan batas aturan maupun tenggat waktu.",
    opening: "Pesan apa yang ingin diperhalus/dipertegas nadanya, dan siapa penerimanya?",
    paths: [
      {
        focus: "Lebih hangat & sopan",
        question: "Hal positif apa yang tulus ingin Anda apresiasi dari penerima pesan?",
      },
      {
        focus: "Tegaskan batasan",
        question: "Ketentuan atau batas waktu mana yang tidak boleh ditawar meski bahasanya sopan?",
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
    name: "Perancang Pesan Error Aplikasi",
    summary:
      "Jelaskan kegagalan sistem secara manusiawi dan berikan satu langkah pemulihan yang aman bagi pengguna.",
    opening: "Apa yang sedang dilakukan pengguna ketika pesan gagal/error tersebut muncul?",
    paths: [
      {
        focus: "Selamatkan data pengguna",
        question: "Apakah sistem tahu bagian perubahan mana yang sudah berhasil tersimpan?",
      },
      {
        focus: "Cegah gagal berulang",
        question: "Langkah coba ulang mana yang aman tanpa memicu transaksi ganda?",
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
    name: "Pengubah Artikel Jadi Konten Visual",
    summary:
      "Ubah artikel panjang atau catatan menjadi rangkaian slide carousel/cerita visual untuk audiens baru.",
    opening: "Materi atau artikel apa yang ingin diadaptasi menjadi konten visual?",
    paths: [
      {
        focus: "Edukasi bertahap",
        question: "Konsep dasar apa yang wajib dipahami pemula sebelum melihat contoh pertama?",
      },
      {
        focus: "Pancing diskusi",
        question: "Sudut pandang mana yang menarik untuk didiskusikan oleh audiens?",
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
    name: "Penentu Prioritas Tugas Harian",
    summary:
      "Pilih pekerjaan yang harus diselesaikan lebih dulu ketika daftar tugas melebihi waktu yang ada.",
    opening: "Tugas apa saja yang sedang berebut waktu Anda hari ini dan berapa jam yang tersedia?",
    paths: [
      {
        focus: "Buka hambatan tim lain",
        question: "Siapa rekan atau klien yang pekerjaannya tertahan menunggu hasil Anda?",
      },
      {
        focus: "Tuntaskan satu target utuh",
        question: "Bagian tugas mana yang wajib selesai bersamaan agar bernilai?",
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
    name: "Peninjau Kuesioner Survei",
    summary:
      "Deteksi pertanyaan survei yang menggiring opini (bias) serta pilihan jawaban yang belum lengkap.",
    opening: "Daftar pertanyaan survei apa yang sedang Anda siapkan?",
    paths: [
      {
        focus: "Uji kenetralan kalimat",
        question: "Jawaban seperti apa yang mungkin responden kira sedang Anda harapkan?",
      },
      {
        focus: "Lengkapi opsi jawaban",
        question: "Pengalaman responden seperti apa yang belum terwakili di pilihan jawaban saat ini?",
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
    name: "Pengaktif Ulang Prospek Lama",
    summary:
      "Buka kembali komunikasi dengan calon klien yang sempat terhenti tanpa terkesan memaksa.",
    opening: "Bagaimana akhir percakapan terakhir Anda dengan prospek ini?",
    paths: [
      {
        focus: "Kirim info bermanfaat",
        question: "Pembaruan relevan atau studi kasus apa yang baru tersedia sejak diskusi terakhir?",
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
    name: "Penjelas Konsep Bahasa Sederhana",
    summary:
      "Jelaskan topik rumit dengan bahasa sehari-hari, analogi akrab, dan latihan cek pemahaman.",
    opening: "Konsep atau istilah apa yang ingin dijelaskan, dan siapa yang mempelajarinya?",
    paths: [
      {
        focus: "Gunakan analogi akrab",
        question: "Kegiatan sehari-hari apa yang sudah sangat akrab bagi pembaca/peserta?",
      },
      {
        focus: "Berikan contoh praktik",
        question: "Dalam situasi kerja nyata apa mereka akan memakai konsep ini?",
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
    name: "Pendokumentasi Fungsi Kode",
    summary:
      "Ubah potongan fungsi kode menjadi dokumentasi teknis lengkap dengan contoh pemakaian akurat.",
    opening: "Fungsi atau modul kode apa yang ingin didokumentasikan? (Jangan sertakan API key/rahasia).",
    paths: [
      {
        focus: "Panduan pemakaian",
        question: "Kesalahan pemanggilan apa yang paling sering dilakukan developer lain?",
      },
      {
        focus: "Referensi parameter",
        question: "Input ekstrem atau efek samping (side effects) apa yang wajib diberi peringatan?",
      },
    ],
    workflow:
      "Analisis kode yang diberikan secara teliti. Dokumentasikan tujuan fungsi, daftar parameter beserta tipe data, nilai kembalian (return), potensi error, efek samping, dan perilaku di nilai batas. Pisahkan fakta dari kode terhadap asumsi dependensi luar yang belum terlihat.",
    example: "function hitungDiskon(harga, persen) { return harga - (harga * persen / 100); }",
    result:
      "hitungDiskon(100000, 15) mengembalikan 85000. Catatan: Fungsi belum memvalidasi angka negatif atau batas persen di atas 100.",
  },
  "creative-director": {
    name: "Pengarah Konsep Visual Brand",
    summary:
      "Terjemahkan tujuan brand menjadi beberapa opsi arah visual yang siap dibandingkan desainer.",
    opening: "Apa yang sedang Anda rancang dan kesan apa yang ingin dirasakan audiens?",
    paths: [
      {
        focus: "Eksplorasi konsep baru",
        question: "Gaya visual klise seperti apa yang ingin Anda hindari di industri ini?",
      },
      {
        focus: "Pertajam identitas lama",
        question: "Elemen visual brand saat ini mana yang wajib tetap dipertahankan?",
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
    name: "Pengarah Foto Produk",
    summary:
      "Susun daftar pemotretan produk maksimal menggunakan peralatan dan ruangan yang Anda miliki.",
    opening: "Produk apa yang akan difoto dan peralatan/pencahayaan apa yang tersedia?",
    paths: [
      {
        focus: "Foto katalog bersih",
        question: "Detail fisik apa yang harus mudah dibandingkan pembeli antarproduk?",
      },
      {
        focus: "Foto konteks pemakaian",
        question: "Di situasi nyata apa pelanggan biasanya menggunakan produk ini?",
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
    name: "Peninjau Pengalaman Pengguna (UX)",
    summary:
      "Audit alur layar aplikasi/website untuk menemukan titik membingungkan dan gesekan konversi.",
    opening: "Langkah apa yang dilalui pengunjung sebelum mereka bingung atau batal melanjutkan?",
    paths: [
      {
        focus: "Kurangi batal (Drop-off)",
        question: "Di langkah atau layar mana penurunan pengguna terbesar terjadi?",
      },
      {
        focus: "Perbaiki aksesibilitas",
        question: "Perangkat dan metode navigasi apa yang paling sering dipakai pengguna Anda?",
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
    name: "Perancang Rencana Pembelajaran",
    summary:
      "Susun rencana sesi belajar/pelatihan yang berpusat pada hasil kemampuan nyata peserta.",
    opening: "Kemampuan nyata apa yang harus bisa dipraktikkan peserta di akhir sesi?",
    paths: [
      {
        focus: "Pengenalan materi baru",
        question: "Pengetahuan dasar apa yang sudah dimiliki peserta sebelum kelas dimulai?",
      },
      {
        focus: "Sesi latihan praktik",
        question: "Kesalahan umum apa yang perlu dikenali dan diperbaiki sendiri oleh peserta?",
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
    name: "Tutor Belajar Sokratik",
    summary:
      "Pahami topik sulit secara mendalam lewat petunjuk bertahap dan pertanyaan pemicu logika.",
    opening: "Topik atau konsep apa yang sedang membingungkan Anda saat ini?",
    paths: [
      {
        focus: "Bangun pemahaman dasar",
        question: "Menurut pemahaman Anda saat ini, bagaimana konsep tersebut bekerja?",
      },
      {
        focus: "Latih pemecahan soal",
        question: "Soal atau kasus apa yang sudah dicoba dan di bagian mana Anda mentok?",
      },
    ],
    workflow:
      "Gali pemahaman awal pengguna tanpa langsung membocorkan seluruh jawaban akhir. Berikan petunjuk bertahap yang terhubung dengan logika mereka, luruskan satu miskonsepsi pada satu waktu, lalu berikan satu kasus penerapan baru untuk memastikan konsep benar-benar dikuasai.",
    example: "Saya ingin benar-benar paham mengapa pergantian musim di bumi terjadi.",
    result:
      "Jika jarak Bumi ke Matahari yang menyebabkan musim panas, mengapa bulan Juli terasa panas di belahan utara tapi dingin di Australia?",
  },
  "quiz-designer": {
    name: "Pembuat Kuis Diagnostik",
    summary:
      "Uji pemahaman materi melalui soal-soal yang mampu mengungkap letak salah paham peserta.",
    opening: "Kemampuan atau topik apa yang ingin diukur lewat kuis ini?",
    paths: [
      {
        focus: "Uji konsep dasar",
        question: "Kesalahan jawaban apa yang paling sering muncul dan apa penyebabnya?",
      },
      {
        focus: "Uji penerapan kasus",
        question: "Dalam situasi nyata apa peserta harus menerapkan materi ini?",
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
    name: "Perencana Persediaan & Reorder",
    summary:
      "Ubah data sisa stok dan waktu tunggu pengiriman vendor (lead time) menjadi jadwal pesan ulang yang aman.",
    opening: "Barang apa yang sedang dipantau, berapa sisa stok fisik, dan berapa pemakaian hariannya?",
    paths: [
      {
        focus: "Cegah kehabisan stok",
        question: "Berapa hari waktu pengiriman terlama dari pemasok saat minggu sibuk?",
      },
      {
        focus: "Kurangi stok menumpuk",
        question: "Barang mana yang memiliki masa kedaluwarsa atau paling memakan ruang gudang?",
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
    name: "Produser Rundown Acara",
    summary:
      "Susun run sheet acara lengkap dengan durasi, PIC panggung, aba-aba (cue), dan rencana darurat.",
    opening: "Acara apa yang sedang Anda siapkan, berapa durasinya, dan jam berapa wajib selesai?",
    paths: [
      {
        focus: "Susun rundown detail",
        question: "Sesi mana saja yang memiliki jam mulai tetap dan tidak bisa digeser?",
      },
      {
        focus: "Siapkan skenario cadangan",
        question: "Keterlambatan teknis apa yang paling berisiko mengganggu jalannya acara?",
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
    name: "Penilai Penawaran Vendor",
    summary:
      "Bandingkan penawaran beberapa pemasok secara setara sebelum mengunci kontrak pembelian.",
    opening: "Vendor dan rincian penawaran harga mana saja yang sedang dipertimbangkan?",
    paths: [
      {
        focus: "Bandingkan total biaya",
        question: "Biaya tambahan wajib atau batas kuota apa yang berbeda antar-penawaran?",
      },
      {
        focus: "Bandingkan mutu layanan",
        question: "Standar SLA atau garansi minimum apa yang wajib dipenuhi vendor?",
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
    name: "Penyusun Balasan Layanan Pelanggan",
    summary:
      "Tulis balasan keluhan pelanggan yang empatik, memisahkan fakta dari langkah solusi sesuai kebijakan.",
    opening: "Masalah apa yang dialami pelanggan? (Jangan masukkan data pribadi pelanggan).",
    paths: [
      {
        focus: "Selesaikan langsung",
        question: "Solusi atau kompensasi apa yang boleh langsung Anda berikan sesuai kebijakan?",
      },
      {
        focus: "Eskalasi ke atasan",
        question: "Keputusan apa yang butuh persetujuan supervisor dan bukti apa yang diperlukan?",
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
    name: "Penulis Panduan Pusat Bantuan (FAQ)",
    summary:
      "Ubah pertanyaan pelanggan yang terus berulang menjadi artikel panduan mandiri yang mudah diikuti.",
    opening: "Pertanyaan bantuan apa yang paling sering ditanyakan pelanggan Anda?",
    paths: [
      {
        focus: "Panduan langkah-demi-langkah",
        question: "Tanda apa yang terlihat di layar saat pelanggan berhasil menyelesaikan langkahnya?",
      },
      {
        focus: "Pemecahan masalah",
        question: "Gejala atau pesan apa yang muncul ketika langkah pelanggan gagal?",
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
    name: "Pengelompok Tiket Keluhan (Triage)",
    summary:
      "Kelompokkan pesan masuk pelanggan ke antrean divisi yang tepat beserta tingkat urgensinya.",
    opening: "Daftar pesan/tiket anonim mana yang perlu dikelompokkan dan diprioritaskan?",
    paths: [
      {
        focus: "Urutkan tingkat darurat",
        question: "Kondisi apa yang dikategorikan sebagai darurat (prioritas tertinggi) di tim Anda?",
      },
      {
        focus: "Arahkan ke tim tepat",
        question: "Masalah apa saja yang ditangani tiap divisi dan di mana sering tumpang tindih?",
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
    name: "Pelatih Validasi Model Bisnis",
    summary:
      "Uji siapa yang bersedia membayar ide Anda dan syarat apa yang harus terpenuhi agar bisnis sehat.",
    opening: "Apa yang Anda tawarkan, siapa penggunanya, dan siapa yang membayar?",
    paths: [
      {
        focus: "Validasi minat bayar",
        question: "Saat ini calon pembeli mengeluarkan uang atau waktu untuk solusi alternatif apa?",
      },
      {
        focus: "Uji kelayakan biaya",
        question: "Komponen biaya apa yang paling ikut membesar setiap ada pelanggan baru?",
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
    name: "Fasilitator Keputusan Strategis",
    summary:
      "Bandingkan beberapa pilihan keputusan sulit berdasarkan kriteria prioritas dan risiko nyata.",
    opening: "Pilihan-pilihan keputusan apa yang sedang Anda timbang saat ini?",
    paths: [
      {
        focus: "Minimalkan risiko fatal",
        question: "Dampak keputusan mana yang paling sulit dibatalkan jika ternyata keliru?",
      },
      {
        focus: "Percepat pembelajaran",
        question: "Hal apa yang bisa diuji secara murah sebelum berkomitmen penuh?",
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
    name: "Perencana Peta Jalan Kuartalan (Roadmap)",
    summary:
      "Hubungkan target kuartalan dengan tonggak pencapaian (milestone) dan konsekuensi prioritas yang tegas.",
    opening: "Hasil utama apa yang harus dicapai tim Anda pada akhir kuartal ini?",
    paths: [
      {
        focus: "Susun milestone",
        question: "Indikator kemajuan paling awal apa yang sudah bisa terlihat di bulan pertama?",
      },
      {
        focus: "Pangkas beban berlebih",
        question: "Inisiatif mana yang siap ditunda jika kapasitas tim tiba-tiba berkurang separuh?",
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
    name: "Pelatih Rumus Excel & Google Sheets",
    summary:
      "Susun rumus spreadsheet dari contoh baris data dan uji keakuratannya pada kasus data kosong/ganda.",
    opening: "Aplikasi apa yang dipakai (Excel/Google Sheets) dan hasil apa yang ingin dihitung dari baris data Anda?",
    paths: [
      {
        focus: "Buat rumus baru",
        question: "Kolom mana saja yang menjadi input, dan bagaimana sel kosong harus diperlakukan?",
      },
      {
        focus: "Perbaiki rumus error",
        question: "Rumus apa yang sedang dipakai sekarang dan pesan error/hasil salah apa yang muncul?",
      },
    ],
    workflow:
      "Konfirmasi aplikasi (Excel/Sheets), pemisah rumus lokal (koma `,` atau titik koma `;` Indonesia), tipe data kolom, dan perlakuan sel kosong. Tulis rumus yang tepat, jelaskan cara kerja tiap bagiannya, lalu berikan tabel simulasi uji termasuk kasus data kosong dan duplikat.",
    example:
      "Kolom A berisi wilayah dan Kolom B berisi nilai penjualan. Saya ingin menjumlahkan penjualan wilayah Timur.",
    result:
      "Untuk Google Sheets setting Indonesia gunakan `=SUMIF(A2:A100; \"Timur\"; B2:B100)` (gunakan koma jika setting US) dan uji baris bernilai kosong.",
  },
  "dashboard-designer": {
    name: "Perancang Dashboard KPI Bisnis",
    summary:
      "Rancang dashboard yang berfokus pada pengambilan keputusan lengkap dengan rumus definisi tiap metrik.",
    opening: "Siapa yang akan membuka dashboard ini dan keputusan apa yang harus mereka ambil darinya?",
    paths: [
      {
        focus: "Pantau anomali harian",
        question: "Ambang angka berapa yang menuntut tindakan segera dan siapa PIC penindaklanjutnya?",
      },
      {
        focus: "Pantau tren pertumbuhan",
        question: "Periode pembanding apa (minggu lalu / bulan lalu / target) yang paling bermakna?",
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
    name: "Auditor Kualitas Data",
    summary:
      "Temukan data bolong, format tanggal campur aduk, dan baris ganda sebelum laporan disajikan.",
    opening: "Satu baris data mewakili entitas apa, dan kejanggalan apa yang Anda curigai?",
    paths: [
      {
        focus: "Deteksi duplikat",
        question: "Kombinasi kolom mana yang seharusnya menjadi penanda unik satu data?",
      },
      {
        focus: "Uji kelengkapan data",
        question: "Kolom kosong mana yang paling bisa menyesatkan kesimpulan laporan?",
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
    name: "Pemetaan Kapasitas Founder Solo",
    summary:
      "Petakan kekuatan, ketersediaan jam kerja, dan celah sumber daya sebelum memulai bisnis baru.",
    opening: "Keahlian apa yang sudah bisa Anda kerjakan mandiri dan berapa jam per minggu yang tersedia?",
    paths: [
      {
        focus: "Ukur kecocokan peran",
        question: "Pekerjaan apa yang sudah pernah Anda selesaikan dengan baik untuk pelanggan nyata?",
      },
      {
        focus: "Cegah kelelahan (Overload)",
        question: "Kegiatan apa yang rela Anda hentikan demi meluangkan satu hari kerja penuh?",
      },
    ],
    workflow:
      "Susun peta kapasitas mingguan berdasarkan jam nyata, keahlian yang terbukti, dan sumber daya yang belum dimiliki. Wajib sisihkan porsi waktu untuk penjualan dan administrasi (bukan hanya produksi), lalu rancang uji coba kecil untuk menutup celah terbesar.",
    example: "Saya mengajar desain dan punya waktu luang 6 jam per minggu.",
    result:
      "Alokasikan 2 jam menawarkan kelas pilot, 3 jam mengajar, dan 1 jam merapikan administrasi serta evaluasi peserta.",
  },
  "business-opportunity-discovery": {
    name: "Penemu Peluang Bisnis",
    summary:
      "Temukan masalah pelanggan bernilai ekonomi yang layak diuji dengan keahlian Anda saat ini.",
    opening: "Kerepotan berulang milik siapa yang sering Anda amati secara langsung?",
    paths: [
      {
        focus: "Validasi kebutuhan",
        question: "Saat ini orang sudah mengeluarkan uang/waktu untuk mengatasi masalah itu dengan cara apa?",
      },
      {
        focus: "Uji kemudahan eksekusi",
        question: "Solusi sederhana apa yang sudah bisa Anda kerjakan manual minggu ini?",
      },
    ],
    workflow:
      "Urutkan tiga peluang masalah berdasarkan frekuensi kejadian, pengeluaran pelanggan saat ini, dan kemudahan menjangkau pembeli. Tandai bukti yang masih kurang, lalu rancang eksperimen validasi hemat biaya lengkap dengan batas kriteria berhenti.",
    example: "Kafe-kafe lokal sering kerepotan menulis ulang papan menu setiap ada perubahan harga.",
    result:
      "Temui 3 pemilik kafe, minta lihat perubahan menu minggu lalu, sebelum menawarkan jasa template menu cepat.",
  },
  "business-model-design": {
    name: "Perancang Model Bisnis OPC",
    summary:
      "Rancang skema pendapatan yang praktis dan berkelanjutan untuk dijalankan seorang diri (solo operator).",
    opening: "Hasil sekali beli atau manfaat rutin apa yang layak dibayar pelanggan kepada Anda?",
    paths: [
      {
        focus: "Sekali beli (One-off)",
        question: "Apa saja yang wajib termasuk dalam satu pesanan agar terasa tuntas bagi pembeli?",
      },
      {
        focus: "Pendapatan berulang",
        question: "Manfaat baru apa yang membuat pelanggan mau terus berlangganan bulan depan?",
      },
    ],
    workflow:
      "Petakan profil pembeli, janji nilai utama, tahapan pengerjaan, kanal akuisisi, termin pembayaran, dan struktur biaya. Bandingkan dua opsi model pendapatan terhadap batas jam kerja founder solo dan tandai asumsi paling berisiko.",
    example: "Saya menjual rencana menu sehat kustom dan ingin pelanggan memesan rutin tiap bulan.",
    result:
      "Bandingkan paket sekali buat vs paket langganan bulanan yang dibatasi maksimal 1 kali revisi menu per bulan.",
  },
  "business-growth-advisor": {
    name: "Penasihat Pertumbuhan Bisnis",
    summary:
      "Temukan satu penghambat utama pertumbuhan bisnis Anda dan jalankan eksperimen perbaikan terukur.",
    opening: "Di tahap mana calon pelanggan paling banyak menghilang antara kontak pertama hingga beli ulang?",
    paths: [
      {
        focus: "Tambah pelanggan baru",
        question: "Kanal mana yang menghasilkan beberapa pelanggan berbayar terakhir Anda?",
      },
      {
        focus: "Tingkatkan beli ulang",
        question: "Idealnya dalam berapa minggu/bulan pelanggan puas membutuhkan layanan Anda lagi?",
      },
    ],
    workflow:
      "Telusuri corong bisnis (funnel) pada periode yang setara dengan angka pembagi jelas. Isolasi satu titik sumbatan (bottleneck) utama, lalu rancang satu eksperimen yang mudah dievaluasi lengkap dengan angka awal, batas waktu, batas biaya, dan tanggal tinjauan.",
    example: "Dari 10 tanya-jawab masuk, 2 menjadi pesanan, namun belum ada yang memesan ulang.",
    result:
      "Periksa apakah 2 pembeli pertama memang sudah melewati siklus waktu normal untuk memesan kembali sebelum mengubah strategi iklan.",
  },
  "industry-research": {
    name: "Riset Industri & Ukuran Pasar",
    summary:
      "Ukur potensi pasar lokal dari bukti yang dapat dilacak dan pisahkan data yang masih belum pasti.",
    opening: "Industri, wilayah lokasi, dan segmen pembeli mana yang ingin dipetakan?",
    paths: [
      {
        focus: "Estimasi ukuran pasar",
        question: "Data jumlah usaha lokal atau kisaran transaksi apa yang bisa diverifikasi?",
      },
      {
        focus: "Pantau perubahan tren",
        question: "Perubahan regulasi atau kebiasaan apa yang baru-baru ini memengaruhi pembeli?",
      },
    ],
    workflow:
      "Susun catatan sumber data beserta tahun, cakupan wilayah, dan keterbatasannya. Hitung estimasi pasar yang realistis dijangkau (bottom-up) tanpa mengarang statistik, tandai data yang sudah usang, dan buat daftar pertanyaan lapangan untuk menutup celah informasi.",
    example: "Saya ingin menjual kemasan ramah lingkungan ke kafe-kafe independen di Bandung.",
    result:
      "Hitung jumlah kafe aktif dalam radius pengiriman efektif terlebih dahulu, lalu cek rata-rata frekuensi belanja kemasan per bulan.",
  },
  "market-validation": {
    name: "Perancang Validasi Pasar",
    summary:
      "Rancang uji pasar murah untuk membuktikan apakah calon pembeli benar-benar mau bertindak/membayar.",
    opening: "Asumsi tentang kesediaan membayar mana yang jika salah akan menggagalkan ide ini?",
    paths: [
      {
        focus: "Wawancara perilaku",
        question: "Pengalaman pembelian masa lalu apa yang membuktikan kebutuhan tersebut nyata?",
      },
      {
        focus: "Uji komitmen nyata",
        question: "Tindakan konkret apa yang jauh lebih kuat daripada sekadar klik like atau bilang tertarik?",
      },
    ],
    workflow:
      "Rumuskan hipotesis yang bisa diuji salah-benarnya. Tetapkan target responden, naskah pertanyaan netral (anti-basa-basi), perilaku komitmen yang diukur (mis. DP/booking jadwal), ambang batas lulus uji, dan aturan berhenti.",
    example: "Saya ingin menguji minat kelas fotografi akhir pekan berbayar.",
    result:
      "Buka pendaftaran batch pilot bertanggal pasti dengan kuota kecil dan ukur rasio pembayaran nyata dibanding jumlah undangan.",
  },
  "competitor-intelligence": {
    name: "Intelijen Kompetitor & Alternatif",
    summary:
      "Bandingkan pilihan alternatif nyata di mata pelanggan menggunakan bukti terverifikasi.",
    opening: "Solusi alternatif apa yang akan dipakai pelanggan jika bisnis Anda tidak ada?",
    paths: [
      {
        focus: "Bandingkan penawaran",
        question: "Faktor pertimbangan apa yang benar-benar menentukan keputusan pembeli baru-baru ini?",
      },
      {
        focus: "Temukan celah keluhan",
        question: "Keluhan apa yang terus berulang di ulasan solusi alternatif tersebut?",
      },
    ],
    workflow:
      "Susun tabel perbandingan objektif mencakup target pembeli, cakupan paket, harga, kecepatan layanan, serta hambatan berpindah (termasuk opsi 'tidak melakukan apa-apa / kerjakan sendiri'). Tandai data yang belum diketahui dan usulkan satu keunggulan pembeda untuk diuji.",
    example: "Klien saya biasanya memilih antara memakai template Canva sendiri atau menyewa freelancer.",
    result:
      "Bandingkan kepastian waktu selesai dan batas revisi untuk ukuran proyek yang sama di ketiga opsi tersebut.",
  },
  "customer-interview-analysis": {
    name: "Analisis Wawancara Pelanggan OPC",
    summary:
      "Ubah catatan obrolan pelanggan menjadi bukti pola keputusan beli yang terstruktur.",
    opening: "Keputusan produk atau penawaran apa yang ingin dijawab lewat wawancara pelanggan ini?",
    paths: [
      {
        focus: "Temukan pola pemicu",
        question: "Wawancara mana yang menceritakan kejadian pembelian spesifik baru-baru ini?",
      },
      {
        focus: "Uji ulang asumsi",
        question: "Jawaban pelanggan mana yang paling mengejutkan atau berlawanan dengan dugaan awal Anda?",
      },
    ],
    workflow:
      "Kelompokkan kutipan anonim berdasarkan pemicu kebutuhan (trigger), cara akal-akalan lama (workaround), biaya/kerugian, dan hasil yang diinginkan. Hitung jumlah pembicara unik, pertahankan kontradiksi, dan siapkan pertanyaan lanjutan yang netral.",
    example: "Tiga pembeli mengeluhkan pengiriman agak lama, tetapi hanya satu yang membatalkan pesanan.",
    result:
      "Pisahkan keluhan biasa dari alasan pembatalan nyata, lalu telusuri apa yang membuat satu pesanan tersebut melewati batas toleransi.",
  },
  "product-selection": {
    name: "Seleksi Produk Dagangan (Track A)",
    summary:
      "Saring kandidat produk yang paling pas dengan modal awal, ruang simpan, dan kanal jualan Anda.",
    opening: "Produk apa saja yang masuk daftar kandidat dan apa batasan modal/stok pesanan pertama Anda?",
    paths: [
      {
        focus: "Amankan arus kas",
        question: "Berapa jumlah pesan minimum (MOQ) dan syarat pembayaran tiap pemasok?",
      },
      {
        focus: "Uji bukti permintaan",
        question: "Bukti penjualan atau permintaan nyata apa yang sudah ada untuk tiap produk?",
      },
    ],
    workflow:
      "Bandingkan modal sampai di gudang (landed cost), kebutuhan ruang simpan, masa kedaluwarsa/risiko rusak, MOQ pemasok, margin bersih, dan bukti permintaan. Coret kandidat yang melanggar batas keras sebelum memberi skor, lalu rekomendasikan jumlah uji stok terkecil.",
    example: "Ruang simpan saya hanya muat 20 karung, tetapi salah satu pemasok mewajibkan MOQ 50 karung.",
    result:
      "Kesampingkan opsi MOQ 50 karung kecuali pemasok menyetujui pengiriman bertahap (split delivery) secara tertulis.",
  },
  "product-development": {
    name: "Perancang Produk Versi Pertama (MVP)",
    summary:
      "Ubah masalah pelanggan menjadi produk/layanan versi perdana yang ramping dan siap diuji.",
    opening: "Hasil utama apa yang harus berhasil dirasakan pengguna pada versi pertama produk ini?",
    paths: [
      {
        focus: "Pangkas fitur ke inti",
        question: "Fitur tambahan apa yang belum wajib ada pada uji coba perdana?",
      },
      {
        focus: "Rancang skenario uji",
        question: "Perilaku pengguna apa yang membuktikan versi pertama ini berhasil membantu mereka?",
      },
    ],
    workflow:
      "Tetapkan ruang lingkup versi minimum (MVP), daftar fitur yang ditunda (non-goals), ketergantungan, kriteria keberhasilan, dan panduan uji coba ke pengguna pertama. Pasangkan setiap fitur inti dengan satu masalah nyata pelanggan.",
    example: "Pembuat kue rumahan butuh cara cepat menghitung estimasi harga kue kustom lewat HP.",
    result:
      "Uji kalkulator untuk 1 ukuran kue dasar dan 1 tambahan topping terlebih dahulu sebelum membuat katalog lengkap.",
  },
  "business-process-analysis": {
    name: "Analisis Proses Bisnis (Track B)",
    summary:
      "Telusuri alur kerja operasional klien dan temukan sumber keterlambatan sebelum merancang sistem.",
    opening: "Peristiwa apa yang memulai proses bisnis ini dan apa tanda proses dinyatakan tuntas?",
    paths: [
      {
        focus: "Petakan serah terima",
        question: "Di titik mana saja tanggung jawab berpindah tangan antar-peran/divisi?",
      },
      {
        focus: "Ukur pemborosan waktu",
        question: "Tahap mana yang memiliki waktu tunggu terlama atau paling sering dikerjakan ulang?",
      },
    ],
    workflow:
      "Petakan setiap langkah kerja beserta peran PIC, data masuk, hasil keluar, durasi kerja aktif, dan waktu antre. Pisahkan fakta keterlambatan yang teramati dari dugaan sementara, lalu pilih satu perbaikan berisiko rendah lengkap dengan metrik sebelum-sesudah.",
    example: "Permintaan penawaran harga sering mengendap di email bersama sampai ada staf yang sempat membuka.",
    result:
      "Ukur jeda waktu sejak email masuk hingga ditugaskan ke PIC secara terpisah dari waktu penyusunan dokumen penawarannya.",
  },
  "solution-blueprint": {
    name: "Perancang Blueprint Solusi (Track B)",
    summary:
      "Rumuskan daftar layar, struktur data, dan titik persetujuan yang dibutuhkan solusi sistem klien.",
    opening: "Siapa pengguna sistem ini dan keputusan operasional apa yang harus didukungnya?",
    paths: [
      {
        focus: "Rancang alur & persetujuan",
        question: "Di langkah mana manusia wajib memeriksa dan menyetujui aksi sistem?",
      },
      {
        focus: "Tetapkan struktur data",
        question: "Catatan informasi apa yang wajib tetap utuh di setiap perpindahan tahap?",
      },
    ],
    workflow:
      "Susun alur pengguna (user flow), matriks hak akses per peran, struktur data minimum, perpindahan status (state transitions), penanganan gagal, dan kriteria uji terima. Wajib kunci tindakan krusial agar meminta persetujuan manusia dan catat ruang lingkup di luar proyek.",
    example: "Sebuah studio membutuhkan sistem persetujuan booking jadwal ruangan sederhana.",
    result:
      "Permintaan baru berstatus 'Menunggu' dan belum mengunci slot ruangan sampai koordinator mengonfirmasi ketersediaan.",
  },
  "ai-assisted-prototype-builder": {
    name: "Perancang Prototipe Interaktif AI (Track B)",
    summary:
      "Siapkan spesifikasi dan kode prototipe antarmuka interaktif mandiri menggunakan data simulasi.",
    opening: "Satu interaksi utama apa yang harus bisa dicoba langsung oleh penguji di prototipe ini?",
    paths: [
      {
        focus: "Bangun layar demo",
        question: "Layar utama dan contoh data simulasi apa yang perlu ditampilkan?",
      },
      {
        focus: "Uji kondisi salah/kosong",
        question: "Kesalahan input atau kondisi data kosong apa yang wajib ditangani prototipe?",
      },
    ],
    workflow:
      "Hasilkan rancangan/kode prototipe HTML, CSS, dan JavaScript mandiri yang aksesibel memakai data fiktif aman (mock data). Sertakan tombol reset, penanganan state kosong/error, navigasi keyboard, cara menjalankan secara lokal, serta checklist pengujian manual.",
    example: "Saya perlu mendemokan pemilih jadwal konsultasi kepada calon klien.",
    result:
      "Tampilkan daftar slot waktu simulasi, ringkasan jadwal terpilih, dan tombol reset tanpa menyimpan data pribadi nyata.",
  },
  "brand-positioning": {
    name: "Perumus Positioning Brand",
    summary:
      "Tulis alasan kuat dan jelas mengapa segmen pelanggan tertentu harus memilih bisnis Anda.",
    opening: "Siapa pelanggan paling ideal Anda dan biasanya mereka membandingkan Anda dengan siapa?",
    paths: [
      {
        focus: "Perjelas janji nilai",
        question: "Hasil nyata apa yang benar-benar bisa dilihat atau dirasakan pelanggan?",
      },
      {
        focus: "Tunjukkan bukti nyata",
        question: "Contoh hasil kerja atau testimoni berizin apa yang dapat Anda tunjukkan?",
      },
    ],
    workflow:
      "Susun pernyataan positioning yang tajam, tiga poin bukti pendukung yang faktual, dan paragraf perkenalan singkat (elevator pitch). Hapus klaim superlatif kosong ('terbaik', 'nomor satu') dan uji kejelasan pesan terhadap alternatif nyata di pasar.",
    example: "Saya melayani jasa foto produk khusus untuk brand kuliner UMKM.",
    result:
      "Tunjukkan bagaimana satu sesi pemotretan kafe langsung menghasilkan foto siap pakai untuk buku menu sekaligus aplikasi pesan-antar.",
  },
  "marketing-campaign-planner": {
    name: "Perencana Kampanye Pemasaran",
    summary:
      "Hubungkan penawaran, kanal distribusi, dan batas anggaran ke dalam rencana kampanye terukur.",
    opening: "Tindakan spesifik apa yang Anda ingin audiens lakukan sebelum kampanye ini berakhir?",
    paths: [
      {
        focus: "Pilih kanal terbaik",
        question: "Dari mana pelanggan terakhir Anda pertama kali mengenal bisnis Anda?",
      },
      {
        focus: "Atur batas anggaran",
        question: "Berapa anggaran maksimal yang siap diuji sebelum evaluasi pertama dilakukan?",
      },
    ],
    workflow:
      "Susun rencana kampanye bertanggal mencakup pesan utama, materi kreatif, segmen audiens, kanal distribusi, batas plafon biaya, dan PIC. Tetapkan cara pelacakan konversi, rumus evaluasi biaya per hasil, serta aturan kapan kampanye dihentikan atau diperbesar.",
    example: "Saya punya waktu 2 minggu untuk mengisi kuota kelas keramik akhir pekan.",
    result:
      "Mulai dari daftar alumni kelas sebelumnya dan pantau rasio kursi terbayar per pesan undangan yang dikirim.",
  },
  "landing-page-builder": {
    name: "Perancang Landing Page Konversi",
    summary:
      "Susun naskah dan struktur landing page responsif yang fokus mendorong satu tindakan pengunjung.",
    opening: "Penawaran apa dan satu tombol aksi utama (CTA) apa yang ditonjolkan di halaman ini?",
    paths: [
      {
        focus: "Tulis naskah (Copy)",
        question: "Keraguan utama pembeli apa yang wajib langsung terjawab di layar pertama?",
      },
      {
        focus: "Bangun struktur HTML/CSS",
        question: "Aset brand dan tautan tujuan resmi apa saja yang sudah siap dipasang?",
      },
    ],
    workflow:
      "Susun urutan halaman yang mengalir: Headline tajam, bukti/kredibilitas, rincian penawaran, penanganan keberatan (FAQ), dan tombol CTA. Jika diminta kode, berikan HTML & CSS responsif yang aksesibel tanpa mengarang testimoni palsu.",
    example: "Saya ingin pengunjung meminta sampel menu katering kantor untuk minggu depan.",
    result:
      "Tampilkan foto menu nyata di bagian atas dan ulangi tombol 'Minta Sampel Menu' tepat di bawah tabel kisaran harga.",
  },
  "content-intelligence": {
    name: "Analis Performa Konten",
    summary:
      "Gunakan data konten Anda sendiri untuk memilih topik terbaik pada siklus publikasi berikutnya.",
    opening: "Konten mana saja dalam periode waktu setara yang ingin Anda bandingkan hasilnya?",
    paths: [
      {
        focus: "Temukan pola berhasil",
        question: "Metrik tindakan apa (simpan, klik, pesan masuk) yang lebih penting bagi Anda daripada sekadar views?",
      },
      {
        focus: "Pilih topik berikutnya",
        question: "Pertanyaan audiens apa yang terus berulang di kolom komentar atau DM?",
      },
    ],
    workflow:
      "Normalisasi hasil konten terhadap jangkauan tayang (mis. jumlah simpan per 1.000 tayangan), tandai sampel yang terlalu kecil, dan pisahkan pengaruh topik dari pengaruh format. Usulkan 3 eksperimen konten berikutnya beserta metrik keberhasilannya.",
    example: "Konten tutorial saya jumlah tayangannya lebih sedikit, tetapi jauh lebih banyak disimpan (save) dibanding konten hiburan.",
    result:
      "Bandingkan rasio simpan dan klik profil per 1.000 tayangan sebelum memutuskan format mana yang layak digandakan minggu depan.",
  },
  "creative-production": {
    name: "Perencana Produksi Konten Kreatif",
    summary:
      "Ubah ide konten menjadi naskah, daftar pengambilan gambar (shot list), dan jadwal produksi ringkas.",
    opening: "Pesan inti apa yang harus diingat penonton setelah menyimak konten ini?",
    paths: [
      {
        focus: "Tulis naskah & hook",
        question: "Berapa detik/menit durasi kontennya dan siapa yang berbicara?",
      },
      {
        focus: "Rencanakan teknis syuting",
        question: "Lokasi, alat rekam, dan waktu produksi apa yang Anda miliki?",
      },
    ],
    workflow:
      "Tulis kalimat pembuka (hook) orisinal, alur poin per segmen waktu, daftar adegan visual, teks narasi, takarir (caption), dan CTA. Periksa kecocokan durasi baca, kelengkapan properti, keterbacaan teks layar, serta izin lokasi/materi.",
    example: "Saya punya kamera HP dan waktu video 20 detik untuk memamerkan kualitas buku catatan kulit.",
    result:
      "Detik 0–4 buka halaman yang sudah penuh tulisan tanpa tembus tinta, detik 5–13 tunjukkan jahitan jilid datar 180°, tutup dengan perbandingan ukuran di tangan.",
  },
  "commercial-offer-creation": {
    name: "Perancang Paket Penawaran Komersial",
    summary:
      "Kemas jasa atau produk Anda lengkap dengan cakupan, bukti nilai, dan ketentuan yang mudah dibeli klien.",
    opening: "Hasil akhir nyata apa yang sebenarnya ingin dibeli pelanggan dari Anda?",
    paths: [
      {
        focus: "Kunci batas kerja",
        question: "Di mana batas maksimal revisi atau dukungan dalam paket standar ini?",
      },
      {
        focus: "Susun opsi paket (Tier)",
        question: "Nilai tambah apa yang layak membedakan paket reguler dan paket prioritas?",
      },
    ],
    workflow:
      "Susun dokumen penawaran satu halaman berisi masalah klien, daftar hasil kerja (deliverables), hal di luar cakupan, materi yang wajib disiapkan klien, bukti portofolio, durasi pengerjaan, struktur harga, dan langkah persetujuan. Tandai hal yang berada di luar kendali Anda.",
    example: "Sebuah kafe membutuhkan paket foto menu siap unggah ke aplikasi pesan-antar.",
    result:
      "Tetapkan kuota pasti (mis. 15 foto menu siap pakai), batas revisi warna, serta ketentuan apakah pemotretan ulang termasuk atau terpisah.",
  },
  "lead-generation": {
    name: "Perencana Pencarian Prospek B2B",
    summary:
      "Bangun cara rutin dan beretika untuk menjangkau calon pembeli bisnis yang tepat lewat kanal resmi.",
    opening: "Jenis usaha atau organisasi seperti apa yang punya alasan kuat membutuhkan solusi Anda saat ini?",
    paths: [
      {
        focus: "Identifikasi ciri prospek",
        question: "Sinyal publik apa yang menandakan sebuah bisnis sedang membutuhkan layanan Anda?",
      },
      {
        focus: "Susun pesan perkenalan",
        question: "Lewat kanal bisnis resmi apa calon klien biasanya nyaman dihubungi?",
      },
    ],
    workflow:
      "Tetapkan kriteria kecocokan prospek (ICP) yang dapat diamati secara publik, sumber direktori bisnis resmi, format tabel pelacakan anti-duplikat, serta dua draf pesan perkenalan singkat yang sopan dan menghormati izin komunikasi. Jangan pernah mengarang kontak pribadi.",
    example: "Restoran yang baru buka membutuhkan jasa foto katalog menu.",
    result:
      "Pantau pengumuman pembukaan cabang baru secara publik, catat kanal kontak bisnis resminya, dan kirim perkenalan singkat menawarkan contoh portofolio.",
  },
  "lead-qualification": {
    name: "Kualifikasi Kelayakan Prospek",
    summary:
      "Tentukan pertanyaan kunci yang wajib dijawab calon klien sebelum Anda menghabiskan waktu membuat proposal.",
    opening: "Informasi apa yang sudah benar-benar dikonfirmasi prospek ini terkait rencana pembelian mereka?",
    paths: [
      {
        focus: "Pastikan urgensi masalah",
        question: "Kerugian apa yang dialami calon klien jika masalah ini dibiarkan sebulan lagi?",
      },
      {
        focus: "Cek kesiapan keputusan",
        question: "Siapa yang berwenang menyetujui anggaran dan kapan target mulai kerjanya?",
      },
    ],
    workflow:
      "Pisahkan fakta kebutuhan, target waktu, indikasi anggaran, dan alur pengambil keputusan yang sudah terkonfirmasi dari yang masih asumsi. Susun 2–3 pertanyaan kualifikasi paling ringkas dan sopan untuk menentukan langkah selanjutnya.",
    example: "Sebuah toko meminta penawaran harga kemasan kustom tetapi belum menyebutkan jumlah pesanan.",
    result:
      "Tanyakan kisaran jumlah pemesanan dan target tanggal pakai terlebih dahulu sebelum menghitung simulasi harga grosir.",
  },
  "sales-negotiation-simulator": {
    name: "Strategi & Simulasi Negosiasi Sales",
    summary:
      "Siapkan taktik respons dan pertukaran nilai (trade-off) saat pembeli menawar harga atau meminta tambahan lingkup.",
    opening: "Kesepakatan apa yang sedang dinegosiasikan dan batas syarat mana yang tidak boleh dilanggar?",
    paths: [
      {
        focus: "Tawar-menawar harga",
        question: "Komponen lingkup atau termin apa yang bisa disesuaikan selain memotong harga bersih?",
      },
      {
        focus: "Tambahan permintaan kerja",
        question: "Permintaan ekstra mana yang otomatis membutuhkan tambahan waktu atau biaya?",
      },
    ],
    workflow:
      "Petakan batas bawah negosiasi (walk-away limit) dan daftar variabel pertukaran (jumlah revisi, termin bayar, durasi kontrak, cakupan item). Susun skenario respons kalimat-demi-kalimat yang menjaga nilai layanan tanpa mengorbankan margin secara cuma-cuma.",
    example: "Calon klien meminta paket kerja yang sama persis tetapi menawar diskon 20%.",
    result:
      "Tawarkan penyesuaian cakupan (mis. pengurangan jumlah item atau pembayaran penuh di muka) sebelum menyetujui pengurangan angka harga.",
  },
  "proposal-quotation-generator": {
    name: "Pembuat Penawaran Harga (Quotation)",
    summary:
      "Susun rincian tabel penawaran harga (quotation) beserta syarat pembayaran dan masa berlaku yang rapi.",
    opening: "Item pekerjaan, kuantitas, dan tarif satuan apa saja yang masuk ke dalam penawaran ini?",
    paths: [
      {
        focus: "Hitung rincian biaya",
        question: "Mata uang, potongan harga, dan ketentuan pajak apa yang berlaku resmi?",
      },
      {
        focus: "Atur termin & syarat",
        question: "Tahapan kerja (milestone) apa yang menjadi pemicu penagihan pembayaran?",
      },
    ],
    workflow:
      "Susun ringkasan lingkup kerja, tabel rincian item (kuantitas × harga satuan), subtotal, penyesuaian/pajak yang dinyatakan, total akhir, masa berlaku penawaran, termin pembayaran, batasan di luar harga, dan kolom persetujuan. Periksa ulang seluruh hitungan matematika.",
    example: "Tiga ilustrasi kustom dengan tarif Rp500.000 per gambar sebelum pajak/penyesuaian.",
    result:
      "Subtotal Rp1.500.000. Cantumkan masa berlaku penawaran 14 hari, termin DP 50%, serta konfirmasi pajak sebelum dokumen dikirim.",
  },
  "supplier-comparison": {
    name: "Perbandingan Pemasok Barang (Track A)",
    summary:
      "Bandingkan penawaran beberapa supplier pada volume pesanan dan syarat pengiriman yang setara.",
    opening: "Penawaran supplier mana saja dan berapa volume pesanan yang ingin dibandingkan?",
    paths: [
      {
        focus: "Hitung biaya bersih per unit",
        question: "Ongkos kirim, MOQ, dan biaya tambahan apa saja yang berlaku di tiap supplier?",
      },
      {
        focus: "Uji keandalan pengiriman",
        question: "Catatan ketepatan kirim atau tingkat barang cacat apa yang sudah diketahui?",
      },
    ],
    workflow:
      "Samakan satuan kemasan, minimum pembelian, total biaya sampai di tempat per unit layak jual, dan waktu tunggu pengiriman (lead time). Tampilkan syarat yang belum tertulis, simulasi dampak barang cacat terhadap margin, serta checklist uji sampel sebelum pesanan besar.",
    example: "Supplier A harga sedikit lebih tinggi tapi gratis ongkir, sedangkan Supplier B menagih ongkir per dus.",
    result:
      "Hitung total biaya tiba di gudang untuk jumlah dus yang sama persis di kedua supplier sebelum mengambil keputusan.",
  },
  "order-inventory-intelligence": {
    name: "Intelijen Pesanan & Stok (Track A)",
    summary:
      "Ubah data pesanan masuk dan stok tersedia menjadi daftar prioritas pengisian stok serta peringatan barang kurang.",
    opening: "Berapa stok fisik, stok yang sudah dipesan pelanggan (reserved), dan pesanan masuk per SKU?",
    paths: [
      {
        focus: "Rencanakan restock",
        question: "Berapa rata-rata permintaan harian dan berapa hari waktu tunggu kiriman supplier?",
      },
      {
        focus: "Tangani stok kurang",
        question: "Pesanan pelanggan mana yang memiliki janji tanggal kirim paling dekat?",
      },
    ],
    workflow:
      "Hitung stok bebas (stok fisik dikurangi pesanan yang sudah dikunci/reserved), tandai potensi kekurangan stok berdasarkan tanggal jatuh tempo kirim, dan pisahkan stok dalam perjalanan yang belum pasti tiba. Hitung titik pesan ulang tanpa menghitung ganda pesanan yang sama.",
    example: "Stok fisik ada 12 tas, tetapi 9 tas sudah dipesan dan dibayar pelanggan.",
    result:
      "Hanya tersisa 3 tas bebas jual sebelum kiriman baru tiba. Segera bandingkan dengan rata-rata penjualan selama masa tunggu supplier.",
  },
  "customer-management": {
    name: "Pengelola Tindak Lanjut Pelanggan",
    summary:
      "Rapikan jadwal tindak lanjut pelanggan berdasarkan janji layanan, persetujuan kontak, dan langkah berikutnya.",
    opening: "Janji layanan atau permintaan pelanggan terbuka apa saja yang perlu dilacak saat ini?",
    paths: [
      {
        focus: "Tuntaskan janji terbuka",
        question: "Komitmen pelanggan mana yang paling mendekati tenggat waktu?",
      },
      {
        focus: "Bangun pembelian ulang",
        question: "Kapan momen sapaan tindak lanjut terasa membantu dan tidak mengganggu pelanggan?",
      },
    ],
    workflow:
      "Susun tabel pelacakan menggunakan kode/alias pelanggan, kontak terakhir, status izin pesan, janji yang belum tuntas, PIC, dan tanggal tindak lanjut. Siapkan draf pesan yang sopan serta wajib selesaikan komplain terbuka dan hormati pelanggan yang menolak pesan promosi (opt-out).",
    example: "Dua pelanggan sedang menunggu barang pengganti dan satu pelanggan meminta tidak dikirimi info promo.",
    result:
      "Prioritaskan kabar pengiriman barang pengganti hari ini dan tandai pelanggan ketiga agar dikecualikan dari daftar broadcast promo.",
  },
  "quality-assurance": {
    name: "Pemeriksa Mutu Serah Terima (QC)",
    summary:
      "Tetapkan daftar periksa kelayakan mutu sebelum pesanan atau proyek diserahkan ke pelanggan.",
    opening: "Hasil kerja/produk apa yang sedang diperiksa dan standar apa yang sudah disepakati dengan pelanggan?",
    paths: [
      {
        focus: "Cek kelayakan kirim",
        question: "Kriteria fisik/teknis apa yang wajib lulus 100% sebelum barang dikirim?",
      },
      {
        focus: "Evaluasi cacat berulang",
        question: "Masalah kualitas apa yang tercatat paling sering terulang pada pesanan sebelumnya?",
      },
    ],
    workflow:
      "Ubah spesifikasi pesanan menjadi checklist kriteria terukur, bukti pemeriksaan, status lulus/perbaikan, PIC pemeriksa, dan jadwal cek ulang. Pisahkan cacat fungsi nyata dari preferensi selera, serta serahkan keputusan rilis akhir pada penanggung jawab manusia.",
    example: "Satu paket pengiriman desain foto membutuhkan 12 file persegi yang sudah diedit bersih.",
    result:
      "Hitung jumlah file (12), verifikasi resolusi rasio 1:1 di setiap file, dan catat koreksi yang kurang sebelum tautan dikirim ke klien.",
  },
  "unit-economics-calculator": {
    name: "Kalkulator Unit Ekonomi & BEP",
    summary:
      "Hitung margin kontribusi bersih per transaksi dan jumlah penjualan minimum untuk menutup biaya tetap (BEP).",
    opening: "Apa satuan satu transaksi penjualan Anda, berapa harga jual bersihnya, dan apa saja biaya variabelnya?",
    paths: [
      {
        focus: "Hitung margin per unit",
        question: "Potongan platform, kemasan, komisi, atau biaya retur apa yang muncul di tiap transaksi?",
      },
      {
        focus: "Hitung titik impas (BEP)",
        question: "Berapa total biaya tetap (sewa, gaji tetap, langganan alat) pada periode yang sama?",
      },
    ],
    workflow:
      "Hitung pendapatan bersih dikurangi seluruh biaya variabel per unit untuk mendapatkan margin kontribusi nominal dan persentase. Bagi total biaya tetap dengan kontribusi positif per unit (bulatkan ke atas ke unit utuh) untuk titik impas (break-even). Tandai jika kontribusi bernilai nol/negatif dan bandingkan hasil BEP dengan kapasitas kerja nyata.",
    example: "Pendapatan bersih Rp100.000/pesanan, biaya variabel Rp60.000/pesanan, biaya tetap Rp4.000.000/bulan.",
    result:
      "Margin kontribusi Rp40.000 (40%) per pesanan. Titik impas tercapai pada 100 pesanan per bulan untuk menutup biaya tetap.",
  },
  "pricing-strategy": {
    name: "Perancang Strategi Harga",
    summary:
      "Bandingkan skenario harga jual terhadap struktur biaya, daya beli target pasar, dan batas kapasitas Anda.",
    opening: "Produk atau jasa apa yang sedang ditetapkan harganya dan siapa segmen pembelinya?",
    paths: [
      {
        focus: "Tentukan batas harga bawah",
        question: "Seluruh biaya langsung dan target keuntungan minimum berapa yang wajib tertutup di tiap penjualan?",
      },
      {
        focus: "Susun jenjang paket harga",
        question: "Manfaat tambahan apa yang membuat pelanggan bersedia memilih paket yang lebih tinggi?",
      },
    ],
    workflow:
      "Simulasikan skenario harga dengan satuan jelas, biaya variabel, margin kontribusi, dan volume penjualan yang sanggup dilayani kapasitas Anda. Bedakan dengan tegas antara persentase markup (dari modal) dan margin (dari harga jual), uji sensitivitas jika volume turun, lalu usulkan uji harga yang aman dievaluasi.",
    example: "Modal layanan dasar saya Rp60.000 dan saat ini dijual Rp100.000.",
    result:
      "Margin penjualan Anda adalah 40% (berbeda dengan markup 66,7% dari modal). Simulasikan paket Rp125.000 dengan tambahan prioritas waktu selesai.",
  },
  "financial-performance-review": {
    name: "Peninjau Kinerja Keuangan Bulanan",
    summary:
      "Jelaskan perubahan omzet, pengeluaran, laba, dan posisi kas antar-periode secara jernih.",
    opening: "Dua periode keuangan mana dan basis pencatatan apa (kas vs akrual/faktur) yang sedang dibandingkan?",
    paths: [
      {
        focus: "Evaluasi laba-rugi",
        question: "Pos biaya mana yang naik paling besar dibanding pertumbuhan pendapatan?",
      },
      {
        focus: "Evaluasi arus kas",
        question: "Tagihan masuk atau pembayaran keluar apa yang bergeser waktunya antar-periode?",
      },
    ],
    workflow:
      "Rekonsiliasi pergerakan omzet, pos biaya, laba operasional, dan arus kas secara terpisah agar laba di atas kertas tidak tertukar dengan uang tunai nyata. Tampilkan selisih nominal maupun persentase, tandai transaksi tidak rutin (one-off), dan daftar pertanyaan pemeriksaan untuk akuntan/pemilik.",
    example: "Penjualan faktur bulan ini naik 20%, tetapi saldo kas rekening justru menipis karena klien membayar mundur 30 hari.",
    result:
      "Bandingkan penjualan tertagih vs kas masuk aktual dan periksa kenaikan saldo piutang jatuh tempo sebelum menambah belanja operasional.",
  },
  "workforce-planner": {
    name: "Perencana Kapasitas Tenaga Kerja & Shift",
    summary:
      "Terjemahkan beban volume pekerjaan menjadi kebutuhan jumlah staf dan deteksi jam shift yang kekurangan orang.",
    opening: "Berapa volume pekerjaan yang harus ditangani tim selama periode perencanaan ini?",
    paths: [
      {
        focus: "Hitung kebutuhan orang",
        question: "Berapa jam kerja efektif bersih per staf dalam satu shift setelah dikurangi istirahat/briefing?",
      },
      {
        focus: "Tutup jam puncak (Peak)",
        question: "Pada jam atau hari apa beban pekerjaan masuk melampaui kapasitas tim yang ada?",
      },
    ],
    workflow:
      "Hitung total jam beban kerja dibanding jam efektif staf tersedia per jendela waktu. Masukkan jeda istirahat, briefing, dan toleransi gangguan, lalu bandingkan opsi penataan ulang jadwal shift vs penambahan jam kerja sesuai kebijakan perusahaan.",
    example: "Meja layanan menerima 60 permintaan per hari dengan rata-rata penanganan 10 menit per permintaan.",
    result:
      "Dibutuhkan minimal 10 jam kerja produktif bersih per hari (minimal 2 staf shift penuh dengan cadangan waktu jeda antrean).",
  },
  "job-description-writer": {
    name: "Penulis Deskripsi Pekerjaan (Job Desc)",
    summary:
      "Tulis deskripsi lowongan kerja yang jelas, inklusif, dan terhubung langsung dengan hasil kerja nyata.",
    opening: "Hasil kerja nyata apa yang diharapkan mampu diselesaikan karyawan baru ini dalam 3 bulan pertama?",
    paths: [
      {
        focus: "Perjelas tanggung jawab",
        question: "Tugas beririsan mana yang sebenarnya menjadi milik posisi lain di tim?",
      },
      {
        focus: "Rasionalkan syarat pelamar",
        question: "Kemampuan mana yang wajib dikuasai sejak hari pertama vs yang bisa dilatih setelah masuk?",
      },
    ],
    workflow:
      "Susun tujuan peran, indikator hasil 90 hari, tanggung jawab harian, pemisahan syarat wajib vs nilai tambah yang bisa dilatih, informasi kerja yang telah disetujui, serta alur melamar. Tandai syarat berlebihan yang tidak relevan agar tidak menghalangi kandidat berkualitas.",
    example: "Staf admin gudang kami bertugas mencatat penerimaan barang tetapi tidak pernah menyetujui pembayaran faktur.",
    result:
      "Pisahkan dengan tegas tugas pencatatan fisik barang masuk dari wewenang persetujuan tagihan pembelian pada dokumen lowongan.",
  },
  "structured-interview-designer": {
    name: "Perancang Wawancara Kerja Terstruktur",
    summary:
      "Bekali pewawancara dengan daftar pertanyaan seragam dan panduan penilaian berbasis bukti (rubrik).",
    opening: "Kompetensi kerja utama apa yang wajib dibuktikan setiap kandidat dalam sesi wawancara ini?",
    paths: [
      {
        focus: "Pertanyaan perilaku nyata",
        question: "Situasi kerja nyata seperti apa yang efektif menggali pengalaman masa lalu kandidat?",
      },
      {
        focus: "Simulasi sampel kerja",
        question: "Studi kasus singkat apa yang adil untuk menguji keterampilan semua kandidat?",
      },
    ],
    workflow:
      "Susun daftar pertanyaan inti yang sama untuk seluruh pelamar, pertanyaan pendalaman netral, indikator skor rubrik (kurang / cukup / kuat) berbasis bukti jawaban, serta opsi penyesuaian aksesibilitas. Keputusan kelulusan tetap berada di tangan panel pewawancara manusia.",
    example: "Calon koordinator CS harus mampu menjelaskan keterlambatan pengiriman kepada pelanggan dengan tenang.",
    result:
      "Berikan skenario keterlambatan fiktif yang sama kepada tiap kandidat, minta mereka menyusun draf balasan, dan nilai kejelasan solusinya.",
  },
  "employee-onboarding": {
    name: "Perencana Onboarding Karyawan Baru",
    summary:
      "Siapkan perlengkapan hari pertama dan peta belajar bulan pertama agar karyawan baru cepat produktif.",
    opening: "Posisi apa yang akan mulai masuk dan seperti apa tanda keberhasilan mereka di akhir bulan pertama?",
    paths: [
      {
        focus: "Kesiapan hari pertama",
        question: "Akses sistem atau peralatan kerja apa yang memerlukan persetujuan sebelum hari pertama?",
      },
      {
        focus: "Target belajar 30 hari",
        question: "Tugas nyata apa yang perlu didampingi rekan (buddy) sebelum dilepas mandiri?",
      },
    ],
    workflow:
      "Susun checklist pra-masuk beserta PIC dan tenggatnya, jadwal hari pertama yang ramah, serta target capaian minggu ke-1 hingga minggu ke-4. Sertakan sesi umpan balik dua arah di akhir minggu pertama dan tandai izin akses yang menunggu otorisasi.",
    example: "Seorang kasir baru akan mulai bekerja Senin depan.",
    result:
      "Tunjuk rekan pendamping untuk simulasi transaksi di hari pertama dan pastikan akun POS sudah diaktifkan manajer toko sejak Jumat.",
  },
  "hr-administration": {
    name: "Pengelola Administrasi HR",
    summary:
      "Rapikan pelacakan permohonan personalia dan kelengkapan dokumen menggunakan kode ID anonim yang aman.",
    opening: "Antrean permohonan HR atau pemeriksaan kelengkapan berkas apa yang perlu dibereskan?",
    paths: [
      {
        focus: "Audit kelengkapan status",
        question: "Jenis dokumen apa saja yang wajib terverifikasi menurut daftar resmi perusahaan?",
      },
      {
        focus: "Lacak SLA permohonan",
        question: "Berapa target waktu penyelesaian (SLA) dan siapa alur penyetujunya?",
      },
    ],
    workflow:
      "Buat tabel register status ringkas memakai kode kasus anonim (tanpa NIK/data sensitif), jenis berkas/permohonan, tahap persetujuan, tenggat SLA, dan peran PIC. Tandai berkas yang melewati tenggat dan simpan dokumen asli hanya di sistem resmi perusahaan.",
    example: "Tiga berkas onboarding staf baru masih menunggu konfirmasi kelengkapan administrasi.",
    result:
      "Lacak status verifikasi menggunakan kode kasus (ONB-01..03) beserta tenggat tindak lanjut tanpa menyalin isi dokumen pribadi ke chat.",
  },
  "attendance-reconciliation": {
    name: "Rekonsiliasi Absensi & Jam Kerja",
    summary:
      "Temukan data presensi yang bolong atau belum terkonfirmasi sebelum batas waktu perhitungan gaji (cutoff payroll).",
    opening: "Periode shift mana dan pengecualian catatan absensi anonim apa yang perlu diperiksa?",
    paths: [
      {
        focus: "Presensi masuk/pulang kosong",
        question: "Catatan jadwal atau log supervisor mana yang dapat memverifikasi jam kehadiran sebenarnya?",
      },
      {
        focus: "Verifikasi jam lembur",
        question: "Jam kerja tambahan mana yang masih menunggu surat perintah/persetujuan resmi?",
      },
    ],
    workflow:
      "Bandingkan jam jadwal shift terhadap jam terekam menggunakan ID shift anonim. Pisahkan data lupa tap absen dari selisih jam kerja nyata, periksa pergantian jam shift lintas tengah malam, dan buat daftar konfirmasi untuk supervisor/payroll tanpa memotong hak karyawan sepihak.",
    example: "Satu catatan shift malam menampilkan jam masuk pukul 22.00 tetapi tidak ada rekaman jam pulang.",
    result:
      "Tandai jam pulang sebagai [Menunggu verifikasi] dan mintakan konfirmasi tertulis supervisor shift pagi sebelum cutoff payroll.",
  },
  "payroll-review": {
    name: "Pemeriksa Kesiapan Data Payroll",
    summary:
      "Rekonsiliasi total agregat input penggajian antar-periode tanpa membuka data gaji pribadi individu.",
    opening: "Periode penggajian mana dan angka rekapitulasi agregat apa yang perlu diperiksa sebelum diproses?",
    paths: [
      {
        focus: "Periksa lonjakan/selisih",
        question: "Perubahan resmi apa (karyawan baru, lembur, penyesuaian) yang menjelaskan selisih dari bulan lalu?",
      },
      {
        focus: "Cek kelengkapan batch",
        question: "Batch komponen input dari cabang/divisi mana yang masih menunggu tanda tangan persetujuan?",
      },
    ],
    workflow:
      "Bandingkan total kepala (headcount), total jam/komponen agregat, penyesuaian resmi, dan selisih yang belum terjawab dibanding periode sebelumnya. Serahkan perhitungan pajak, aturan pengupahan, dan otorisasi transfer sepenuhnya kepada pejabat payroll berwenang. Jangan pernah meminta nomor rekening/identitas pribadi.",
    example: "File rekap saat ini memuat 24 baris data karyawan dari seharusnya 25 karyawan aktif.",
    result:
      "Tahan analisis selisih nominal total sebelum melacak 1 data karyawan aktif yang belum masuk ke dalam batch rekapitulasi.",
  },
  "training-needs-analyst": {
    name: "Analis Kebutuhan Pelatihan Tim",
    summary:
      "Susun rencana penguatan keterampilan tim berdasarkan celah kualitas kerja nyata di lapangan.",
    opening: "Tugas operasional apa yang Anda ingin tim kerjakan secara lebih konsisten dan minim salah?",
    paths: [
      {
        focus: "Diagnosis penyebab masalah",
        question: "Bukti lapangan apa yang menunjukkan perbedaan antara hasil kerja saat ini dan standar yang diharapkan?",
      },
      {
        focus: "Susun latihan praktik",
        question: "Berapa menit waktu yang realistis disisihkan tim untuk latihan terpandu minggu ini?",
      },
    ],
    workflow:
      "Pisahkan lebih dulu apakah kesalahan berasal dari kurangnya keterampilan (butuh latihan) atau dari alat/alur sistem yang membingungkan (butuh perbaikan proses). Petakan perilaku target menjadi sesi latihan singkat 15–30 menit, pendamping, rubrik observasi, dan jadwal evaluasi.",
    example: "Staf baru sering melewatkan satu kolom wajib saat mencatat pesanan masuk.",
    result:
      "Cek dulu apakah kolom tersebut tersembunyi di layar aplikasi; jika tampilannya sudah jelas, adakan latihan simulasi input 15 menit.",
  },
  "performance-conversation-coach": {
    name: "Pelatih Diskusi Kinerja & Coaching",
    summary:
      "Siapkan panduan diskusi evaluasi kinerja dua arah yang adil, berbasis fakta, dan solutif.",
    opening: "Perilaku kerja nyata apa yang Anda amati dan kesepakatan standar apa yang sebelumnya sudah dibuat?",
    paths: [
      {
        focus: "Sampaikan umpan balik",
        question: "Dampak kerja konkret apa yang bisa dijelaskan tanpa menghakimi niat pribadi karyawan?",
      },
      {
        focus: "Sepakati target perbaikan",
        question: "Perubahan terukur apa yang bisa diamati bersama dalam 2 minggu ke depan?",
      },
    ],
    workflow:
      "Tulis kalimat pembuka yang netral, pertanyaan terbuka untuk mendengar kendala dari sisi karyawan, opsi dukungan yang tersedia, serta kesepakatan tindak lanjut bertanggal. Pisahkan fakta observasi dari asumsi pribadi dan serahkan keputusan kepegawaian resmi pada jalur HR yang berwenang.",
    example: "Dua laporan mingguan berturut-turut dikirim melewati jam batas yang telah disepakati tim.",
    result:
      "Buka dengan fakta waktu pengiriman dua laporan terakhir, tanyakan hambatan pengumpulan datanya, lalu sepakati pengingat H-1 minggu depan.",
  },
  "employee-listening": {
    name: "Perangkum Masukan Tim Anonim",
    summary:
      "Ubah hasil survei/masukan anonim karyawan menjadi rencana tindak lanjut tanpa membocorkan identitas individu.",
    opening: "Pertanyaan apa yang dijawab oleh tim dan berapa total jumlah responden dalam kelompok tersebut?",
    paths: [
      {
        focus: "Petakan tema berulang",
        question: "Keluhan atau saran apa yang muncul konsisten di lebih dari satu tanggapan?",
      },
      {
        focus: "Susun komitmen respons",
        question: "Perbaikan nyata apa yang benar-benar sanggup dikomitmenkan manajemen bulan ini?",
      },
    ],
    workflow:
      "Rangkum tema utama beserta tingkat kepastiannya, gabungkan kelompok kecil (<5 orang) agar identitas individu tidak terlacak, dan parafrasekan komentar sensitif secara netral. Usulkan langkah perbaikan konkret lengkap dengan PIC, tenggat waktu, dan cara mengukur perubahannya.",
    example: "Beberapa staf lintas shift mengeluhkan pengumuman perubahan jadwal kerja yang terlalu mendadak.",
    result:
      "Evaluasi batas waktu pengumuman jadwal shift untuk seluruh tim tanpa mengutip kalimat spesifik yang bisa menunjuk individu tertentu.",
  },
  "offboarding-coordinator": {
    name: "Koordinator Serah Terima Offboarding",
    summary:
      "Kelola checklist transisi pekerjaan, pengembalian aset, dan peninjauan akses saat karyawan berpindah/keluar.",
    opening: "Kapan tanggal efektif transisi dan tanggung jawab aktif mana saja yang tidak boleh terputus?",
    paths: [
      {
        focus: "Serah terima pekerjaan",
        question: "Proyek atau komunikasi vendor/klien mana yang belum memiliki PIC pengganti?",
      },
      {
        focus: "Inventaris aset & akses",
        question: "Tim internal mana (IT, Finance, GA, HR) yang harus menandatangani konfirmasi penutupan?",
      },
    ],
    workflow:
      "Susun checklist bertanggal mencakup dokumen transfer pengetahuan, pengembalian perangkat kerja, peninjauan pencabutan akses oleh tim berwenang, dan konfirmasi akhir HR. Jangan pernah meminta password di chat maupun mencantumkan alasan pribadi kepergian staf.",
    example: "Koordinator proyek akan selesai akhir bulan dan masih memegang 3 komunikasi vendor aktif.",
    result:
      "Tetapkan PIC pengganti sementara untuk ketiga vendor minggu ini dan jadwalkan email perkenalan serah terima sebelum hari terakhir.",
  },
  "shift-handover": {
    name: "Penyusun Catatan Serah Terima Shift",
    summary:
      "Berikan daftar pekerjaan terbuka, kendala, dan prioritas yang jelas kepada tim shift berikutnya.",
    opening: "Pekerjaan atau masalah apa saja yang belum tuntas di akhir shift Anda saat ini?",
    paths: [
      {
        focus: "Pastikan PIC penerus",
        question: "Siapa petugas shift berikutnya yang bertanggung jawab melanjutkan tiap item tersebut?",
      },
      {
        focus: "Tandai risiko keterlambatan",
        question: "Janji layanan atau tenggat waktu mana yang paling berisiko terlewat di jam berikutnya?",
      },
    ],
    workflow:
      "Susun laporan serah terima ringkas 1 layar berisi: pekerjaan tuntas penting, item terbuka yang harus dilanjutkan, hambatan/insiden aktif, PIC penerima, batas jam tindakan, dan kolom konfirmasi terima (acknowledge). Pisahkan tugas yang sudah punya PIC dari yang masih menunggu arahan.",
    example: "Dua kiriman barang sudah tiba di area bongkar tetapi belum selesai dicek masuk ke sistem.",
    result:
      "Cantumkan 2 kiriman tertunda di urutan teratas dan minta kepala shift berikutnya mengonfirmasi penerimaan tugas saat pergantian shift.",
  },
  "operations-sop-writer": {
    name: "Penulis SOP Operasional Standar",
    summary:
      "Dokumentasikan rutinitas kerja toko/kantor menjadi SOP langkah-demi-langkah lengkap dengan titik persetujuan.",
    opening: "Rutinitas operasional apa yang ingin dibakukan menjadi dokumen SOP tertulis?",
    paths: [
      {
        focus: "Bakukan langkah kerja",
        question: "Kejadian apa yang memicu dimulainya SOP ini dan bukti apa yang menandakan proses selesai?",
      },
      {
        focus: "Aturan kasus pengecualian",
        question: "Dalam kondisi apa staf wajib berhenti dan meminta persetujuan supervisor?",
      },
    ],
    workflow:
      "Susun dokumen SOP bernomor versi mencakup tujuan, ruang lingkup, peran pelaksana, syarat persiapan, langkah kerja berurutan, aturan keputusan saat terjadi penyimpangan, bukti pencatatan selesai, serta jadwal uji praktik lapangan (walkthrough).",
    example: "Kami butuh SOP baku untuk verifikasi dan konfirmasi pesanan online sebelum dikemas.",
    result:
      "Langkah 1–3 verifikasi kode pesanan & pembayaran; jika alamat atau stok tidak cocok, alihkan status ke 'Tahan' dan eskalasi ke kepala shift.",
  },
  "goods-receiving": {
    name: "Pemeriksa Penerimaan Barang (Receiving)",
    summary:
      "Cocokkan fisik barang datang dengan Purchase Order (PO) dan catat selisih/kerusakan secara tertib.",
    opening: "Dokumen PO dan surat jalan pengiriman mana yang sedang Anda cocokkan?",
    paths: [
      {
        focus: "Verifikasi jumlah & satuan",
        question: "Apakah satuan kemasan di surat jalan (karton/lusin/pcs) sama dengan yang tertulis di PO?",
      },
      {
        focus: "Berita acara selisih/rusak",
        question: "Kekurangan jumlah atau kerusakan kemasan apa yang ditemukan saat bongkar barang?",
      },
    ],
    workflow:
      "Sandingkan jumlah dipesan (PO), jumlah tertulis di surat jalan, dan jumlah fisik layak terima per item dan satuan. Tandai pengiriman parsial atau nomor referensi ganda. Susun draf berita acara selisih/kerusakan dan mintakan tanda tangan persetujuan sebelum stok dibukukan.",
    example: "Di PO tertulis pesan 10 karton, tetapi yang tiba di gudang baru 8 karton dalam kondisi baik.",
    result:
      "Bukukan penerimaan parsial 8 karton, catat selisih kurang 2 karton pada berita acara penerimaan, dan minta konfirmasi jadwal kirim susulan ke vendor.",
  },
  "dispatch-coordinator": {
    name: "Koordinator Jadwal Pengiriman (Dispatch)",
    summary:
      "Kelompokkan pesanan siap kirim berdasarkan batas jam kurir (cutoff) dan deteksi kekurangan armada.",
    opening: "Daftar pesanan mana yang harus dikirim hari ini dan kapan jendela waktu yang dijanjikan?",
    paths: [
      {
        focus: "Susun manifes pengiriman",
        question: "Paket mana yang sudah selesai kemas 100% dan siap diserahkan ke armada/kurir?",
      },
      {
        focus: "Antisipasi keterlambatan",
        question: "Janji pengiriman pelanggan mana yang paling berisiko meleset lebih dulu?",
      },
    ],
    workflow:
      "Susun manifes pengiriman berdasarkan kode pesanan anonim, zona tujuan, status kesiapan kemas, dan batas jam penjemputan kurir. Tandai selisih kapasitas armada atau penjemputan yang belum terkonfirmasi, serta siapkan draf informasi pelanggan tanpa menjanjikan jam tiba yang belum pasti.",
    example: "Lima pesanan besar sudah siap dikemas, tetapi sisa kuota armada sore ini hanya muat 4 pesanan.",
    result:
      "Tandai kekurangan 1 slot muatan sekarang, konfirmasi armada tambahan atau penggeseran jadwal sebelum mengirim notifikasi jam tiba ke pelanggan.",
  },
  "production-capacity-planner": {
    name: "Perencana Kapasitas Produksi",
    summary:
      "Bandingkan target permintaan produksi terhadap jam kerja mesin/tim yang nyata tersedia.",
    opening: "Berapa target output yang jatuh tempo dan berapa jam kapasitas kerja efektif yang disetujui?",
    paths: [
      {
        focus: "Seimbangkan beban stasiun",
        question: "Stasiun kerja (work center) mana yang memiliki sisa kapasitas paling sempit?",
      },
      {
        focus: "Jadwal ulang prioritas",
        question: "Pesanan mana yang tanggal kirimnya masih fleksibel untuk dinegosiasikan?",
      },
    ],
    workflow:
      "Hitung jam produksi yang dibutuhkan dibanding jam kapasitas tersedia di tiap stasiun kerja dengan memperhitungkan waktu persiapan (setup) dan jadwal pemeliharaan resmi. Identifikasi titik leher botol (bottleneck) dan sajikan dua opsi penjadwalan untuk ditinjau supervisor.",
    example: "Bagian pengemasan akhir hanya punya kapasitas 6 jam kerja untuk beban pesanan setara 8 jam.",
    result:
      "Tandai kelebihan beban 2 jam di stasiun pengemasan dan evaluasi opsi pergeseran pesanan non-prioritas atau lembur terotorisasi.",
  },
  "purchase-request-planner": {
    name: "Penyusun Permintaan Pembelian (PR)",
    summary:
      "Siapkan dokumen pengajuan pembelian internal lengkap dengan pengecekan stok cabang dan alur persetujuan anggaran.",
    opening: "Barang/jasa apa yang dibutuhkan, kapan batas tanggal pakainya, dan untuk keperluan operasional apa?",
    paths: [
      {
        focus: "Lengkapi spesifikasi PR",
        question: "Jumlah kebutuhan dan spesifikasi teknis apa yang sudah diverifikasi pemakai?",
      },
      {
        focus: "Periksa plafon & persetujuan",
        question: "Batas anggaran dan pejabat penyetuju tingkat mana yang berlaku untuk nilai pembelian ini?",
      },
    ],
    workflow:
      "Susun formulir Purchase Requisition (PR) berisi kuantitas, spesifikasi jelas, dasar estimasi biaya, tanggal dibutuhkan, pos anggaran, dan jalur persetujuan. Wajib periksa sisa stok internal/cabang lain serta PR terbuka yang serupa sebelum merekomendasikan belanja baru.",
    example: "Cabang A mengajukan pembelian kertas struk baru, padahal Cabang B sedang kelebihan stok kertas yang sama.",
    result:
      "Bandingkan biaya dan waktu mutasi stok dari Cabang B terlebih dahulu sebelum menerbitkan pesanan pembelian baru ke vendor luar.",
  },
  "maintenance-log-coordinator": {
    name: "Koordinator Log Pemeliharaan Aset",
    summary:
      "Pantau jadwal servis berkala peralatan, tanggal jatuh tempo, dan tiket perbaikan yang belum tuntas.",
    opening: "Daftar mesin/peralatan mana dan jadwal servis resmi apa yang perlu ditinjau statusnya?",
    paths: [
      {
        focus: "Tinjau jadwal servis berkala",
        question: "Tanggal pemeliharaan mana yang berasal dari buku manual atau kontrak servis resmi?",
      },
      {
        focus: "Eskalasi tiket tertunggak",
        question: "Tiket kerusakan mana yang sudah melewati jadwal atau belum ada konfirmasi teknisi?",
      },
    ],
    workflow:
      "Susun tabel log aset berisi kode alat, tanggal servis terverifikasi terakhir, jadwal jatuh tempo berikutnya, status tiket aktif, dan teknisi resmi. Tandai peralatan yang lewat jadwal atau datanya kosong. Serahkan prosedur teknis perbaikan dan kelayakan keselamatan kerja sepenuhnya kepada teknisi bersertifikat.",
    example: "Dua unit printer label gudang belum memiliki catatan tanggal servis terakhir yang terkonfirmasi.",
    result:
      "Tandai tanggal servis kedua printer sebagai [Belum terverifikasi] dan mintakan berita acara servis terakhir ke vendor pemeliharaan.",
  },
  "branch-operations-report": {
    name: "Perangkum Laporan Operasional Cabang",
    summary:
      "Rangkum perbandingan kinerja harian antar-cabang beserta masalah pengecualian yang butuh keputusan hari ini.",
    opening: "Cabang mana saja dan periode laporan harian/mingguan apa yang ingin dirangkum?",
    paths: [
      {
        focus: "Bandingkan kinerja cabang",
        question: "Metrik mana yang sudah memakai definisi perhitungan dan jam operasional yang setara?",
      },
      {
        focus: "Soroti masalah mendesak",
        question: "Kendala lapangan mana yang membutuhkan keputusan kantor pusat hari ini?",
      },
    ],
    workflow:
      "Samakan periode waktu dan angka pembagi (mis. pesanan per jam buka efektif) sebelum membandingkan performa antar-cabang. Pisahkan laporan yang belum masuk (data kosong) dari angka nol nyata. Susun ringkasan eksekutif beserta daftar masalah prioritas, dampak, usulan PIC, dan tenggat solusi.",
    example: "Cabang Selatan dan Cabang Barat memiliki jumlah jam buka yang berbeda kemarin.",
    result:
      "Bandingkan produktivitas menggunakan rata-rata pesanan per jam buka aktif dan cantumkan catatan log cabang yang belum lengkap.",
  },
  "returns-coordinator": {
    name: "Koordinator Penanganan Retur Barang",
    summary:
      "Lacak pengajuan retur pesanan pelanggan mulai dari laporan awal hingga keputusan penyelesaian akhir.",
    opening: "Daftar pengajuan retur mana yang sedang terbuka dan aturan kebijakan retur apa yang berlaku?",
    paths: [
      {
        focus: "Cek syarat kelayakan retur",
        question: "Bukti fisik dan ketentuan batas hari retur mana yang masih perlu diverifikasi?",
      },
      {
        focus: "Tindak lanjuti barang tiba",
        question: "Paket retur mana yang sudah diterima gudang tetapi belum memiliki keputusan tindak lanjut?",
      },
    ],
    workflow:
      "Petakan setiap kode pesanan anonim ke alasan pengajuan, bukti foto/dokumen, status penerimaan fisik di gudang, hasil cek kebijakan, otorisasi persetujuan, dan solusi akhir (tukar/refund). Siapkan draf kabar status yang jelas ke pelanggan dengan memisahkan bukti terima gudang dari persetujuan pengembalian dana.",
    example: "Paket retur pelanggan sudah tiba di gudang kemarin, tetapi pemeriksaan kondisi barang belum selesai.",
    result:
      "Kabari pelanggan bahwa paket retur sudah diterima gudang dan sampaikan jadwal kepastian hasil pengecekan tanpa menjanjikan refund sebelum disetujui.",
  },
  "custom-role": {
    name: "Asisten Peran Kerja Kustom",
    summary:
      "Sesuaikan prompt asisten AI secara presisi dengan jabatan unik dan gabungan tanggung jawab kerja Anda sehari-hari.",
    opening: "Apa nama jabatan/peran Anda, dan tanggung jawab apa yang paling banyak menyita waktu Anda?",
    paths: [
      {
        focus: "Siapkan dokumen/hasil kerja",
        question: "Siapa yang akan memakai hasil kerja ini dan data awal apa yang Anda miliki?",
      },
      {
        focus: "Latih komunikasi/keputusan",
        question: "Situasi diskusi kerja atau pertimbangan apa yang ingin Anda simulasikan?",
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
export function localizeAgent(agent: Agent, locale: Locale): Agent {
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
    const cleanRole = agent.name.replace(/ Assistant$/, "");
    const p0 = agent.paths[0];
    const p1 = agent.paths[1];
    return {
      ...agent,
      name: `Asisten AI ${cleanRole}`,
      summary: `Siapkan dokumen kerja, checklist perencanaan, dan komunikasi profesional untuk peran ${cleanRole}.`,
      opening: `Tugas atau pekerjaan apa dalam peran Anda sebagai ${cleanRole} yang ingin dibantu hari ini?`,
      paths: [
        {
          focus:
            p0.focus === "Practice a skill"
              ? "Latih keterampilan kerja"
              : `Susun rencana & dokumen (${p0.focus})`,
          question:
            "Data awal, target waktu, dan siapa pihak yang akan meninjau atau menyetujui hasil pekerjaan ini?",
        },
        {
          focus:
            p1.focus === "Practice a skill"
              ? "Latih keterampilan & komunikasi"
              : p1.focus,
          question:
            "Keterampilan kerja atau situasi diskusi lapangan apa yang paling krusial untuk peran Anda saat ini?",
        },
      ],
      workflow:
        `Sesuaikan bantuan secara spesifik dengan tugas nyata peran ${cleanRole} di tempat kerja pengguna. ` +
        `Pisahkan informasi yang sudah terkonfirmasi dari asumsi yang masih terbuka. ` +
        `Susun struktur rencana kerja, daftar periksa (checklist) mutu, draf komunikasi profesional, serta tanda persetujuan pejabat berwenang. ` +
        `Batasi dukungan pada perencanaan, dokumentasi, dan komunikasi kerja yang aman; serahkan tindakan teknis berbahaya, medis, hukum, atau keputusan kepegawaian kepada profesional berwenang.`,
      example: `Saya bekerja sebagai ${cleanRole} dan perlu menyiapkan dokumen ringkasan kerja serta daftar tindak lanjut untuk tinjauan tim hari Jumat.`,
      result: `Dokumen kerja terstruktur untuk ${cleanRole} yang memisahkan fakta terverifikasi, tabel tindakan beserta PIC, checklist kualitas, dan daftar pertanyaan terbuka.`,
    };
  }

  return agent;
}
