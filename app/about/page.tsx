import Link from "next/link";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return resolvePageMetadata("/about", {
    title: "About NewSystem",
    description:
      "Learn how NewSystem designs conversational AI agents and workflow tools to help people use AI for everyday work.",
  });
}

export default async function About() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  const siteName = config.branding.siteName || "NewSystem";

  if (isId) {
    return (
      <article className="ns ns-wrap ns-page ns-about">
        <h1>Tentang {siteName}</h1>
        <p>
          Kami merancang perangkat AI praktis bagi siapa pun yang ingin
          menyelesaikan pekerjaan lebih terarah dengan cara meminta bantuan AI
          secara lebih jelas.
        </p>
        <h2>Dari tugas menjadi brief siap pakai</h2>
        <p>
          Setiap template di{" "}
          <Link prefetch={false} href="/ai-agents-toolkit">
            Pustaka Agen AI
          </Link>{" "}
          dimulai dari pekerjaan nyata, mulai dari menyiapkan panggilan
          penjualan hingga merangkum catatan wawancara. Jawab beberapa
          pertanyaan, tinjau jawaban Anda, lalu bawa agennya ke obrolan AI Anda
          untuk umpan balik dan revisi.
        </p>
        <h2>Pilih titik awal yang tepat</h2>
        <p>
          Untuk penulisan ulang cepat, coba{" "}
          <Link prefetch={false} href="/ai-agents-toolkit/tone-coach">
            Tone Coach
          </Link>
          . Untuk proyek perangkat lunak yang lebih besar,{" "}
          <Link prefetch={false} href="/workspace">
            System Builder
          </Link>{" "}
          kami membantu menyiapkan spesifikasi lengkap untuk platform coding AI
          eksternal.
        </p>
        <h2>Anda yang memegang kendali</h2>
        <p>
          Toolkit ini menyiapkan teks secara lokal di peramban Anda. Anda yang
          memutuskan apa yang dikirim ke aplikasi AI pilihan Anda. Selalu
          periksa fakta, izin, dan detail sensitif sebelum mengambil tindakan.
        </p>
      </article>
    );
  }

  return (
    <article className="ns ns-wrap ns-page ns-about">
      <h1>About {siteName}</h1>
      <p>
        We make practical tools for people who have work to finish and want a
        clearer way to ask AI for help.
      </p>
      <h2>From a task to a usable brief</h2>
      <p>
        Every template in the{" "}
        <Link prefetch={false} href="/ai-agents-toolkit">
          AI Agents Toolkit
        </Link>{" "}
        starts with a job, from preparing a sales call to reviewing interview
        notes. Answer a few questions, review your answers and take the agent
        into your AI chat for feedback and revisions.
      </p>
      <h2>Choose the right starting point</h2>
      <p>
        For a quick rewrite, try the{" "}
        <Link prefetch={false} href="/ai-agents-toolkit/tone-coach">
          Tone Coach
        </Link>
        . For a larger software project, our{" "}
        <Link prefetch={false} href="/workspace">
          System Builder
        </Link>{" "}
        helps prepare specifications for external coding tools.
      </p>
      <h2>You review the work</h2>
      <p>
        The toolkit prepares text locally in your browser. You decide what goes
        into your AI app. Check facts, permissions and sensitive details before
        acting on a response.
      </p>
    </article>
  );
}
