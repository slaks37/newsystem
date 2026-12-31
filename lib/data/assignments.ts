// Server-side work briefs. Send only the selected role's three outcomes to the client.
import type { Agent } from "./agents";
import type { Locale } from "@/lib/i18n/locale";
import type { Outcomes } from "./practice";

type Brief = [id: Outcomes, en: Outcomes];
const solo: Record<string, Brief> = {
  "founder-assessment": [
    [
      "Petakan waktu, keahlian dan aset yang sudah ada.",
      "Susun satu minggu kerja sesuai kapasitas pendiri.",
      "Uji rencana saat waktu kerja berkurang separuh dan tetapkan tugas yang dihentikan.",
    ],
    [
      "Map available time, skills and assets.",
      "Plan one founder week within actual capacity.",
      "Halve the available hours and identify what to drop or delegate.",
    ],
  ],
  "business-opportunity-discovery": [
    [
      "Temukan tiga masalah dari percakapan dengan calon pembeli.",
      "Urutkan peluang menurut frekuensi, biaya masalah dan akses ke pembeli.",
      "Cari bukti yang membantah peluang teratas dan tentukan kapan ide harus ditinggalkan.",
    ],
    [
      "Find three problems in buyer conversations.",
      "Rank by frequency, cost of the problem and buyer access.",
      "Seek evidence against the top opportunity and set an exit condition.",
    ],
  ],
  "business-model-design": [
    [
      "Gambarkan alur dari pembeli pertama sampai pembayaran.",
      "Bandingkan pendapatan sekali beli dan berulang per jam kerja.",
      "Uji model saat biaya akuisisi naik dan pembelian ulang turun.",
    ],
    [
      "Map the path from first buyer to payment.",
      "Compare one-off and recurring revenue per hour of founder time.",
      "Stress-test rising acquisition cost and lower repeat purchases.",
    ],
  ],
  "business-growth-advisor": [
    [
      "Cari satu hambatan utama penjualan minggu ini.",
      "Rancang eksperimen tujuh hari dengan ukuran keberhasilan.",
      "Bedakan tambahan penjualan dari perpindahan kanal dan hitung beban layanan.",
    ],
    [
      "Find one sales bottleneck this week.",
      "Design a seven-day experiment with a success measure.",
      "Separate incremental orders from channel shifts and estimate service load.",
    ],
  ],
  "industry-research": [
    [
      "Petakan pembeli, pemasok dan alternatif yang mereka gunakan.",
      "Bandingkan dua segmen dengan sumber dan tanggal yang bisa diperiksa.",
      "Periksa perbedaan definisi pasar dan ukur dampaknya pada estimasi permintaan.",
    ],
    [
      "Map buyers, suppliers and current alternatives.",
      "Compare two segments using dated, traceable sources.",
      "Resolve conflicting market definitions and bound demand estimates.",
    ],
  ],
  "market-validation": [
    [
      "Ubah satu dugaan menjadi pertanyaan wawancara netral.",
      "Siapkan uji minat berbiaya rendah dan catat perilaku pembeli.",
      "Pisahkan pujian dari komitmen nyata dan tetapkan ambang lanjut atau berhenti sebelum uji.",
    ],
    [
      "Turn an assumption into a neutral interview question.",
      "Plan a low-cost demand test and record buyer behavior.",
      "Separate praise from commitment and predefine go or stop thresholds.",
    ],
  ],
  "competitor-intelligence": [
    [
      "Susun daftar substitusi yang mungkin dipilih pembeli.",
      "Bandingkan penawaran, bukti dan batas layanan pada tanggal yang sama.",
      "Simulasikan respons pesaing dan cari keunggulan yang tetap bertahan.",
    ],
    [
      "List the buyer’s real alternatives.",
      "Compare dated offers, evidence and service boundaries.",
      "Simulate a competitor response and identify which advantage survives.",
    ],
  ],
  "customer-interview-analysis": [
    [
      "Kelompokkan kutipan anonim menurut masalah pelanggan.",
      "Hubungkan tema dengan bukti, frekuensi dan pengecualian.",
      "Cari bias rekrutmen dan periksa apakah segmen kecil mengubah kesimpulan.",
    ],
    [
      "Group anonymized quotes by customer problem.",
      "Connect themes to evidence, frequency and exceptions.",
      "Check sampling bias and whether a small segment changes the conclusion.",
    ],
  ],
  "product-selection": [
    [
      "Pilih satu produk yang sanggup dikirim sendiri.",
      "Bandingkan modal, waktu pengiriman dan margin per produk.",
      "Uji pilihan jika retur naik atau pemasok utama terlambat.",
    ],
    [
      "Choose one item you can ship alone.",
      "Compare capital, delivery time and margin by item.",
      "Reassess the choice with higher returns or a supplier delay.",
    ],
  ],
  "product-development": [
    [
      "Tentukan satu kebutuhan pelanggan untuk versi pertama.",
      "Susun prioritas fitur dan syarat penerimaan tiap fitur.",
      "Uji batas cakupan dengan skenario gagal dan aturan penundaan rilis.",
    ],
    [
      "Define one need for the first version.",
      "Prioritize features and give each an acceptance test.",
      "Challenge scope with failure scenarios and release hold criteria.",
    ],
  ],
  "business-process-analysis": [
    [
      "Petakan alur satu pesanan dari awal sampai selesai.",
      "Temukan waktu tunggu, input ganda dan penanggung jawab.",
      "Uji alur alternatif saat volume naik dan cek titik persetujuan yang hilang.",
    ],
    [
      "Map one order end to end.",
      "Find waits, duplicated input and accountable owners.",
      "Test a higher-volume path and check for missed approvals.",
    ],
  ],
  "solution-blueprint": [
    [
      "Tulis kebutuhan pengguna dan contoh hasil yang diharapkan.",
      "Petakan peran, data, layar dan alur persetujuan.",
      "Periksa cakupan izin, pengecualian dan kaitan tiap kebutuhan dengan uji penerimaan.",
    ],
    [
      "Write user needs and an example outcome.",
      "Map roles, data, screens and approvals.",
      "Trace each requirement to an acceptance test, including permissions and exceptions.",
    ],
  ],
  "ai-assisted-prototype-builder": [
    [
      "Tulis instruksi prototipe satu layar dengan data contoh.",
      "Susun prompt pembuatan bertahap beserta uji interaksi.",
      "Rancang pemeriksaan regresi, privasi dan kriteria penghentian uji prototipe.",
    ],
    [
      "Draft a one-screen prototype brief with sample data.",
      "Stage the build prompts with interaction checks.",
      "Specify regression, privacy and stop criteria for prototype testing.",
    ],
  ],
  "brand-positioning": [
    [
      "Tulis satu kalimat tentang manfaat bagi pembeli utama.",
      "Uji dua pesan dengan bukti dan keberatan pembeli.",
      "Bandingkan daya pembeda per segmen dan identifikasi klaim yang belum terbukti.",
    ],
    [
      "Describe the benefit to one buyer in a sentence.",
      "Test two messages against proof and objections.",
      "Compare differentiation across segments and flag unsupported claims.",
    ],
  ],
  "marketing-campaign-planner": [
    [
      "Pilih tujuan kampanye dan satu kanal utama.",
      "Susun jadwal, biaya dan pengukuran tiap tahap.",
      "Uji atribusi lintas kanal dan aturan pemindahan anggaran saat hasil meleset.",
    ],
    [
      "Choose a campaign goal and one channel.",
      "Schedule each step with cost and measurement.",
      "Challenge attribution and set rules for shifting spend if results drift.",
    ],
  ],
  "landing-page-builder": [
    [
      "Tulis judul, manfaat dan satu ajakan bertindak.",
      "Susun alur halaman dari keberatan hingga bukti dan formulir.",
      "Rancang dua versi halaman dengan hipotesis, metrik dan pemeriksaan aksesibilitas.",
    ],
    [
      "Write a headline, benefit and one call to action.",
      "Sequence objections, proof and form fields.",
      "Design two variants with a hypothesis, outcome measure and accessibility checks.",
    ],
  ],
  "content-intelligence": [
    [
      "Ubah pertanyaan pelanggan menjadi topik konten.",
      "Prioritaskan topik berdasarkan niat pembeli dan bukti.",
      "Pisahkan pengaruh jangkauan dari niat beli dan susun uji topik pembanding.",
    ],
    [
      "Turn customer questions into topics.",
      "Rank topics by intent and evidence.",
      "Distinguish reach from buying intent and design a comparison test.",
    ],
  ],
  "creative-production": [
    [
      "Buat naskah singkat yang bisa direkam sendiri.",
      "Susun urutan pengambilan gambar, aset dan teks pendamping.",
      "Uji tiga pembuka dengan pesan utama tetap dan periksa hak penggunaan aset.",
    ],
    [
      "Draft a script you can record alone.",
      "Plan shots, assets and captions.",
      "Test three openings while holding the message constant and check asset rights.",
    ],
  ],
  "commercial-offer-creation": [
    [
      "Rangkum hasil, batas layanan dan harga paket.",
      "Bandingkan dua paket dengan kapasitas pengerjaan.",
      "Uji dampak permintaan tambahan pada margin dan usulkan batas revisi.",
    ],
    [
      "Describe the outcome, scope and price.",
      "Compare two packages against delivery capacity.",
      "Model scope creep and propose revision limits that preserve margin.",
    ],
  ],
  "lead-generation": [
    [
      "Tentukan profil calon pembeli dan satu kanal berizin.",
      "Susun contoh pesan relevan dan jadwal tindak lanjut.",
      "Bandingkan kualitas percakapan per kanal dan rumuskan kapan mengakhiri kontak.",
    ],
    [
      "Define an ideal buyer and one permission-based channel.",
      "Draft a relevant message and follow-up schedule.",
      "Compare conversation quality by channel and set contact stop rules.",
    ],
  ],
  "lead-qualification": [
    [
      "Catat kebutuhan, waktu dan proses keputusan calon klien.",
      "Susun pertanyaan untuk membedakan kecocokan dan kesiapan.",
      "Uji ulang peluang dengan bukti yang berlawanan dan hitung waktu pendiri yang berisiko.",
    ],
    [
      "Capture need, timing and decision process.",
      "Separate fit from readiness with discovery questions.",
      "Revisit contradictory evidence and estimate founder hours at risk.",
    ],
  ],
  "sales-negotiation-simulator": [
    [
      "Latih tanggapan untuk satu keberatan harga.",
      "Mainkan tiga putaran negosiasi dan beri umpan balik setelah setiap jawaban.",
      "Simulasikan perubahan syarat, hitung biaya konsesi dan jaga batas penawaran.",
    ],
    [
      "Rehearse one price objection.",
      "Role-play three rounds with feedback after each response.",
      "Change the terms midway, quantify concession cost and defend the walk-away point.",
    ],
  ],
  "proposal-quotation-generator": [
    [
      "Susun penawaran dengan cakupan, harga dan masa berlaku.",
      "Uraikan biaya, tahap pembayaran dan syarat penerimaan.",
      "Cari celah lingkup pekerjaan, periksa aritmetika dan simulasikan perubahan pesanan.",
    ],
    [
      "Draft scope, price and offer expiry.",
      "Itemize costs, payment stages and acceptance terms.",
      "Audit scope gaps, verify arithmetic and simulate a change order.",
    ],
  ],
  "supplier-comparison": [
    [
      "Catat harga, jumlah minimum dan waktu kirim.",
      "Hitung biaya sampai diterima dan bandingkan reliabilitas.",
      "Simulasikan keterlambatan dan perubahan kurs untuk menentukan pemasok cadangan.",
    ],
    [
      "Record price, minimum quantity and lead time.",
      "Compare landed cost and reliability.",
      "Model delays and currency changes to choose a backup supplier.",
    ],
  ],
  "order-inventory-intelligence": [
    [
      "Cocokkan pesanan terbuka dengan stok tersedia.",
      "Hitung kebutuhan pemesanan ulang dari penjualan dan waktu tunggu.",
      "Uji risiko kehabisan stok versus kas tertahan saat permintaan berubah.",
    ],
    [
      "Match open orders to available stock.",
      "Estimate replenishment from sales and lead time.",
      "Stress-test stockouts against tied-up cash under changing demand.",
    ],
  ],
  "customer-management": [
    [
      "Siapkan balasan yang mengakui keluhan dan langkah berikutnya.",
      "Susun antrean kasus dengan prioritas, batas waktu dan eskalasi.",
      "Temukan pola keluhan berulang dan uji perubahan layanan dengan ukuran pemulihan.",
    ],
    [
      "Acknowledge the complaint and propose a next step.",
      "Organize cases by priority, due date and escalation.",
      "Find repeat failure patterns and test a service change with a recovery metric.",
    ],
  ],
  "quality-assurance": [
    [
      "Buat daftar periksa sebelum penyerahan.",
      "Tentukan kriteria lolos, bukti dan penanggung jawab.",
      "Prioritaskan kegagalan berdasarkan dampak dan uji apakah kontrol mendeteksinya.",
    ],
    [
      "Make a pre-delivery checklist.",
      "Define pass criteria, evidence and owners.",
      "Prioritize failure impact and test whether checks catch each case.",
    ],
  ],
  "unit-economics-calculator": [
    [
      "Pisahkan harga dan biaya variabel satu pesanan.",
      "Hitung margin kontribusi dan titik impas dengan satuan yang konsisten.",
      "Uji sensitivitas laba terhadap diskon, retur dan waktu kerja pendiri.",
    ],
    [
      "Separate price and variable costs per order.",
      "Calculate contribution margin and break-even with consistent units.",
      "Test profit sensitivity to discounts, returns and founder hours.",
    ],
  ],
  "pricing-strategy": [
    [
      "Tetapkan harga acuan dari biaya dan manfaat.",
      "Bandingkan paket harga dan margin untuk tiap segmen.",
      "Uji perubahan volume yang masih menjaga kontribusi saat harga berubah.",
    ],
    [
      "Anchor price in cost and buyer value.",
      "Compare tiers and margins for each segment.",
      "Estimate the volume shift needed to preserve contribution after repricing.",
    ],
  ],
  "financial-performance-review": [
    [
      "Ringkas pemasukan dan pengeluaran satu periode.",
      "Cocokkan laba dengan arus kas dan tandai selisih.",
      "Pisahkan efek volume, harga dan biaya serta uji skenario kas tiga bulan.",
    ],
    [
      "Summarize one period of income and expenses.",
      "Reconcile profit and cash movement, flagging gaps.",
      "Separate price, volume and cost effects and test a three-month cash scenario.",
    ],
  ],
};

