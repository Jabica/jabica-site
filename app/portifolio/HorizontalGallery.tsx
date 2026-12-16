"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import styles from "./below.module.css";
import { ensureGsap } from "./motion";

const moments = [
  {
    title: "ColPal / Okta Workflows",
    year: "2026",
    note: "Identity flows connecting local operations to the Colgate-Palmolive environment without breaking day-to-day work.",
    ink: "light",
    bg: "var(--sky-raised)",
    // Okta logo only — ColPal/Colgate logo not permitted.
    logo: "/images/logos/okta-wordmark.svg",
    logoAlt: "Okta",
  },
  {
    title: "400+ Corporate Lines",
    logo: null,
    logoAlt: "Corporate mobile lines",
    year: "2024",
    note: "SIM cards, portability, carrier negotiation and logistics for remote employees across states.",
    ink: "light",
    bg: "var(--jacket)",
  },
  {
    title: "Avatar / Senior Sistemas",
    logo: "/images/logos/senior.png",
    logoAlt: "Senior",
    year: "2023",
    note: "Standby technical support and optimization during a new system rollout.",
    ink: "dark",
    bg: "var(--snow)",
  },
  {
    title: "Software & DLP",
    logo: "/images/logos/proofpoint.svg",
    logoAlt: "Proofpoint",
    year: "2023",
    note: "Configuration and operation of corporate tools focused on security without impacting users.",
    ink: "light",
    bg: "var(--sky-bright)",
  },
  {
    title: "Operational Automation",
    logo: "/images/logos/python.svg",
    logoAlt: "Python",
    year: "2025",
    note: "AI, APIs, scripts and documentation to improve daily work and user experience.",
    ink: "light",
    bg: "var(--jacket)",
  },
  {
    title: "Computer Science — UNISUL",
    logo: "/images/logos/unisul.png",
    logoAlt: "UNISUL",
    year: "2026",
    note: "Expected completion December 2026. Distributed and Mobile Systems and Business Innovation coursework.",
    ink: "dark",
    bg: "var(--ice)",
  },
] as const;

export function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const { gsap } = ensureGsap();
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-card]"));
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Measure only at refresh. Use the eased tween position for both
        // the carousel perspective and the index, including after scroll stops.
        const distance = () => Math.max(track.scrollWidth - section.clientWidth, 0);
        let centers: number[] = [];
        let travel = 0;
        const render = (progress: number) => {
          const middle = section.clientWidth / 2;
          let nearest = 0;
          let shortest = Infinity;
          centers.forEach((center, index) => {
            const offset = center - travel * progress - middle;
            const turn = gsap.utils.clamp(-1, 1, offset / (middle * 1.35));
            const amount = Math.abs(turn);
            const card = cards[index];
            card.style.transform = `perspective(1350px) rotateY(${-turn * 21}deg) scale(${1 - amount * 0.085})`;
            card.style.opacity = String(1 - amount * 0.32);
            // Ease the mark forward as its card approaches the center.
            const depth = turn * turn;
            card.style.setProperty(
              "--brand-motion",
              `translate3d(${-turn * 7}%, ${depth * 8}%, 0) scale(${1 - depth * 0.28})`,
            );
            if (Math.abs(offset) < shortest) {
              shortest = Math.abs(offset);
              nearest = index;
            }
          });
          const label = String(nearest + 1).padStart(2, "0");
          if (countRef.current && countRef.current.textContent !== label) {
            countRef.current.textContent = label;
          }
          if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
        };
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          onUpdate() { render(this.progress()); },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(distance() * 1.95, 1)}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              travel = distance();
              centers = cards.map(card => card.offsetLeft + card.offsetWidth / 2);
              render(self.animation?.progress() ?? 0);
            },
          },
        });
        return () => {
          cards.forEach((card) => {
            card.style.removeProperty("transform");
            card.style.removeProperty("opacity");
            card.style.removeProperty("--brand-motion");
          });
          barRef.current?.style.removeProperty("transform");
        };
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hSection} id="gallery" ref={sectionRef} data-nav-dark aria-labelledby="gallery-title">
      <div className={styles.hTop}>
        <h2 id="gallery-title">Corporate work &amp; education</h2>
        <p className={styles.hCounter}>
          <span ref={countRef}>01</span>
          {` / ${String(moments.length).padStart(2, "0")}`}
        </p>
      </div>
      <div className={styles.hTrack} ref={trackRef}>
        {moments.map((item) => (
          <article
            key={item.title}
            className={styles.hCard}
            data-card
            data-ink={item.ink}
            style={{ background: item.bg }}
          >
            <p className={styles.hYear}>{item.year}</p>
            <div className={styles.hBrand} data-university={item.logoAlt === "UNISUL"}>
              {item.logo ? (
                <Image
                  className={styles.hLogo}
                  src={item.logo}
                  alt={item.logoAlt}
                  width={200}
                  height={76}
                  unoptimized
                />
              ) : (
                <span className={styles.hSim} aria-hidden="true">
                  <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M8 3h16l12 12v25a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z" />
                    <rect x="10" y="21" width="19" height="16" rx="3" />
                    <path d="M19.5 21v16M10 29h19" />
                  </svg>
                  400+
                </span>
              )}
            </div>
            <div>
              <h3>{item.title}</h3>
              <p className={styles.hNote}>{item.note}</p>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.progress} aria-hidden="true">
        <span ref={barRef} />
      </div>
    </section>
  );
}
