"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./below.module.css";
import { ensureGsap } from "./motion";
import { InlineArrow } from "./InlineArrow";

const filters = ["All", "Web", "IT", "Security"] as const;
type Filter = (typeof filters)[number];
const labels = { All: "All", Web: "Web", IT: "IT Operations", Security: "Security" };
const icons = {
  All: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  Web: "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  IT: "M2 3h20v13H2z M12 16v5 M7 21h10 M6 7l3 3-3 3 M12 13h5",
  Security: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6",
  scan: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M2 12h20M8 8h8M8 16h5",
  migrate: "M3 7h18l-4-4m4 4-4 4M21 17H3l4-4m-4 4 4 4",
  access: "M14 14a6 6 0 1 0-4-4L2 18v4h4v-3h3v-2z M16 8h.1",
  audit: "M14 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 15l6 6M16 4h6m-5 5h5m-5 5h5",
  contract: "M14 2H5v20h14V7z M14 2v6h5M8 12h8M8 17l2-2 2 2 4-1",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

type Build = {
  icon?: keyof typeof icons;
  subtitle?: string;
  name: string;
  year?: string;
  category: Exclude<Filter, "All">;
  tone: "blue" | "navy" | "ice";
  note: string;
  stack: string;
  preview?: string;
  href?: string;
};

// TODO [Gabriel]: Supply calendar years for the web and IT projects below.
const builds: Build[] = [
  { name: "Aurum Investor", subtitle: "Investment platform", category: "Web", tone: "blue", note: "Personal finance and investing platform with AI analysis, backtesting versus CDI, goals and portfolio views.", stack: "Next.js · React · TypeScript · Cloudflare", preview: "/projects/aurum-investor-preview.webp", href: "https://auruminvestor.com" },
  { name: "Jabica Store", subtitle: "Digital commerce", category: "Web", tone: "navy", note: "Digital software key store with catalog, checkout, customer area and admin panel.", stack: "Next.js · React · PostgreSQL · Prisma", preview: "/projects/jabica-store-preview.webp", href: "https://jabicastore.com" },
  { name: "Jabica Tweaks", subtitle: "Windows optimization", category: "Web", tone: "ice", note: "Landing page for a free Windows tweak tool with reversible changes, automatic backups and presets.", stack: "Next.js · React · TypeScript · CSS", preview: "/projects/jabica-tweaks-preview.webp", href: "/tweaks" },
  { name: "Dra. Jamilly El Gebai", subtitle: "Dental practice website", category: "Web", tone: "blue", note: "Institutional website for a professional presence with clear presentation and simple navigation.", stack: "Next.js · React · TypeScript · CSS · DNS", preview: "/projects/dra-jamilly-preview.webp", href: "https://drajamillyelgebai.com.br/" },
  { name: "OCR privacy incidents", icon: "scan", year: "2026", category: "Security", tone: "navy", note: "OCR agent for privacy-incident documents, still in homologation. Each step is tested on a small round before the scope widens.", stack: "OCR · Document automation · SharePoint" },
  { name: "Mobile profile migration", icon: "migrate", category: "IT", tone: "navy", note: "Moved Active Directory roaming profiles to a new file server with per-user isolation.", stack: "Active Directory · PowerShell · NTFS/SMB" },
  { name: "ZTNA/VPN access management", icon: "access", category: "Security", tone: "ice", note: "Temporary VPN keys and ZTNA onboarding, including group and policy fixes.", stack: "FortiClient EMS · ZTNA · VPN · FortiGate" },
  { name: "Data loss prevention follow-up", year: "2023", category: "Security", tone: "blue", note: "Closed Proofpoint DLP agent gaps and defined quarantine for offboarded devices.", stack: "Proofpoint DLP · Endpoint security · Offboarding" },
  { name: "AD vs HR system audit", icon: "audit", category: "IT", tone: "ice", note: "Handled automated audit tickets and corrected Active Directory fields against HR records.", stack: "Active Directory · Senior · Data quality" },
  { name: "Contract workflow setup (netLex + D4Sign)", icon: "contract", category: "IT", tone: "blue", note: "SSO, document and workflow setup and signing limits for the legal team.", stack: "netLex · D4Sign · SSO · SaaS admin" },
];

export function BuildsHall() {
  const rootRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<string | null>(null);
  const visible = builds.filter((build) => filter === "All" || build.category === filter);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = root.querySelectorAll<HTMLElement>("[data-build]");
        // Reveal each row when it arrives, including cards below the mobile fold.
        cards.forEach((card, index) => {
          gsap.from(card, {
            y: 46, rotationX: -12, transformPerspective: 900,
            opacity: 0.2, duration: 1.05, ease: "power2.out",
            delay: window.innerWidth > 980 ? (index % 4) * 0.1 : 0,
            scrollTrigger: { trigger: card, start: "top 94%", once: true },
            onStart: () => { card.style.transitionProperty = "border-color, box-shadow"; },
            onComplete: () => {
              gsap.set(card, { clearProps: "transform,opacity,transitionProperty" });
            },
          });
        });
        return () => cards.forEach(card => card.style.removeProperty("transition-property"));
      });
    }, root);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section className={styles.hall} id="builds" ref={rootRef} data-nav-dark aria-labelledby="builds-title">
      <div className={styles.hallHead}>
        <h2 id="builds-title">SELECTED<br /><em>WORK</em></h2>
        <p className={styles.hallIntro}>Web projects, IT operations and security. Open a project to see how it works and the tools behind it.</p>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => { setFilter(item); setActive(null); }}>
            <Icon name={item} /> {labels[item]}
          </button>
        ))}
      </div>
      <p className={styles.buildCount} aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      <div className={styles.buildGrid}>
        {visible.map((build) => {
          const pressed = active === build.name;
          return (
            <article key={build.name} className={styles.buildCard} data-build data-open={pressed}>
              <button type="button" className={styles.buildToggle} aria-expanded={pressed} onClick={() => setActive(pressed ? null : build.name)}>
                <span className={styles.buildArt} data-tone={build.tone}>
                  {build.preview ? <Image src={build.preview} alt="" fill sizes="(max-width: 760px) 90vw, (max-width: 980px) 45vw, 22vw" className={styles.buildPreview} /> : <Icon name={build.icon ?? build.category} />}
                </span>
                <span className={styles.buildName}>
                  {build.name}
                  <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 10h14" />
                    {!pressed && <path d="M10 3v14" />}
                  </svg>
                </span>
                <span className={styles.buildMeta}>{build.subtitle ?? labels[build.category]}{build.year && <> · <strong>{build.year}</strong></>}</span>
              </button>
              {pressed ? <div className={styles.buildDetail}><p>{build.note}</p><p>{build.stack}</p>{build.href ? <a href={build.href} target={build.href.startsWith("http") ? "_blank" : undefined} rel={build.href.startsWith("http") ? "noreferrer" : undefined}>View project <InlineArrow /></a> : null}</div> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