// Each family offers a safe, concrete administrative task and two increasingly demanding reviews.
const familyWork: Record<string, Brief> = {
  11: [
    [
      "Ringkas keputusan tim.",
      "Bandingkan dua pilihan dengan kapasitas tim.",
      "Uji keputusan jika anggaran turun dan tentukan waktu evaluasi.",
    ],
    [
      "Summarize a team decision.",
      "Compare two options against team capacity.",
      "Reassess with a budget cut and agree on a review trigger.",
    ],
  ],
  13: [
    [
      "Daftar sumber angka dan periodenya.",
      "Cocokkan angka antarperiode yang setara.",
      "Jelaskan selisih dan uji asumsi yang bisa membalik kesimpulan.",
    ],
    [
      "List figures, sources and periods.",
      "Reconcile comparable periods.",
      "Explain discrepancies and challenge the assumption most likely to change the conclusion.",
    ],
  ],
  15: [
    [
      "Rangkum satu kebutuhan pengguna.",
      "Tulis kriteria penerimaan dengan contoh masukan dan hasil.",
      "Telaah konflik kebutuhan antartim dan dokumentasikan batas lingkup.",
    ],
    [
      "Summarize a user need.",
      "Write acceptance criteria with example inputs and outputs.",
      "Review conflicting stakeholder needs and document scope boundaries.",
    ],
  ],
  17: [
    [
      "Daftar komentar pada satu versi desain.",
      "Petakan revisi, penanggung jawab dan persetujuan.",
      "Telusuri revisi yang saling bertentangan dan siapkan pertanyaan untuk peninjau.",
    ],
    [
      "List comments on one design version.",
      "Map revisions to owners and approvals.",
      "Trace conflicting revisions and prepare reviewer questions.",
    ],
  ],
  19: [
    [
      "Ringkas satu temuan publik untuk pembaca umum.",
      "Bandingkan klaim dan keterbatasan dua publikasi.",
      "Tandai kesimpulan di luar bukti dan usulkan redaksi yang lebih akurat tanpa prosedur.",
    ],
    [
      "Summarize a public finding in plain language.",
      "Compare claims and limitations of two publications.",
      "Flag overstatement and propose more accurate wording without procedures.",
    ],
  ],
  21: [
    [
      "Catat layanan umum dan jam akses.",
      "Susun direktori kontak resmi dengan tanggal verifikasi.",
      "Temukan hambatan akses dan siapkan pertanyaan untuk pengelola.",
    ],
    [
      "List public services and opening hours.",
      "Build a dated directory of official contacts.",
      "Identify accessibility gaps and prepare questions for service owners.",
    ],
  ],
  23: [
    [
      "Urutkan arsip anonim menurut tanggal.",
      "Buat indeks versi dan lampiran yang hilang.",
      "Petakan perbedaan antardokumen untuk ditinjau penasihat berwenang.",
    ],
    [
      "Date-sort redacted records.",
      "Index versions and missing attachments.",
      "Map inconsistencies for qualified counsel.",
    ],
  ],
  25: [
    [
      "Rumuskan satu tujuan belajar.",
      "Buat contoh, latihan terbimbing dan cek pemahaman.",
      "Rancang variasi yang aksesibel dan uji rubrik dengan jawaban ambigu.",
    ],
    [
      "Define one learning objective.",
      "Make an example, guided exercise and exit check.",
      "Create an accessible variant and test the rubric on ambiguous answers.",
    ],
  ],
  27: [
    [
      "Tentukan pesan, media dan audiens.",
      "Susun daftar aset, izin dan jadwal produksi.",
      "Uji rencana produksi ketika aset utama tidak mendapat izin.",
    ],
    [
      "Define the audience, medium and message.",
      "Schedule assets, permissions and production.",
      "Replan if a key asset is unavailable.",
    ],
  ],
  29: [
    [
      "Ringkas administrasi pergantian sif tanpa data pasien.",
      "Petakan konfirmasi dan jadwal nonklinis.",
      "Audit celah serah terima administrasi untuk ditinjau koordinator.",
    ],
    [
      "Summarize shift admin without patient data.",
      "Map confirmations and nonclinical schedules.",
      "Audit administrative handoffs for coordinator review.",
    ],
  ],
  31: [
    [
      "Daftar kebutuhan administrasi layanan.",
      "Susun jadwal anonim dan daftar konfirmasi.",
      "Uji benturan jadwal nonklinis dan siapkan eskalasi ke koordinator.",
    ],
    [
      "List administrative requests.",
      "Make an anonymous roster and confirmation list.",
      "Review nonclinical scheduling conflicts and prepare escalations.",
    ],
  ],
  33: [
    [
      "Pisahkan fakta yang disetujui untuk publik.",
      "Tulis pengumuman dengan saluran kontak resmi.",
      "Periksa ambiguitas dan tandai detail sensitif yang harus dikeluarkan.",
    ],
    [
      "Identify facts cleared for publication.",
      "Draft a notice with public contacts.",
      "Flag ambiguity and sensitive information to omit.",
    ],
  ],
  35: [
    [
      "Ringkas jam ramai dan jumlah pesanan.",
      "Susun pembagian layanan menurut jam kedatangan.",
      "Uji antrean saat satu anggota tim berhalangan dan atur ulang komunikasi.",
    ],
    [
      "Summarize peak times and orders.",
      "Allocate service roles by arrival window.",
      "Replan queue communication when a team member is absent.",
    ],
  ],
  37: [
    [
      "Buat daftar area dan jadwal layanan.",
      "Petakan waktu akses dan bukti penyelesaian.",
      "Tinjau area yang terlewat dan rancang pencatatan pengecualian.",
    ],
    [
      "List service areas and time slots.",
      "Map access windows and completion evidence.",
      "Audit missed areas and design an exception log.",
    ],
  ],
  39: [
    [
      "Rangkum janji temu hari ini.",
      "Susun pesan konfirmasi dan daftar tunggu.",
      "Atur ulang jadwal akibat pembatalan dengan preferensi pelanggan.",
    ],
    [
      "Summarize today’s appointments.",
      "Draft confirmations and a waitlist.",
      "Replan after cancellations while honoring preferences.",
    ],
  ],
  41: [
    [
      "Rangkum kebutuhan pembeli.",
      "Bandingkan dua pilihan dengan bukti manfaat.",
      "Simulasikan keberatan pembeli dan periksa klaim yang belum terbukti.",
    ],
    [
      "Summarize buyer needs.",
      "Compare alternatives using evidence.",
      "Rehearse objections and challenge unproven claims.",
    ],
  ],
  43: [
    [
      "Kelompokkan permintaan menurut tenggat.",
      "Susun antrean dengan lampiran, pemilik dan status.",
      "Analisis permintaan yang tertahan berulang dan desain kontrol administrasi.",
    ],
    [
      "Group requests by deadline.",
      "Track attachments, owners and status.",
      "Analyze recurring delays and propose an administrative check.",
    ],
  ],
  45: [
    [
      "Susun kalender kerja musiman.",
      "Cocokkan ketersediaan staf dan tanggal pemasok.",
      "Tinjau dampak jadwal yang bergeser pada komitmen pengiriman.",
    ],
    [
      "Draft a seasonal calendar.",
      "Match staffing to supplier dates.",
      "Assess how date changes affect delivery promises.",
    ],
  ],
  47: [
    [
      "Catat kemajuan per tahap.",
      "Bandingkan rencana dengan laporan dan persetujuan.",
      "Lacak persetujuan tertunda yang memengaruhi jadwal proyek.",
    ],
    [
      "Record progress by stage.",
      "Compare reported progress with approved plans.",
      "Trace approval delays through the project schedule.",
    ],
  ],
  49: [
    [
      "Daftar tiket layanan yang masih terbuka.",
      "Cocokkan jadwal layanan dengan pemilik tiket.",
      "Tinjau tiket berulang dan kelengkapan bukti penutupan.",
    ],
    [
      "List open service tickets.",
      "Match appointments with ticket owners.",
      "Audit recurring requests and missing closure evidence.",
    ],
  ],
  51: [
    [
      "Catat jumlah rencana dan hasil yang diterima.",
      "Pisahkan hasil diterima, perbaikan dan selisih.",
      "Tinjau potensi hitung ganda antarperiode dan minta bukti pembanding.",
    ],
    [
      "Record planned and accepted units.",
      "Separate accepted output, rework and gaps.",
      "Check for double counting across periods and request corroboration.",
    ],
  ],
  53: [
    [
      "Ringkas status pesanan dan waktu kirim.",
      "Hubungkan bukti penerimaan dan pengecualian.",
      "Uji pengaruh keterlambatan terhadap janji pelanggan dan siapkan pembaruan.",
    ],
    [
      "Summarize shipment status and promised dates.",
      "Match receipts and delivery exceptions.",
      "Check how delays affect commitments and draft updates.",
    ],
  ],
  55: [
    [
      "Pilih keterampilan yang relevan untuk peran sipil.",
      "Tulis contoh pengalaman publik dengan hasil terukur.",
      "Latih wawancara kerja sipil tanpa informasi operasional atau sensitif.",
    ],
    [
      "Pick a skill relevant to civilian work.",
      "Describe a public example with measurable results.",
      "Rehearse a civilian interview without sensitive or operational details.",
    ],
  ],
};
const roles: Record<string, Brief> = {
  "41-2011.00": [
    [
      "Catat saldo awal, transaksi dan saldo akhir kasir.",
      "Rekonsiliasi kas, kartu dan QRIS dengan struk.",
      "Telusuri selisih per metode bayar, transaksi batal dan batas pergantian sif.",
    ],
    [
      "List opening cash, transactions and closing cash.",
      "Reconcile cash, cards and digital payments against receipts.",
      "Trace differences by tender type, voids and shift boundaries.",
    ],
  ],
  "35-3023.01": [
    [
      "Petakan pesanan pada jam sibuk kedai.",
      "Bagi peran kasir, barista dan penyerahan.",
      "Uji alur antrean saat pesanan daring melonjak bersamaan dengan kunjungan.",
    ],
    [
      "Map peak café orders.",
      "Allocate counter, coffee and pickup roles.",
      "Stress-test a simultaneous surge of online and walk-in orders.",
    ],
  ],
  "43-5071.00": [
    [
      "Cocokkan satu SKU dengan catatan stok.",
      "Susun daftar selisih menurut lokasi dan waktu pencatatan.",
      "Periksa transaksi lintas periode, retur dan perpindahan yang tercatat dua kali.",
    ],
    [
      "Reconcile one SKU with stock records.",
      "List discrepancies by location and posting time.",
      "Check cutoffs, returns and duplicated transfers.",
    ],
  ],
  "13-1071.00": [
    [
      "Tentukan hasil kerja untuk satu posisi.",
      "Rancang pertanyaan terstruktur dan contoh bukti kerja.",
      "Audit konsistensi rubrik dan bias pertanyaan tanpa menilai individu.",
    ],
    [
      "Define one role’s expected outcome.",
      "Draft structured questions and work evidence.",
      "Audit rubric consistency and question bias without evaluating individuals.",
    ],
  ],
  "meeting-assistant": [
    [
      "Susun daftar tugas dari catatan rapat.",
      "Cocokkan setiap keputusan dengan penanggung jawab dan tenggat.",
      "Telusuri keputusan yang bertentangan, bukti di catatan dan tugas yang saling bergantung.",
    ],
    [
      "Turn meeting notes into an action list.",
      "Match decisions with owners and due dates.",
      "Trace conflicting decisions, supporting quotes and dependencies between actions.",
    ],
  ],
  "warehouse-reconciliation": [
    [
      "Temukan selisih per SKU.",
      "Cocokkan catatan keluar masuk dan hasil hitung fisik.",
      "Uji batas periode, konversi satuan dan potensi pencatatan ganda.",
    ],
    [
      "Find discrepancies by SKU.",
      "Reconcile movements against physical counts.",
      "Check cutoff dates, unit conversions and potential duplicate records.",
    ],
  ],
};
const fieldWork: Record<Agent["category"], Brief> = {
  HR: [
    [
      "Identifikasi satu tanggung jawab dan bukti kerja yang relevan.",
      "Susun panduan dengan kriteria konsisten dan peninjau manusia.",
      "Uji potensi bias dengan skenario anonim dan periksa batas wewenang.",
    ],
    [
      "Identify one responsibility and relevant work evidence.",
      "Build a guide with consistent criteria and a human reviewer.",
      "Check bias with anonymous scenarios and verify decision authority.",
    ],
  ],
  Operations: [
    [
      "Petakan satu alur kerja dari awal hingga serah terima.",
      "Susun daftar periksa dengan peran, waktu dan bukti penyelesaian.",
      "Simulasikan lonjakan beban dan uji titik antrean serta jalur eskalasi.",
    ],
    [
      "Map one workflow through handoff.",
      "Build a checklist with roles, times and completion evidence.",
      "Simulate a demand spike and test bottlenecks and escalation routes.",
    ],
  ],
  Product: [
    [
      "Tulis satu masalah dari sudut pandang pengguna.",
      "Tentukan cakupan, kriteria penerimaan dan contoh hasil.",
      "Bandingkan dua prioritas produk dan periksa dampak pada pengguna yang terlewat.",
    ],
    [
      "Write one problem from the user’s perspective.",
      "Specify scope, acceptance criteria and an example result.",
      "Compare two priorities and check effects on overlooked users.",
    ],
  ],
  Finance: [
    [
      "Perjelas satuan, periode dan sumber angka.",
      "Tunjukkan perhitungan dan cocokkan dengan catatan sumber.",
      "Uji perubahan asumsi dan cari batas saat hasilnya berbalik.",
    ],
    [
      "Clarify units, periods and data sources.",
      "Show calculations and reconcile with source records.",
      "Vary assumptions and identify the tipping point.",
    ],
  ],
  Marketing: [
    [
      "Susun satu pesan untuk satu kelompok pembeli.",
      "Hubungkan pesan, kanal, ajakan dan indikator hasil.",
      "Uji dua versi dengan satu variabel pembeda dan kriteria penghentian.",
    ],
    [
      "Draft one message for a specific buyer.",
      "Connect message, channel, action and success measure.",
      "Test two variants with one changed variable and a stopping rule.",
    ],
  ],
  Productivity: [
    [
      "Tentukan satu hasil yang perlu diselesaikan hari ini.",
      "Urutkan tugas menurut tenggat dan ketergantungan.",
      "Uji prioritas ketika waktu berkurang dan identifikasi pekerjaan yang perlu ditunda.",
    ],
    [
      "Define a single result for today.",
      "Sequence tasks by deadline and dependency.",
      "Reprioritize with less time and flag the work to postpone.",
    ],
  ],
  Research: [
    [
      "Ubah dugaan menjadi pertanyaan yang bisa diperiksa.",
      "Pasangkan setiap klaim dengan bukti, sumber dan kekurangannya.",
      "Uji penjelasan alternatif dan identifikasi bias yang dapat mengubah kesimpulan.",
    ],
    [
      "Turn an assumption into a testable question.",
      "Pair each claim with evidence, source and limitations.",
      "Test rival explanations and identify bias that could change the finding.",
    ],
  ],
  Sales: [
    [
      "Rangkum kebutuhan pembeli dengan kata-kata mereka.",
      "Susun percakapan dengan bukti, keberatan dan tindak lanjut.",
      "Simulasikan perubahan syarat dan identifikasi batas komitmen yang dapat dipenuhi.",
    ],
    [
      "Summarize the buyer’s need in their own words.",
      "Plan a conversation with evidence, objections and next steps.",
      "Simulate a change in terms and identify the limits of a credible commitment.",
    ],
  ],
  Writing: [
    [
      "Perjelas satu pesan utama bagi pembaca.",
      "Susun draf dan periksa alur, nada dan fakta.",
      "Bandingkan dua sudut pandang dan tandai kalimat yang berisiko disalahartikan.",
    ],
    [
      "Clarify one message for your reader.",
      "Draft and check structure, tone and facts.",
      "Compare two angles and flag wording that could be misread.",
    ],
  ],
  Development: [
    [
      "Definisikan perilaku fitur yang diharapkan.",
      "Siapkan contoh masukan, keluaran dan uji penerimaan.",
      "Tinjau kasus batas, kompatibilitas dan risiko regresi dengan data fiktif.",
    ],
    [
      "Define the intended feature behavior.",
      "Prepare sample inputs, outputs and acceptance checks.",
      "Review edge cases, compatibility and regression risk with synthetic data.",
    ],
  ],
  Design: [
    [
      "Pilih satu tujuan dan satu titik perhatian visual.",
      "Susun arahan visual beserta urutan dan batas medianya.",
      "Bandingkan dua pendekatan dengan kriteria keterbacaan, aksesibilitas dan kelayakan.",
    ],
    [
      "Choose a goal and one visual focal point.",
      "Plan a visual treatment with sequence and medium constraints.",
      "Compare two approaches for legibility, accessibility and feasibility.",
    ],
  ],
  Education: [
    [
      "Jelaskan satu konsep lewat contoh sederhana.",
      "Susun latihan bertahap dan periksa pemahaman peserta.",
      "Uji miskonsepsi dengan soal pembanding dan adaptasikan rubrik.",
    ],
    [
      "Teach a concept through a simple example.",
      "Build a guided exercise with a comprehension check.",
      "Probe misconceptions with a contrasting problem and adapt the rubric.",
    ],
  ],
  Support: [
    [
      "Rangkum masalah dan langkah yang sudah dicoba.",
      "Siapkan tanggapan sesuai kebijakan serta batas waktu pembaruan.",
      "Uji kasus pengecualian dan tentukan kapan perlu eskalasi.",
    ],
    [
      "Summarize the issue and previous attempts.",
      "Prepare a policy-based reply and an update window.",
      "Test an exception and determine when to escalate.",
    ],
  ],
  Strategy: [
    [
      "Tentukan satu keputusan dan batasannya.",
      "Bandingkan opsi menurut biaya, manfaat dan waktu.",
      "Uji asumsi terlemah dan tentukan pemicu untuk mengubah arah.",
    ],
    [
      "Define a decision and its constraints.",
      "Compare options on cost, benefit and timing.",
      "Challenge the weakest assumption and choose a trigger to change course.",
    ],
  ],
  Data: [
    [
      "Jelaskan arti satu baris dan satu ukuran utama.",
      "Periksa data kosong, duplikasi dan konsistensi satuan.",
      "Uji bias sampel dan dampak perubahan definisi pada kesimpulan.",
    ],
    [
      "Define the unit of observation and one key measure.",
      "Check missing data, duplicate records and unit consistency.",
      "Assess sample bias and sensitivity to changes in definitions.",
    ],
  ],
};

function defaultGoals(a: Agent, locale: Locale): Outcomes {
  const id = locale === "id",
    code = a.slug.slice(4);
  const assignment =
    solo[a.slug] ??
    roles[a.slug] ??
    (a.slug.startsWith("job-")
      ? (roles[code] ?? familyWork[code.slice(0, 2)])
      : undefined);
  return (assignment ?? fieldWork[a.category])[id ? 0 : 1];
}

export function outcomesFor(a: Agent, locale: Locale): Outcomes {
  const defaults = defaultGoals(a, locale);
  const edits = a.goals?.[locale];
  return [
    edits?.[0] || defaults[0],
    edits?.[1] || defaults[1],
    edits?.[2] || defaults[2],
  ];
}
