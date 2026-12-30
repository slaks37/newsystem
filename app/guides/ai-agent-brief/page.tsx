import Link from "next/link";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/guides/ai-agent-brief",
  "Cara Membuat Instruksi AI Agent untuk Merangkum Rapat",
  "Contoh catatan dan instruksi AI untuk memisahkan keputusan, usulan, pemilik tugas dan tenggat rapat. Pelajari cara memeriksa hasilnya sebelum dibagikan.",
);
export default function Guide() {
  return (
    <article lang="id" className="ns ns-wrap ns-page ns-about ns-guide">
      <Link prefetch={false} className="ns-link" href="/blog">
        ← Blog NewSystem
      </Link>
      <h1>Cara menyusun instruksi AI agent untuk merangkum rapat</h1>
      <p>
        Jika Anda hanya meminta ringkasan, kalimat “mungkin kita coba hari
        Jumat” bisa terbaca sebagai janji. Untuk menghindarinya, minta AI
        memisahkan keputusan dari usulan dan mencantumkan bukti untuk setiap
        tugas.
      </p>
      <h2>1. Siapkan catatan singkat</h2>
      <p>
        Ganti nama orang dan pelanggan dengan peran atau inisial. Pertahankan
        tanggal, kata yang menunjukkan keraguan, serta syarat yang menentukan
        kapan pekerjaan bisa dimulai.
      </p>
      <p className="ns-reading">
        Contoh catatan rapat 4 Mei. R akan mengirim desain pada 6 Mei. Kita
        mungkin bisa mencetak hari Jumat, asal biaya disetujui. Tim sepakat
        menggunakan kertas daur ulang.
      </p>
      <h2>2. Tentukan format hasil</h2>
      <p>
        Tempel catatan tadi setelah instruksi berikut di aplikasi AI Anda. Untuk
        rapat rutin, Anda juga bisa menyesuaikan template{" "}
        <Link prefetch={false} href="/ai-agents-toolkit/meeting-assistant">
          Meeting Assistant
        </Link>
        .
      </p>
      <p className="ns-reading">
        Bertindaklah sebagai notulis. Pisahkan keputusan, tugas yang disepakati,
        dan usulan. Untuk setiap tugas, tulis penanggung jawab, tenggat,
        ketergantungan, dan kutipan pendukung. Jika suatu informasi tidak
        tercatat, tulis “belum ditentukan”. Akhiri dengan pertanyaan yang perlu
        dijawab tim. Gunakan bahasa Indonesia.
      </p>
      <h2>3. Periksa tiga hal sebelum mengirim</h2>
      <p>
        Dalam contoh ini, keputusan tim adalah menggunakan kertas daur ulang. R
        bertanggung jawab mengirim desain pada 6 Mei. Jadwal cetak masih berupa
        usulan karena biaya perlu disetujui.
      </p>
      <p>
        Cocokkan setiap nama, tanggal, dan keputusan dengan catatan asli. Jika
        AI menambahkan nama pemberi persetujuan biaya, hapus nama itu dan
        tanyakan kepada tim siapa yang bertanggung jawab.
      </p>
      <Link prefetch={false} className="ns-link" href="/ai-agents-toolkit">
        Lihat semua template AI agent →
      </Link>
    </article>
  );
}
