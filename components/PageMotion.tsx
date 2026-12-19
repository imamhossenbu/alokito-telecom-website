"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * All page motion in one place, driven by data attributes in the markup:
 *  - [data-hero]          hero copy, staggered in on load
 *  - [data-phone="main"|"left"|"right"]  hero phones: rise in, then drift apart on scroll
 *  - [data-reveal]        anything that fades up as it enters the viewport
 *  - [data-pop]           a block that grows into place as it scrolls in
 * With Reduce Motion on, nothing animates and everything is simply shown.
 */
export default function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.classList.add("js-motion");

      // Hero entrance
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(
          "[data-hero]",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 },
        )
        .fromTo(
          '[data-phone="main"]',
          { y: 120, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2 },
          0.25,
        )
        .fromTo(
          '[data-phone="left"]',
          { x: 120, y: 90, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 1.2 },
          0.45,
        )
        .fromTo(
          '[data-phone="right"]',
          { x: -120, y: 90, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 1.2 },
          0.45,
        );

      // As the hero scrolls away the phones separate a little: depth without distraction.
      const heroScroll = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-hero-stage]",
          start: "top 70%",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      heroScroll
        .to('[data-phone-drift="main"]', { y: -70, ease: "none" }, 0)
        .to('[data-phone-drift="left"]', { x: -70, y: -20, ease: "none" }, 0)
        .to('[data-phone-drift="right"]', { x: 70, y: -20, ease: "none" }, 0);

      // Fade-up reveals, batched so cards in one row arrive as a group.
      gsap.set("[data-reveal]", { y: 40 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });

      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.92, borderRadius: "48px" },
          {
            scale: 1,
            borderRadius: "28px",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.6 },
          },
        );
      });

      // Anything already on screen or scrolled past (a reload mid-page, a
      // #link) shows straight away instead of waiting for a scroll that
      // will never cross its start line.
      const revealPassed = () => {
        const line = window.innerHeight * 0.88;
        const due = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top < line && Number(gsap.getProperty(el, "opacity")) < 1);
        if (due.length) {
          gsap.to(due, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.05, overwrite: true });
        }
      };

      // Fonts and images can change heights after first layout.
      const refresh = () => ScrollTrigger.refresh();
      ScrollTrigger.addEventListener("refresh", revealPassed);
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      requestAnimationFrame(revealPassed);

      return () => {
        window.removeEventListener("load", refresh);
        ScrollTrigger.removeEventListener("refresh", revealPassed);
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      root.classList.remove("js-motion");
    });

    return () => mm.revert();
  }, []);

  return null;
}
