import { gsap } from "gsap";

/**
 * Photos pop in with a random tilt while the wordmark letters rise,
 * the counter runs 000 → 100, everything exits and the screen lifts like a curtain.
 * Resolves when the page underneath should start its own intro.
 */
export function runPreloader(): Promise<void> {
  return new Promise((resolve) => {
    const el = document.getElementById("preloader");
    if (!el) return resolve();

    const photos = gsap.utils.toArray<HTMLElement>("[data-preloader-photo]", el);
    const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", el);
    const counter = el.querySelector<HTMLElement>("[data-preloader-counter]");
    const count = { value: 0 };

    gsap.set([...photos, ...letters], { willChange: "transform" });
    gsap.set(photos, { scale: 0, rotate: 0 });
    gsap.set(letters, { yPercent: 110 });
    gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });

    const intro = gsap
      .timeline({ paused: true, defaults: { duration: 0.6, ease: "power3.out" } })
      .to(photos, { scale: 1, rotate: () => gsap.utils.random(-20, 20), stagger: { each: 0.2, from: "start" } })
      .to(letters, { yPercent: 0, stagger: { each: 0.2, from: "random" } }, "<");

    gsap
      .timeline({ delay: 0.4 })
      .call(() => {
        intro.play();
      })
      .to(count, {
        value: 100,
        duration: 3,
        ease: "circ.inOut",
        onUpdate: () => {
          if (counter) counter.textContent = String(Math.round(count.value)).padStart(3, "0");
        },
      })
      .to(counter, { yPercent: -100, autoAlpha: 0, duration: 1, ease: "circ.inOut" }, "<90%")
      .to(letters, { yPercent: -120, duration: 1.2, ease: "expo.inOut", stagger: { each: 0.08, from: "random" } }, "<")
      .to(
        photos,
        {
          scale: 0,
          rotate: () => gsap.utils.random(-20, 20),
          duration: 0.6,
          ease: "expo.inOut",
          stagger: { each: 0.1, from: "end" },
        },
        "<",
      )
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.4, ease: "power2.inOut" }, "<30%")
      .call(() => resolve(), undefined, "<50%")
      .call(() => {
        gsap.set([...photos, ...letters], { willChange: "auto" });
        el.remove();
      });
  });
}
