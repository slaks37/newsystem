"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Bookmark, Menu, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

const links = [
  ["Agent Library", "/ai-agents-toolkit"],
  ["By profession", "/jobs"],
  ["OPC skills", "/opc"],
  ["Search", "/search"],
  ["Blog", "/blog"],
];
function Logo() {
  return (
    <Link prefetch={false} className="ns-logo" href="/">
      <Image
        src="/brand/logo-mark.svg"
        width="45"
        height="45"
        alt=""
        unoptimized
      />
      NewSystem
    </Link>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const menu = useRef<HTMLDetailsElement>(null);
  if (/^\/(workspace|admin|login|register)(\/|$)/.test(path))
    return <>{children}</>;
  const nav = links.map(([title, url]) => (
    <Link
      prefetch={false}
      key={url}
      href={url}
      aria-current={path === url ? "page" : undefined}
    >
      {title}
    </Link>
  ));
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="ns-head">
        <div className="ns-wrap">
          <Logo />
          <nav aria-label="Main navigation">{nav}</nav>
          <div className="ns-actions">
            <Link
              prefetch={false}
              className="ns-saved"
              href="/saved"
              aria-label="Saved agents"
            >
              <Bookmark size={18} />
              <span>Saved</span>
            </Link>
            <Link
              prefetch={false}
              className="ns-btn ns-small"
              href="/ai-agents-toolkit"
            >
              Get started <ArrowUpRight size={17} />
            </Link>
            <details
              ref={menu}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  menu.current!.open = false;
                  menu.current?.querySelector("summary")?.focus();
                }
              }}
            >
              <summary aria-label="Navigation menu">
                <Menu />
                <X />
              </summary>
              <nav
                aria-label="Mobile navigation"
                onClick={() => (menu.current!.open = false)}
              >
                {nav}
                <Link prefetch={false} href="/jobs/custom">
                  Custom agent
                </Link>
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
            <Logo />
            <p>Practical AI tools for everyday work.</p>
          </div>
          <div>
            <strong>Toolkit</strong>
            {nav}
          </div>
          <div>
            <strong>Resources</strong>
            <Link prefetch={false} href="/search">
              Search the catalog
            </Link>
            <Link prefetch={false} href="/platforms">
              AI platforms
            </Link>
            <Link prefetch={false} href="/guides/google-ai-studio">
              AI Studio guide
            </Link>
            <Link prefetch={false} href="/modules">
              Business modules
            </Link>
          </div>
          <div>
            <strong>NewSystem</strong>
            <Link prefetch={false} href="/about">
              About
            </Link>
            <Link prefetch={false} href="/contact">
              Contact
            </Link>
            <Link prefetch={false} href="/jobs/custom">
              Custom agent
            </Link>
            <Link prefetch={false} href="/saved">
              Saved agents
            </Link>
          </div>
          <section>
            <span>© NewSystem</span>
            <Link prefetch={false} href="/privacy">
              Privacy
            </Link>
            <Link prefetch={false} href="/terms">
              Terms
            </Link>
          </section>
        </div>
      </footer>
    </>
  );
}
