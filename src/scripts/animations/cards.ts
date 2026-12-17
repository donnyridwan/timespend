import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cards rise into place as they enter the viewport (batched + staggered), and each
 * image is revealed by its veil sliding right while the photo zooms out.
 * The trigger is the untransformed [data-card]; only [data-card-inner] moves,
 * so the offset never delays its own trigger.
 */
export function initCards() {
  const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
  const inners = cards.map((card) => card.querySelector<HTMLElement>("[data-card-inner]") ?? card);

  gsap.set(inners, { autoAlpha: 0, y: "75%" });

  return {
    /** @param firstDelay delay for the batch already on screen when the intro starts */
    start(firstDelay = 0) {
      let isFirstBatch = true;

      ScrollTrigger.batch(cards, {
        start: "top 95%",
        once: true,
        onEnter: (batch) => {
          const delay = isFirstBatch ? firstDelay : 0;
          isFirstBatch = false;
          const batchInners = batch.map((card) => card.querySelector<HTMLElement>("[data-card-inner]") ?? card);

          gsap.to(batchInners, { autoAlpha: 1, y: "0%", duration: 1.2, delay, ease: "expo.out", stagger: 0.08 });
          batch.forEach((card, i) => revealImage(card, delay + i * 0.08));
        },
      });
    },
  };
}

function revealImage(card: Element, itemDelay: number) {
  const veil = card.querySelector<HTMLElement>("[data-cover]");
  const img = card.querySelector<HTMLElement>("[data-reveal-img]");
  if (!veil || !img) return;

  gsap
    .timeline({ onComplete: () => veil.remove() })
    .to(veil, { xPercent: 100, duration: 0.8, ease: "expo.out", delay: itemDelay })
    .from(img, { scale: 1.4, xPercent: -50, duration: 0.8, ease: "expo.out" }, "<")
    .timeScale(0.85);
}
