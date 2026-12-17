import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ArrowUpRight, Mail, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      <div className="border-b border-slate-800/80 bg-navy-900 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 text-xs text-slate-400 md:flex-row md:items-center">
          <div className="flex items-start gap-2 md:items-center">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan md:mt-0" />
            <span>
              <strong className="text-slate-200">Platform Transparency:</strong> NewSystem generates
              structured specifications, blueprints, and AI-ready build prompts. External AI coding
              platforms perform the actual application development.
            </span>
          </div>
          <Link
            href="/guides/google-ai-studio"
            className="flex shrink-0 items-center gap-1 text-brand-cyan underline hover:text-white"
          >
            <span>Google AI Studio Guide</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 lg:gap-12">
          <div className="col-span-2">
            <Link href="/" className="mb-4 inline-block">
              <div className="relative h-9 w-44">
                <Image
                  src="/brand/logo-horizontal-dark.svg"
                  alt="NewSystem"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="mb-4 max-w-sm text-sm leading-relaxed text-slate-400">
              <strong className="text-white">
                Describe Your Business. Generate Your System. Build It With AI.
              </strong>
              <br />
              Turn your business workflows, requirements, and documents into complete blueprints and
              prompts any AI coding platform can build.
            </p>

            <div className="mt-6 space-y-2 border-t border-slate-800 pt-5 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">Direct Contact:</p>
              <a
                href="mailto:stefen@newsystem.space"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                <span>stefen@newsystem.space</span>
              </a>
              <a
                href="https://wa.me/6282296756759?text=Halo%20Stefen%2C%20saya%20tertarik%20dengan%20NewSystem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>Stefen: 0822-9675-6759 (WhatsApp)</span>
              </a>
              <a
                href="tel:+6282296756759"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                <span>+62 822-9675-6759</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/workspace" className="hover:text-white">Customer Workspace</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/#industries" className="hover:text-white">Supported Industries</Link></li>
              <li><Link href="/#possibilities" className="hover:text-white">System Possibilities</Link></li>
              <li><Link href="/platforms" className="hover:text-white">AI Compatibility</Link></li>
              <li><Link href="/guides/google-ai-studio" className="hover:text-white">Google AI Studio Guide</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
              AI Platforms
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/guides/google-ai-studio" className="hover:text-white">Google AI Studio</Link></li>
              <li><Link href="/platforms#google-antigravity" className="hover:text-white">Google Antigravity</Link></li>
              <li><Link href="/platforms#chatgpt-codex" className="hover:text-white">ChatGPT / Codex</Link></li>
              <li><Link href="/platforms#claude-code" className="hover:text-white">Claude / Claude Code</Link></li>
              <li><Link href="/platforms#cursor" className="hover:text-white">Cursor</Link></li>
              <li><Link href="/platforms#other-agents" className="hover:text-white">Other AI Agents</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="font-semibold text-brand-cyan hover:text-white">Blog & Insights</Link></li>
              <li><Link href="/modules" className="hover:text-white">Reference Modules</Link></li>
              <li><Link href="/solutions" className="hover:text-white">Manufacturing Examples</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact & Consultation</Link></li>
              <li><Link href="/about" className="hover:text-white">About NewSystem</Link></li>
              <li><Link href="/admin" className="hover:text-white">Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 NewSystem. Your Business. Your System. Built with AI.</p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
