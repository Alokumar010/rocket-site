"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { companyProfile, navigation } from "@/data/mockData";

function getTrackedSections(): HTMLElement[] {
  const ids = [
    "hero",
    ...navigation
      .map((item) => item.href)
      .filter((href) => href.startsWith("#"))
      .map((href) => href.slice(1)),
  ];

  return [...new Set(ids)]
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null)
    .sort(
      (a, b) =>
        a.getBoundingClientRect().top + window.scrollY -
        (b.getBoundingClientRect().top + window.scrollY),
    );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateNavigation = () => {
      frame = 0;

      const scrollTop = window.scrollY;
      const nextScrolled = scrollTop > 24;
      setScrolled((current) =>
        current === nextScrolled ? current : nextScrolled,
      );

      if (scrollTop <= 80) {
        setActiveHref((current) =>
          current === "#hero" ? current : "#hero",
        );
        return;
      }

      const sections = getTrackedSections();
      const activationLine = window.innerHeight * 0.36;
      let nextActiveHref = "#hero";

      for (const section of sections) {
        if (section.id === "hero") continue;

        if (section.getBoundingClientRect().top <= activationLine) {
          nextActiveHref = `#${section.id}`;
        } else {
          break;
        }
      }

      const atPageBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 6;

      if (atPageBottom) {
        const lastNavigationItem = [...navigation]
          .reverse()
          .find((item) => item.href.startsWith("#"));
        if (lastNavigationItem) nextActiveHref = lastNavigationItem.href;
      }

      setActiveHref((current) =>
        current === nextActiveHref ? current : nextActiveHref,
      );
    };

    const scheduleUpdate = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(updateNavigation);
    };

    updateNavigation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      resizeObserver?.disconnect();

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const firstLink =
      document.querySelector<HTMLAnchorElement>(
        "#mobile-navigation a",
      );
    firstLink?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = (href: string) =>
    `nav-link whitespace-nowrap text-[9px] uppercase tracking-[0.19em] ${
      activeHref === href ? "is-active" : ""
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-white/[0.08] bg-black/85 backdrop-blur-xl"
          : "border-transparent bg-black/20 backdrop-blur-[2px]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-4 sm:px-6 md:h-[76px] md:px-10"
      >
        <div className="hidden min-w-0 flex-1 items-center gap-4 xl:flex 2xl:gap-8">
          {navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="#hero"
          aria-label={`${companyProfile.name} home`}
          onClick={closeMenu}
          className="brand-link absolute left-1/2 flex -translate-x-1/2 flex-col items-center"
        >
          <span className="display-heading text-[15px] leading-none tracking-[-0.08em] sm:text-[17px]">
            {companyProfile.name}
          </span>
          <span className="mt-1 text-[6px] uppercase tracking-[0.38em] text-white/55">
            {companyProfile.shortDescriptor}
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-end gap-4 xl:flex 2xl:gap-8">
          {navigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="ml-auto inline-flex size-10 items-center justify-center text-white transition-colors hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-black/95 transition-[max-height,opacity,visibility] duration-300 xl:hidden ${
          menuOpen
            ? "visible max-h-[420px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="flex flex-col px-7 py-4">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              onClick={closeMenu}
              style={{ transitionDelay: menuOpen ? `${index * 35}ms` : "0ms" }}
              className={`mobile-nav-link border-b border-white/10 py-4 text-[10px] uppercase tracking-[0.2em] last:border-0 ${
                activeHref === item.href ? "is-active" : ""
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="mobile-nav-index text-[8px] tracking-[0.18em]"
              >
                0{index + 1}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
