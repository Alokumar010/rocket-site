import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { journeyContent, journeyStages } from "@/data/mockData";

export default function CompanyJourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative isolate overflow-hidden bg-[#050505] px-6 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.09),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent" />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.34em] text-orange-400">
              {journeyContent.eyebrow}
            </p>
            <h2
              id="journey-title"
              className="display-heading max-w-2xl text-3xl leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              {journeyContent.title}
            </h2>
          </div>
          <div>
            <p className="body-copy max-w-lg text-sm">
              {journeyContent.description}
            </p>
            <p className="mt-4 text-[8px] uppercase leading-relaxed tracking-[0.16em] text-white/35">
              {journeyContent.note}
            </p>
          </div>
        </div>

        <div className="relative mt-12 grid gap-4 md:mt-16 md:grid-cols-4 md:gap-3">
          <div className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-orange-500/70 via-white/15 to-transparent md:block" />

          {journeyStages.map((stage, index) => (
            <article
              key={stage.number}
              className="group relative border border-white/10 bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.045] sm:p-7 md:mt-0 md:border-x-0 md:border-b-0 md:border-t md:bg-transparent md:px-5 md:pt-12"
            >
              <div className="mb-7 flex items-center justify-between md:absolute md:top-0 md:mb-0 md:-translate-y-1/2">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-orange-400/50 bg-[#090909] text-[10px] font-medium tracking-[0.12em] text-orange-300 transition-colors duration-300 group-hover:bg-orange-400 group-hover:text-black">
                  {stage.number}
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] text-white/30 md:hidden">
                  {stage.marker}
                </span>
              </div>

              <p className="hidden text-[8px] uppercase tracking-[0.22em] text-orange-300/75 md:block">
                {stage.marker}
              </p>
              <h3 className="display-heading mt-2 text-2xl text-white">
                {stage.title}
              </h3>
              <p className="body-copy mt-4 text-xs leading-relaxed">
                {stage.description}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[8px] uppercase tracking-[0.18em] text-white/30">
                  RAYARC / METHOD
                </span>
                {index === journeyStages.length - 1 ? (
                  <ArrowUpRight
                    size={15}
                    className="text-orange-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                ) : (
                  <ArrowDownRight
                    size={15}
                    className="text-white/35 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:text-orange-300"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
