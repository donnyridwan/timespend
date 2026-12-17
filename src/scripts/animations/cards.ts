import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { revealImage } from "./reveal";

/**
 * Cards rise into place as they enter the viewport (batched + staggered), and each
 * image is revealed by its veil sliding right while the photo zooms out.
 * The trigger is the untransformed [data-card]; only [data-card-inner] moves,
 * so the offset never delays its own trigger.
 */
export function initCards() {
  const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
  const innerOf = (card: Element) => card.querySelector<HTMLElement>("[data-card-inner]") ?? (card as HTMLElement);

  if (!cards.length) return { start() {} };

  gsap.set(cards.map(innerOf), { autoAlpha: 0, y: "75%" });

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

          gsap.to(batch.map(innerOf), { autoAlpha: 1, y: "0%", duration: 1.2, delay, ease: "expo.out", stagger: 0.08 });
          batch.forEach((card, i) => revealImage(card, delay + i * 0.08));
        },
      });
    },
  };
}
