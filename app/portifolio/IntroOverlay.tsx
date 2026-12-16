"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GJMonogram, GJ_PATHS } from "./GJMonogram";
import { ensureGsap } from "./motion";
import styles from "./IntroOverlay.module.css";

let activeIntro: HTMLDivElement | null = null;
let introComplete = false;
const waitingIntros = new Set<() => void>();

export function IntroOverlay({
  canPlay,
  progress,
  onComplete,
}: {
  canPlay: boolean;
  progress: number;
  onComplete: () => void;
}) {
  const startedRef = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const maskSvgRef = useRef<SVGSVGElement>(null);
  const maskGeometryRef = useRef<SVGGElement>(null);
  const cutoutRef = useRef<SVGGElement>(null);
  const maskId = useId();
  const progressRef = useRef(progress);
  progressRef.current = canPlay ? 100 : progress;
  const shownRef = useRef(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const target = progressRef.current;
      const delta = target - shownRef.current;
      shownRef.current = Math.abs(delta) < 0.35 ? target : shownRef.current + delta * 0.14;
      const next = Math.round(shownRef.current);
      setShown((current) => (current === next ? current : next));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || startedRef.current) return;

    if (introComplete) {
      startedRef.current = true;
      overlay.style.display = "none";
      onComplete();
      return () => { startedRef.current = false; };
    }

    if (activeIntro) {
      startedRef.current = true;
      overlay.style.display = "none";
      waitingIntros.add(onComplete);
      return () => {
        waitingIntros.delete(onComplete);
        startedRef.current = false;
      };
    }

    if (!canPlay) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      startedRef.current = true;
      introComplete = true;
      overlay.style.display = "none";
      onComplete();
      return () => { startedRef.current = false; };
    }

    const mark = markRef.current;
    const maskSvg = maskSvgRef.current;
    const maskGeometry = maskGeometryRef.current;
    const cutout = cutoutRef.current;
    const monogram = markRef.current?.querySelector<HTMLElement>("[data-gj-monogram]");
    if (!mark || !maskSvg || !maskGeometry || !cutout || !monogram) return;
    startedRef.current = true;

    const { gsap } = ensureGsap();
    let timeline: ReturnType<typeof gsap.timeline> | null = null;
    activeIntro = overlay;
    const paths = mark.querySelectorAll<SVGPathElement>("[data-gj-path]");
    const layoutMask = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const bounds = monogram.getBoundingClientRect();
      maskSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      maskGeometry.setAttribute("transform", `translate(${(width - bounds.width) / 2} ${(height - bounds.height) / 2}) scale(${bounds.width / 100} ${bounds.height / 80})`);
      return { focalX: (width - bounds.width) / 2 + bounds.width * 55 / 100, focalY: (height - bounds.height) / 2 + bounds.height * 10 / 80 };
    };
    const { focalX, focalY } = layoutMask();
    window.addEventListener("resize", layoutMask);
    const context = gsap.context(() => {
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0 });
      });
      gsap.set(maskSvg, { autoAlpha: 0 });
      gsap.set(mark, { autoAlpha: 0 });

      const loader = loaderRef.current;
      timeline = gsap.timeline({ onComplete: () => {
        overlay.style.display = "none";
        introComplete = true;
        activeIntro = null;
        onComplete();
        waitingIntros.forEach((complete) => complete());
        waitingIntros.clear();
      } });
      if (loader) timeline.to(loader, { autoAlpha: 0, duration: 0.28, ease: "power2.out" }, 0);
      timeline
        .set(mark, { autoAlpha: 1 }, 0.32)
        .to(paths, { strokeDashoffset: 0, duration: 0.76, ease: "power3.out" }, 0.32)
        .to(paths, { fillOpacity: 1, duration: 0.18 }, 0.9)
        .set(maskSvg, { autoAlpha: 1 }, 1.08)
        .set(overlay, { backgroundColor: "transparent" }, 1.08)
        .set(mark, { autoAlpha: 0 }, 1.08)
        .fromTo(cutout, { scale: 1, svgOrigin: `${focalX} ${focalY}` }, { scale: 100, duration: 0.88, ease: "expo.in" }, 1.08);
    }, overlay);

    return () => {
      window.removeEventListener("resize", layoutMask);
      timeline?.kill();
      context.revert();
      if (activeIntro === overlay) activeIntro = null;
      startedRef.current = false;
    };
  }, [canPlay, onComplete]);

  const count = shown >= 100 ? "100" : String(shown).padStart(2, "0");

  return (
    <div ref={overlayRef} className={styles.overlay} aria-hidden={canPlay ? true : undefined} aria-busy={!canPlay}>
      <svg ref={maskSvgRef} className={styles.maskSurface} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            <g ref={cutoutRef}>
              <g ref={maskGeometryRef}>
                {Object.values(GJ_PATHS).map((d) => <path key={d} d={d} fill="black" fillRule="evenodd" />)}
              </g>
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="#eef3f7" mask={`url(#${maskId})`} />
      </svg>
      <div
        ref={loaderRef}
        className={styles.loader}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.min(100, shown)}
        aria-label="Loading page"
      >
        <span className={styles.percent}>{count}</span>
        <span className={styles.label}>Loading</span>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.bar} style={{ width: `${Math.min(100, shown)}%` }} />
        </span>
      </div>
      <div ref={markRef} className={styles.mark}>
        <GJMonogram tone="navy" intro />
      </div>
    </div>
  );
}
