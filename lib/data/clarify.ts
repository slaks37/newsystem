import type { Agent } from "./agents";
// Match only short, bounded signals. User notes stay in the local editor.
type Cue = [RegExp, string, string];
const cues: Record<Agent["category"], Cue> = {
  HR: [
    /\b(rekrutmen|recruitment|hiring|payroll|lembur|overtime|onboarding|absensi)\b/i,
    "Aturan apa yang sudah disetujui untuk {x} dan apa yang perlu ditinjau HR?",
    "For {x}, what is confirmed by policy and what needs HR review?",
  ],
  Operations: [
    /\b\d+\s*(hari|minggu|jam|menit|hours?|minutes?|days?|weeks?)\b/i,
    "Apakah {x} sudah termasuk waktu cadangan?",
    "Does {x} include a time buffer?",
  ],
  Product: [
    /\b(prototipe|prototype|pilot|mockup)\b/i,
    "Apa yang perlu dibuktikan lewat {x} sebelum melanjutkan?",
    "What should the {x} demonstrate before you proceed?",
  ],
  Finance: [
    /\b(harian|bulanan|mingguan|tahunan|daily|weekly|monthly|yearly)\b/i,
    "Angka mana yang merupakan total {x} dan mana yang dihitung per transaksi?",
    "Which figures are {x} totals and which are per transaction?",
  ],
  Marketing: [
    /\b(Instagram|TikTok|LinkedIn|WhatsApp|YouTube|Facebook)\b/i,
    "Respons seperti apa yang pernah Anda dapat di {x}?",
    "What response have you had on {x} so far?",
  ],
  Productivity: [
    /\b(pending|on hold|waiting|blocked|tertunda|menunggu|ditunda)\b/i,
    "Siapa yang bisa memastikan langkah berikutnya untuk hal yang masih “{x}”?",
    "Who can confirm the next step for the item marked “{x}”?",
  ],
  Research: [
    /\b(survey|survei|wawancara|interviews?)\b/i,
    "Siapa yang belum terwakili dalam {x} tersebut?",
    "Which voices might the {x} leave out?",
  ],
  Sales: [
    /\b(mahal|keberatan|too expensive|too much|too long)\b/i,
    "Tentang “{x}”, apa persisnya yang disampaikan calon pembeli?",
    "Regarding “{x}”, what exactly did the buyer say?",
  ],
  Writing: [
    /\b(customers?|clients?|members?|pelanggan|klien|pembaca|subscribers?)\b/i,
    "Apa yang diharapkan dari {x} setelah membaca pesan ini?",
    "What should your {x} do after reading this?",
  ],
  Development: [
    /\b(mobile|desktop|iOS|Android|Safari|Chrome|offline)\b/i,
    "Fungsi apa yang harus tetap berjalan saat menggunakan {x}?",
    "What must still work in the {x} case?",
  ],
  Design: [
    /\b(ponsel|studio|smartphone|phone|natural light|cahaya alami)\b/i,
    "Apa batasan utama saat menggunakan {x}?",
    "What constraints come with using {x}?",
  ],
  Education: [
    /\b\d+\s*(minutes?|hours?|menit|jam)\b/i,
    "Setelah {x}, apa yang harus bisa dilakukan peserta secara mandiri?",
    "After {x}, what should learners be able to do independently?",
  ],
  Support: [
    /\b(refund|retur|pengembalian|penggantian|return|replacement)\b/i,
    "Dalam kasus {x}, apa yang diizinkan tanpa persetujuan tambahan?",
    "What does policy allow for {x} without additional approval?",
  ],
  Strategy: [
    /\b(langganan|pilot|uji coba|subscription|workshop|membership)\b/i,
    "Bukti apa yang akan membuat Anda meninjau kembali ide {x} ini?",
    "What evidence would make you reconsider the {x} idea?",
  ],
  Data: [
    /\b(Excel|Sheets|CSV|Tableau|Power BI)\b/i,
    "Apa yang diwakili satu baris data di {x}?",
    "What does one row in {x} represent?",
  ],
};
export function followUp(a: Agent, brief: string, focus: 0 | 1, id: boolean) {
  if (focus === 0 && a.slug === "meeting-assistant") {
    const line = brief.match(
      /\b[A-Z][a-z]{1,24} (?:akan|will) [\p{L}\p{N} ,'-]{3,64}(?=[.!?\n]|$)/u,
    )?.[0];
    if (line)
      return id
        ? "“" + line + "” sudah disepakati atau masih usulan?"
        : "Is “" + line + "” confirmed or still a proposal?";
  }
  if (focus === 0) {
    const cue = cues[a.category];
    const match = brief.match(cue[0]);
    if (match) return cue[id ? 1 : 2].replace("{x}", match[0]);
  }
  return a.paths[focus].question;
}
