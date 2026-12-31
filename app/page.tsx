import { Explore } from "@/components/toolkit/Directory";
import { cardFor } from "@/lib/data/catalog";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Plus,
  Check,
} from "lucide-react";
import { readFeatured, readEntry, jobCount, soloCount } from "@/lib/cms/store";
import { getWebsiteConfig, getLocalizedPageCopy } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata, toolkit } from "@/lib/data/toolkit-seo";
import { localizeAgent } from "@/lib/data/agents-id";
import { Stage } from "@/components/toolkit/Stage";
import { Library } from "@/components/toolkit/Library";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  return resolvePageMetadata("/", {
    title: copy.homeTitle,
    description: copy.homeDescription,
    locale,
  });
}

export default async function Home() {
  const [featured, meeting, config, jobs, skills] = await Promise.all([
    readFeatured(),
    readEntry("meeting-assistant", "agent"),
    getWebsiteConfig(),
    jobCount(),
    soloCount(),
  ]);
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  const isId = locale === "id";

  const faqItems = [0, 1, 2, 3].map((i) => ({
    q: copy[("question" + i) as keyof typeof copy],
    a: copy[("answer" + i) as keyof typeof copy],
  }));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: config.branding.siteName || "NewSystem",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    inLanguage: ["id", "en"],
    description: copy.homeDescription,
  };

  return (
    <div className="ns">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appJsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <section className="ns-hero">
        <div className="ns-wrap">
          <div className="ns-copy">
            <h1>
              {copy.headline}
              <br />
              <em>{copy.accent}</em>
            </h1>
            <p>{copy.intro}</p>
            <div className="ns-buttons">
              <Link prefetch={false} className="ns-btn" href={toolkit}>
                {copy.explore} <ArrowRight size={19} />
              </Link>
              <a className="ns-btn ns-secondary" href="#how-it-works">
                <CirclePlay size={20} />
                {copy.how}
              </a>
            </div>
            <div className="ns-perks">
              <span>
                <Check />
                {copy.perk1}
              </span>
              <span>
                <Check />
                {copy.perk2}
              </span>
            </div>
          </div>
          <Stage visual={config.heroVisual} />
        </div>
      </section>
      <section className="ns-wrap ns-featured" id="featured">
        <div className="ns-row">
          <h2>{copy.featuredTitle}</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            {copy.all} <ArrowRight size={17} />
          </Link>
        </div>
        <Library
          items={featured.map((a) => cardFor(a, locale))}
          locale={locale}
        />
      </section>
      <div className="ns-wrap">
        <Explore locale={locale} jobs={jobs} skills={skills} />
      </div>
      <section className="ns-how" id="how-it-works">
        <div className="ns-wrap">
          <div>
            <h2>{copy.how}</h2>
            <ol>
              <li>
                <h3>{copy.step00}</h3>
                <p>{copy.step01}</p>
              </li>
              <li>
                <h3>{copy.step10}</h3>
                <p>{copy.step11}</p>
              </li>
              <li>
                <h3>{copy.step20}</h3>
                <p>{copy.step21}</p>
              </li>
            </ol>
          </div>
          {meeting &&
            (() => {
              const localMeeting = localizeAgent(meeting, locale);
              return (
                <article>
                  <span className="ns-role">
                    {localMeeting.name} · {isId ? "Contoh" : "Example"}
                  </span>
                  <h3>{isId ? "Catatan Anda" : "Your notes"}</h3>
                  <p>{localMeeting.example}</p>
                  <h3>{localMeeting.name}</h3>
                  <p>{copy.demoQ}</p>
                  <h3>{isId ? "Anda" : "You"}</h3>
                  <p>{copy.demoA}</p>
                  <h3>{localMeeting.name}</h3>
                  <p>{copy.demoFollow}</p>
                  <Link
                    prefetch={false}
                    className="ns-link"
                    href={toolkit + "/meeting-assistant"}
                  >
                    {copy.tryAgent} <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })()}
        </div>
      </section>
      <section className="ns-wrap ns-faq">
        <div>
          <h2>{copy.faqTitle}</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            {copy.find} <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          {[0, 1, 2, 3]
            .map((i) => [
              copy[("question" + i) as keyof typeof copy],
              copy[("answer" + i) as keyof typeof copy],
            ])
            .map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
        </div>
      </section>
    </div>
  );
}
