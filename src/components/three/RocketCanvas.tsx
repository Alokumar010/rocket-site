"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteAssets } from "@/data/mockData";

type RocketCanvasProps = {
  className?: string;
};

export default function RocketCanvas({
  className = "",
}: RocketCanvasProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const image = imageRef.current;
    const wrapper = wrapperRef.current;
    if (!image || !wrapper) return;

    const media = gsap.matchMedia();

    // Keep the restrained desktop movement, but make scroll motion easier
    // to notice on touch-sized screens where the rocket is not pinned.
    media.add(
      {
        desktop: "(min-width: 1280px)",
        mobile: "(max-width: 1279px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as
          | { desktop: boolean; mobile: boolean; reduceMotion: boolean }
          | undefined;

        if (!conditions || conditions.reduceMotion) return;

        const tween = gsap.to(image, {
          yPercent: conditions.mobile ? -11 : -4,
          scale: conditions.mobile ? 1.055 : 1.025,
          transformOrigin: "50% 55%",
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: conditions.mobile ? 0.6 : true,
            invalidateOnRefresh: true,
          },
        });

        return () => tween.scrollTrigger?.kill();
      },
    );

    return () => media.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`relative mx-auto h-full w-full ${className}`}
      aria-label="Red Dwarf 50 launch vehicle"
    >
      <Image
        ref={imageRef}
        src={siteAssets.rocketVehicle}
        alt="Red Dwarf 50 rocket vehicle"
        fill
        priority
        sizes="(max-width: 768px) 70vw, 34vw"
        onLoad={() => ScrollTrigger.refresh()}
        className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_28px_rgba(255,255,255,0.12)]"
      />
    </div>
  );
}
