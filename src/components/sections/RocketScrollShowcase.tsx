"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rocketFeatures } from "@/data/mockData";
import RocketCanvas from "@/components/three/RocketCanvas";
import GhostButton from "@/components/ui/GhostButton";
import ActionModal from "@/components/ui/ActionModal";

type ModalContent = {
  title: string;
  description: string;
};

const modalCopy: Record<string, ModalContent> = {
  research: {
    title: "Research and technology",
    description:
      "This sample panel introduces RAYARC's research themes: propulsion engineering, instrumentation, engineering software, and experimental validation. Official project details can be added when approved.",
  },
  approach: {
    title: "An engineering-led approach",
    description:
      "A sample overview of a disciplined development cycle: define the engineering question, prepare the test approach, measure carefully, analyse results, and refine the next iteration.",
  },
};

export default function RocketScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const rocketStageRef = useRef<HTMLDivElement>(null);
  const [activeModal, setActiveModal] = useState<ModalContent | null>(null);

  const closeModal = useCallback(() => setActiveModal(null), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const rocketStage = rocketStageRef.current;
    if (!section || !rocketStage) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        {
          desktop: "(min-width: 1280px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (matchContext) => {
          const conditions = matchContext.conditions as
            | { desktop: boolean; reduceMotion: boolean }
            | undefined;

          if (!conditions) return;

          const callouts = gsap.utils.toArray<HTMLElement>(".rocket-feature");

          if (conditions.reduceMotion) {
            gsap.set(callouts, { clearProps: "all" });
            return;
          }

          callouts.forEach((callout) => {
            gsap.fromTo(
              callout,
              { autoAlpha: 0, y: 28 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: callout,
                  start: "top 80%",
                  toggleActions: "play none none reverse",
                  invalidateOnRefresh: true,
                },
              },
            );
          });

          if (conditions.desktop) {
            ScrollTrigger.create({
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              pin: rocketStage,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });
          }
        },
      );
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      id="rocket"
      ref={sectionRef}
      aria-label="RAYARC engineering and technology focus"
      className="relative isolate overflow-hidden bg-black"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_22%,rgba(20,43,75,0.24),transparent_58%)]" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-black via-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-black/45 to-transparent" />
      </div>

      <div className="pointer-events-none absolute left-4 top-7 z-10 max-w-[65%] text-left sm:left-6 sm:top-10 md:left-auto md:right-8 md:top-12 md:max-w-none md:text-right">
        <p className="text-[8px] font-semibold uppercase tracking-[0.34em] text-orange-400/80">
          Technology development / RAYARC
        </p>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 px-4 pb-12 pt-16 sm:px-6 md:grid-cols-2 md:gap-x-6 md:px-8 md:pt-20 xl:grid-cols-[minmax(0,1fr)_minmax(340px,0.78fr)_minmax(0,1fr)] xl:grid-rows-[repeat(4,minmax(75vh,auto))] xl:gap-x-10 xl:px-10 xl:pb-0 2xl:gap-x-14 2xl:pt-0">
        <div
          ref={rocketStageRef}
          className="relative z-0 order-1 col-start-1 row-start-1 mx-auto h-[48svh] min-h-[280px] max-h-[470px] w-full max-w-[520px] md:col-span-2 md:mx-auto md:h-[58svh] md:max-h-[620px] xl:col-span-1 xl:col-start-2 xl:row-span-4 xl:h-screen xl:min-h-0 xl:max-h-none xl:max-w-none"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,255,255,0.08),transparent_52%)]" />
          <RocketCanvas className="h-full max-h-[900px] w-full" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent md:hidden" />
        </div>

        {rocketFeatures.map((feature, index) => {
          const positionClasses = [
            "order-2 md:col-start-1 xl:row-start-1 xl:col-start-1",
            "order-3 md:col-start-2 xl:row-start-2 xl:col-start-3",
            "order-4 md:col-start-1 xl:row-start-3 xl:col-start-1",
            "order-5 md:col-start-2 xl:row-start-4 xl:col-start-3",
          ][index];

          return (
            <article
              key={feature.id}
              className={`rocket-feature relative z-20 ${positionClasses} flex min-h-[250px] max-w-[620px] flex-col justify-center border-t border-white/[0.08] py-10 first:border-t-0 sm:min-h-[280px] sm:py-12 md:min-h-[260px] md:max-w-none md:border-t md:px-4 md:py-10 xl:min-h-0 xl:max-w-[390px] xl:border-t-0 xl:px-0 xl:py-20 ${index % 2 === 0 ? "xl:ml-auto xl:items-end xl:pr-2 xl:text-right" : "xl:mr-auto xl:items-start xl:pl-2 xl:text-left"}`}
            >
              <p className="mb-4 text-[8px] uppercase tracking-[0.3em] text-orange-300/80 sm:text-[9px]">
                Engineering focus · 0{index + 1}
              </p>
              <h2 className="display-heading max-w-sm text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.08] text-white">
                {feature.title}
              </h2>
              <p className="body-copy mt-4 max-w-[440px] text-xs sm:mt-5 sm:text-sm">
                {feature.description}
              </p>
              {feature.action && (
                <div className="mt-7">
                  <GhostButton
                    onClick={() => setActiveModal(modalCopy[feature.action])}
                  >
                    {feature.actionLabel}
                  </GhostButton>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <ActionModal
        open={activeModal !== null}
        title={activeModal?.title ?? ""}
        description={activeModal?.description ?? ""}
        onClose={closeModal}
      />
    </section>
  );
}
