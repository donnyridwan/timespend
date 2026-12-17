import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

/**
 * Wordmark letters rise in random order, the rule sweeps in from the left,
 * labels fade up in sequence and the paragraph reveals line by line.
 * Call after fonts are ready (line breaks depend on them).
 */
export function initHero() {
  const letters = gsap.utils.toArray<HTMLElement>("[data-hero-title] [data-letter]");
  const line = document.querySelector<HTMLElement>("[data-hero-line]");
  const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
  const paragraph = document.querySelector<HTMLElement>("[data-hero-lines]");
  const split = paragraph ? SplitText.create(paragraph, { type: "lines", mask: "lines" }) : null;
  const lines = split?.lines ?? [];

  gsap.set(letters, { yPercent: 110 });
  gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(fades, { autoAlpha: 0, y: 32 });
  gsap.set(lines, { autoAlpha: 0, yPercent: 100 });

  const tl = gsap
    .timeline({
      paused: true,
      onComplete: () => split?.revert(), // restore natural reflow for resizes
    })
    .to(letters, { yPercent: 0, duration: 1.4, ease: "power4.out", stagger: { each: 0.06, from: "random" } })
    .to(line, { scaleX: 1, duration: 1.6, ease: "expo.out" }, "<20%")
    .to(fades, { autoAlpha: 1, y: 0, duration: 1.4, ease: "expo.out", stagger: 0.2 }, "<")
    .to(lines, { autoAlpha: 1, yPercent: 0, duration: 1.8, ease: "expo.out", stagger: 0.15 }, "<15%");

  return { play: () => tl.play() };
}
