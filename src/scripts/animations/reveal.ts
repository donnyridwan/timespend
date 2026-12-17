import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** Veil slides off to the right while the photo zooms out from 1.4x. */
export function revealImage(container: Element, delay: number) {
  const veil = container.querySelector<HTMLElement>("[data-cover]");
  const img = container.querySelector<HTMLElement>("[data-reveal-img]");
  if (!veil || !img) return;

  gsap
    .timeline({ onComplete: () => veil.remove() })
    .to(veil, { xPercent: 100, duration: 0.8, ease: "expo.out", delay })
    .from(img, { scale: 1.4, xPercent: -50, duration: 0.8, ease: "expo.out" }, "<")
    .timeScale(0.85);
}

/**
 * Scroll-driven reveals used outside the home hero:
 *  [data-reveal]       image with a veil (PDP gallery)
 *  [data-reveal-lines] text revealed line by line from masks
 *  [data-reveal-rule]  5px rules that sweep in from the left
 */
export function initReveals() {
  const figures = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  const texts = gsap.utils.toArray<HTMLElement>("[data-reveal-lines]");
  const rules = gsap.utils.toArray<HTMLElement>("[data-reveal-rule]");

  // Stay hidden after html.anim-init until each element's own trigger fires.
  if (texts.length) gsap.set(texts, { visibility: "hidden" });
  if (rules.length) gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });

  return {
    /** @param firstDelay delay for the photos already on screen (gallery uses .3s) */
    start(firstDelay = 0.3) {
      let isFirstBatch = true;
      if (figures.length) {
        ScrollTrigger.batch(figures, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            const delay = isFirstBatch ? firstDelay : 0;
            isFirstBatch = false;
            batch.forEach((figure, i) => revealImage(figure, delay + i * 0.08));
          },
        });
      }

      texts.forEach(revealLines);

      rules.forEach((rule) =>
        gsap.to(rule, {
          scaleX: 1,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: rule, start: "top 90%", once: true },
        }),
      );
    },
  };
}

function revealLines(el: HTMLElement) {
  const split = SplitText.create(el, { type: "lines", mask: "lines" });

  // Give each mask a roomier 1.2 line-height so tall glyphs aren't clipped,
  // and cancel the extra height with negative margins so nothing shifts.
  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize);
  const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.2;
  const maskHeight = fontSize * 1.2;
  const offset = (maskHeight - lineHeight) / 2;
  (split.masks as HTMLElement[]).forEach((mask) => {
    mask.style.lineHeight = `${maskHeight}px`;
    mask.style.marginBlock = `${-offset}px`;
  });

  gsap.from(split.lines, {
    y: "1.2em",
    duration: 1,
    delay: 0.2,
    stagger: 0.1,
    ease: "expo.out",
    scrollTrigger: { trigger: el, start: "top 85%", once: true },
    onStart: () => {
      gsap.set(el, { visibility: "visible" });
    },
    onComplete: () => split.revert(),
  });
}
