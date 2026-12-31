"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bookmark,
  Globe,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_WEBSITE_CONFIG,
  type WebsiteConfig,
} from "@/lib/cms/site-config-schema";
import { pickText, type Locale } from "@/lib/i18n/locale";
import { trackAppEvent } from "@/lib/analytics/client-track";

interface SiteShellProps {
  children: React.ReactNode;
  config?: WebsiteConfig;
  locale?: Locale;
  detectedCountry?: string | null;
}

function BrandLogo({
  branding,
}: {
  branding: WebsiteConfig["branding"];
}) {
  const logoSrc = branding.logoUrl || "/brand/logo-mark.svg";
  const width = branding.logoWidth || 45;
  const height = branding.logoHeight || 45;

  return (
    <Link prefetch={false} className="ns-logo" href="/">
      {logoSrc && (
        <Image
          src={logoSrc}
          width={width}
          height={height}
          alt={branding.showBrandText ? "" : branding.logoAlt || branding.siteName}
          unoptimized
          style={{
            width: `${width}px`,
            height: `${height}px`,
            objectFit: "contain",
          }}
        />
      )}
      {branding.showBrandText && <span>{branding.siteName}</span>}
    </Link>
  );
}

export function SiteShell({
  children,
  config = DEFAULT_WEBSITE_CONFIG,
  locale = "en",
  detectedCountry = null,
}: SiteShellProps) {
  const path = usePathname() || "/";
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  const lastTrackedPath = useRef<string>("");
  const [switchingLocale, setSwitchingLocale] = useState(false);

  const isInternalRoute = /^\/(workspace|admin|login|register)(\/|$)/.test(path);

  useEffect(() => {
    if (isInternalRoute) return;
    if (lastTrackedPath.current === path) return;
    lastTrackedPath.current = path;
    trackAppEvent({ eventType: "page_view", path, locale });
  }, [path, locale, isInternalRoute]);

  if (isInternalRoute) {
    return <>{children}</>;
  }

  const visibleNavItems = config.navigation.items.filter((item) => item.visible);
  const enabledLocales = config.language.enabledLocales || ["id", "en"];
  const showSwitcher =
    config.language.showLanguageSwitcher && enabledLocales.length > 1;

  const handleLocaleSwitch = async (nextLocale: Locale) => {
    if (nextLocale === locale || switchingLocale) return;
    setSwitchingLocale(true);
    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: nextLocale }),
      });
      router.refresh();
    } finally {
      setSwitchingLocale(false);
    }
  };

  const renderNavLinks = (closeOnClick = false) =>
    visibleNavItems.map((item) => {
      const label = pickText(item.label, locale);
      const isCurrent = path === item.href || (item.href!=="/" && path.startsWith(item.href+"/"));
      if (item.external) {
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeOnClick ? () => { if (menu.current) menu.current.open = false; } : undefined}
          >
            {label}
          </a>
        );
      }
      return (
        <Link
          prefetch={false}
          key={item.id}
          href={item.href}
          aria-current={isCurrent ? "page" : undefined}
          onClick={closeOnClick ? () => { if (menu.current) menu.current.open = false; } : undefined}
        >
          {label}
        </Link>
      );
    });

  const savedLabel = pickText(config.navigation.savedLabel, locale, "Saved");
  const ctaLabel = pickText(config.navigation.ctaLabel, locale, "Get started");
  const mobileExtraLabel = pickText(
    config.navigation.mobileExtraLink.label,
    locale,
    "Custom agent",
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        {locale === "id" ? "Lompat ke konten" : "Skip to content"}
      </a>
      <header className="ns-head">
        <div className="ns-wrap">
          <BrandLogo branding={config.branding} />
          <nav aria-label={locale === "id" ? "Navigasi utama" : "Main navigation"}>
            {renderNavLinks()}
          </nav>
          <div className="ns-actions">
            {showSwitcher && (
              <div
                className="ns-lang-switch"
                role="group"
                aria-label={locale === "id" ? "Pilih bahasa" : "Choose language"}
                title={
                  detectedCountry
                    ? locale === "id"
                      ? `Deteksi wilayah IP: ${detectedCountry}`
                      : `Detected IP region: ${detectedCountry}`
                    : undefined
                }
              >
                <Globe size={14} aria-hidden="true" />
                {enabledLocales.map((code) => (
                  <button
                    key={code}
                    type="button"
                    disabled={switchingLocale}
                    aria-pressed={locale === code}
                    className={locale === code ? "is-active" : undefined}
                    onClick={() => handleLocaleSwitch(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
            {config.navigation.showSavedLink && (
              <Link
                prefetch={false}
                className="ns-saved"
                href="/saved"
                aria-label={savedLabel}
              >
                <Bookmark size={18} />
                <span>{savedLabel}</span>
              </Link>
            )}
            {config.navigation.ctaVisible && (
              <Link
                prefetch={false}
                className="ns-btn ns-small"
                href={config.navigation.ctaHref || "/ai-agents-toolkit"}
              >
                {ctaLabel} <ArrowUpRight size={17} />
              </Link>
            )}
            <details
              ref={menu}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (menu.current) {
                    menu.current.open = false;
                    menu.current.querySelector("summary")?.focus();
                  }
                }
              }}
            >
              <summary aria-label={locale === "id" ? "Menu navigasi" : "Navigation menu"}>
                <Menu />
                <X />
              </summary>
              <nav
                aria-label={locale === "id" ? "Navigasi seluler" : "Mobile navigation"}
              >
                {renderNavLinks(true)}
                {config.navigation.mobileExtraLink.visible && (
                  <Link
                    prefetch={false}
                    href={config.navigation.mobileExtraLink.href}
                    onClick={() => {
                      if (menu.current) menu.current.open = false;
                    }}
                  >
                    {mobileExtraLabel}
                  </Link>
                )}
                {showSwitcher && (
                  <div className="ns-mobile-lang">
                    {enabledLocales.map((code) => (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={locale === code}
                        className={locale === code ? "is-active" : undefined}
                        onClick={() => {
                          if (menu.current) menu.current.open = false;
                          void handleLocaleSwitch(code);
                        }}
                      >
                        {code === "id" ? "Bahasa Indonesia" : "English"}
                      </button>
                    ))}
                  </div>
                )}
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="ns-foot">
        <div className="ns-wrap">
          <div>
            <BrandLogo branding={config.branding} />
            <p>{pickText(config.footer.tagline, locale)}</p>
            {config.footer.showContactInfo && (
              <div className="ns-foot-contact">
                {config.footer.contactEmail && (
                  <a href={`mailto:${config.footer.contactEmail}`}>
                    <Mail size={14} /> {config.footer.contactEmail}
                  </a>
                )}
                {config.footer.contactPhone && (
                  <a href={`tel:${config.footer.contactPhone.replace(/\s+/g, "")}`}>
                    <Phone size={14} /> {config.footer.contactPhone}
                  </a>
                )}
              </div>
            )}
          </div>
          {config.footer.columns.map((col) => (
            <div key={col.id}>
              <strong>{pickText(col.title, locale)}</strong>
              {col.links.map((lnk) =>
                lnk.external ? (
                  <a
                    key={lnk.id}
                    href={lnk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pickText(lnk.label, locale)}
                  </a>
                ) : (
                  <Link prefetch={false} key={lnk.id} href={lnk.href}>
                    {pickText(lnk.label, locale)}
                  </Link>
                ),
              )}
            </div>
          ))}
          <section>
            <span>{pickText(config.footer.copyright, locale)}</span>
            {config.footer.legalLinks.map((lnk) => (
              <Link prefetch={false} key={lnk.id} href={lnk.href}>
                {pickText(lnk.label, locale)}
              </Link>
            ))}
          </section>
        </div>
      </footer>
    </>
  );
}
