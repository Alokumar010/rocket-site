import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import {
  companyProfile,
  footerContent,
  navigation,
} from "@/data/mockData";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black px-4 pb-7 pt-12 sm:px-6 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/40 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 text-[8px] uppercase tracking-[0.28em] text-orange-300/75">
              {footerContent.eyebrow}
            </p>
            <Link
              href="#hero"
              aria-label={`${companyProfile.name} — back to home`}
              className="footer-brand display-heading inline-flex items-center gap-3 text-2xl tracking-[-0.07em] text-white sm:text-3xl"
            >
              {companyProfile.name}
              <ArrowUpRight
                size={17}
                className="text-orange-300 transition-transform duration-300"
              />
            </Link>
            <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-white/35">
              {footerContent.descriptor}
            </p>
          </div>

          <Link
            href="#hero"
            className="back-to-top group inline-flex min-h-10 items-center gap-3 self-start border border-white/15 px-4 text-[8px] uppercase tracking-[0.2em] text-white/65 transition-colors hover:border-orange-300/60 hover:text-white md:self-end"
          >
            {footerContent.backToTop}
            <ArrowUp
              size={13}
              className="text-orange-300 transition-transform duration-300 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        <div className="flex flex-col gap-6 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-4 sm:gap-x-6"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="footer-link text-[8px] uppercase tracking-[0.16em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="text-[8px] uppercase tracking-[0.12em] text-white/30">
            {footerContent.copyrightPrefix} {new Date().getFullYear()}{" "}
            {companyProfile.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
