import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { investorReports, siteAssets } from "@/data/mockData";

export default function InvestorBanner() {
  return (
    <section
      id="research"
      aria-labelledby="investor-title"
      className="relative isolate overflow-hidden border-y border-white/[0.06] bg-black px-6 py-24 sm:py-32"
    >
      <div className="investor-earth-accent pointer-events-none absolute -top-28 right-[-12%] -z-20 h-[360px] w-[620px] opacity-35 sm:opacity-45">
        <Image
          src={siteAssets.earthHorizon}
          alt=""
          fill
          sizes="620px"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/45 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_0.8fr] md:items-center">
        <div className="scroll-reveal">
          <p className="mb-5 text-[9px] uppercase tracking-[0.34em] text-white/45">
            Transparency · Performance · Progress
          </p>
          <h2
            id="investor-title"
            className="display-heading max-w-xl text-3xl leading-tight text-white sm:text-4xl"
          >
            Investor relations
          </h2>
          <p className="body-copy mt-5 max-w-lg text-sm">
            Explore company updates, financial reporting and presentations.
          </p>
        </div>

        <ul className="scroll-reveal scroll-reveal-delay space-y-0 border-y border-white/15">
          {investorReports.map((report) => (
            <li key={report.title} className="border-b border-white/10 last:border-0">
              {report.href ? (
                <Link
                  href={report.href}
                  className="group flex items-center justify-between gap-5 py-5 text-sm text-white/85 transition-colors hover:text-white"
                >
                  <span>{report.title}</span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-white/45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </Link>
              ) : (
                <span
                  aria-label={`${report.title}, document link not yet available`}
                  className="flex items-center justify-between gap-5 py-5 text-sm text-white/55"
                >
                  <span>{report.title}</span>
                  <span className="text-[8px] uppercase tracking-[0.18em] text-white/30">
                    Coming soon
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
