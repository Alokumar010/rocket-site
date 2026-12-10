import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { companyProfile, heroContent } from "@/data/mockData";

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-black px-4 pb-24 pt-28 text-center sm:px-6 sm:pt-32"
    >
      <Image
        src="/images/space-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none z-0 object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.12)_42%,#000_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_45%,transparent_0%,rgba(0,0,0,0.16)_58%,#000_100%)]" />

      <div className="relative z-20 mx-auto mt-6 w-full max-w-5xl sm:mt-8">
        <p className="mb-6 text-[9px] font-semibold uppercase tracking-[0.42em] text-orange-400 sm:text-[10px]">
          {heroContent.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="display-heading mx-auto max-w-5xl text-[clamp(2.25rem,8vw,5.125rem)] leading-[0.98] text-white"
        >
          {heroContent.title}
        </h1>
        <p className="mx-auto mt-7 max-w-[680px] text-xs leading-6 text-slate-200/85 sm:text-sm sm:leading-7">
          {heroContent.description}
        </p>
        <p className="mt-5 text-[8px] uppercase tracking-[0.12em] text-white/55 sm:text-[9px] sm:tracking-[0.22em]">
          {heroContent.specification}
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="#rocket"
            className="hero-primary-link group inline-flex min-h-12 w-full items-center justify-center gap-3 border border-white bg-white px-5 py-3 sm:w-auto sm:px-6 text-[9px] font-semibold uppercase tracking-[0.2em] text-orange-500 hover:border-orange-400 hover:text-white"
          >
            Explore technology <ArrowUpRight size={14} />
          </Link>
          <Link
            href="#research"
            className="inline-flex min-h-12 w-full items-center justify-center border border-white/45 px-5 py-3 sm:w-auto sm:px-6 text-[9px] uppercase tracking-[0.2em] text-white transition-colors hover:border-orange-400 hover:bg-white/10"
          >
            Our research
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-b from-transparent via-black/65 to-black" />
      <a
        href="#rocket"
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-[8px] uppercase tracking-[0.3em] text-white/45 transition-colors hover:text-orange-300"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </a>
      <span className="sr-only">{companyProfile.name} — {companyProfile.descriptor}</span>
    </section>
  );
}
