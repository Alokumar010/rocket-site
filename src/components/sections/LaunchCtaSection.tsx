"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteAssets } from "@/data/mockData";
import GhostButton from "@/components/ui/GhostButton";
import ActionModal from "@/components/ui/ActionModal";

export default function LaunchCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const closeContact = useCallback(() => setContactOpen(false), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const horizon = horizonRef.current;
    const revealContent = section?.querySelector<HTMLElement>("[data-cta-reveal]");
    if (!section || !horizon || !revealContent) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Scroll-linked orbital roll: no autonomous animation loop.
      const horizonTween = gsap.fromTo(
        horizon,
        {
          rotation: -8,
          yPercent: 7,
          scale: 1.08,
        },
        {
          rotation: 8,
          yPercent: -7,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        },
      );

      const revealItems = gsap.utils.toArray<HTMLElement>(
        "[data-cta-reveal] > *",
        revealContent,
      );

      const revealTween = gsap.fromTo(
        revealItems,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        },
      );

      return () => {
        horizonTween.scrollTrigger?.kill();
        revealTween.scrollTrigger?.kill();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="launch-cta-title"
      className="relative isolate flex min-h-[620px] items-start justify-center overflow-hidden bg-black px-6 pt-24 text-center sm:min-h-[720px] sm:pt-28"
    >
      <div
        ref={horizonRef}
        className="pointer-events-none absolute inset-x-[-8%] bottom-[-13%] -z-20 h-[72%] origin-[50%_75%] will-change-transform sm:bottom-[-18%] sm:h-[90%]"
      >
        <Image
          src={siteAssets.earthHorizon}
          alt=""
          fill
          loading="eager"
          sizes="120vw"
          className="object-cover object-top brightness-[1.45] md:object-[center_52%]"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0.92)_23%,rgba(0,0,0,0.05)_65%,#000_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-black to-transparent" />

      <div data-cta-reveal className="relative z-10 mx-auto max-w-2xl">
        <p className="mb-5 text-[9px] uppercase tracking-[0.34em] text-white/50">
          The next chapter starts here
        </p>
        <h2
          id="launch-cta-title"
          className="display-heading text-4xl text-white sm:text-5xl"
        >
          Ready to launch
        </h2>
        <p className="body-copy mx-auto mt-5 max-w-lg text-xs sm:text-sm">
          Do you have any enquiries? Get in touch with our team and explore what
          comes next.
        </p>
        <div className="mt-8">
          <GhostButton onClick={() => setContactOpen(true)}>
            Contact us
          </GhostButton>
        </div>
      </div>

      <ActionModal
        open={contactOpen}
        title="Get in touch"
        description="Thanks for your interest in RAYARC. Contact details and an enquiry form can be added here when the approved company contact information is available."
        onClose={closeContact}
      />
    </section>
  );
}
