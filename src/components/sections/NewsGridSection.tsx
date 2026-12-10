"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { newsItems } from "@/data/mockData";
import GhostButton from "@/components/ui/GhostButton";

export default function NewsGridSection() {
  return (
    <section
      id="news"
      aria-labelledby="news-title"
      className="relative bg-black px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="scroll-reveal mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-5 text-[9px] uppercase tracking-[0.34em] text-white/45">
            From the launchpad
          </p>
          <h2
            id="news-title"
            className="display-heading text-4xl text-white sm:text-5xl"
          >
            Take a closer look
          </h2>
          <p className="body-copy mx-auto mt-5 max-w-lg text-xs sm:text-sm">
            Stay up to date with our latest articles, test milestones and
            company news.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {newsItems.map((item, index) => {
            const cardContent = (
              <>
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent opacity-95" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-6">
                  <h3 className="max-w-sm text-sm font-semibold leading-snug text-white sm:text-base">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    size={17}
                    className="mb-0.5 shrink-0 text-white/65 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </>
            );

            return item.href ? (
              <Link
                key={`${item.title}-${index}`}
                href={item.href}
                className="scroll-reveal group relative aspect-[4/3] overflow-hidden bg-[#090b10]"
              >
                {cardContent}
              </Link>
            ) : (
              <article
                key={`${item.title}-${index}`}
                className="scroll-reveal group relative aspect-[4/3] overflow-hidden bg-[#090b10]"
              >
                {cardContent}
              </article>
            );
          })}
        </div>

        <div className="scroll-reveal mt-12 flex justify-center">
          <GhostButton
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Read more
          </GhostButton>
        </div>
      </div>
    </section>
  );
}
