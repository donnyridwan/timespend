import { gsap } from "gsap";

const DESKTOP_POINTER = "(min-width: 769px) and (hover: hover) and (pointer: fine)";

/** Dot that trails the mouse and grows into a "View more" disc over [data-cursor]. */
export function initCursor() {
  const el = document.querySelector<HTMLElement>("[data-cursor-el]");
  if (!el || !matchMedia(DESKTOP_POINTER).matches) return;

  const root = document.documentElement;
  root.classList.add("has-custom-cursor");

  const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "expo.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "expo.out" });
  let placed = false;

  window.addEventListener(
    "mousemove",
    (e) => {
      if (!placed) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        placed = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      el.classList.add("is-visible");
    },
    { passive: true },
  );

  document.documentElement.addEventListener("mouseleave", () => el.classList.remove("is-visible"));
  document.documentElement.addEventListener("mouseenter", () => el.classList.add("is-visible"));

  document.addEventListener("mouseover", (e) => {
    const target = (e.target as Element | null)?.closest("[data-cursor]");
    el.dataset.state = target?.getAttribute("data-cursor") ?? "default";
  });
}
