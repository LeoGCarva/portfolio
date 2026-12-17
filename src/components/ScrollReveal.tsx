"use client";

import { useEffect } from "react";

/**
 * Delay of each element that comes into view in the same frame, in reading order.
 * The gaps shrink (100, 80, 60, 40, 20ms) so a group reads as one wave, not a queue;
 * from the 6th on, they all arrive with the last one.
 */
const STAGGER_MS = [0, 100, 180, 240, 280, 300];

/**
 * Scroll reveals for the elements marked `data-reveal` (styles in globals.css).
 *
 * On mount, only the elements that are still below the screen get `data-reveal-pending`
 * (hidden). Each one loses it, once, when its top passes 90% of the screen height.
 * Elements already on screen (or above it, after a reload or a #link) are left alone,
 * so nothing flickers; without JS nothing is ever hidden.
 *
 * Only elements in the HTML when the page hydrates are picked up: an element that
 * streams in later through <Suspense> shouldn't be marked.
 */
export function ScrollReveal() {
  useEffect(() => {
    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        // Entries come in the order the elements were observed: page order.
        let step = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          // Above the screen: a jump (menu link, End key) skipped it. No delay.
          const skipped = entry.boundingClientRect.bottom <= 0;
          const delay = skipped ? 0 : STAGGER_MS[Math.min(step++, STAGGER_MS.length - 1)];
          element.style.transitionDelay = delay ? `${delay}ms` : "";
          element.removeAttribute("data-reveal-pending");
        }
      },
      // The huge top margin counts everything above the screen as in view, so an
      // element scrolled past in a jump is still revealed instead of staying hidden.
      { rootMargin: "100000px 0px -10% 0px" },
    );

    for (const element of pending) {
      element.setAttribute("data-reveal-pending", "");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of pending) element.removeAttribute("data-reveal-pending");
    };
  }, []);

  return null;
}
