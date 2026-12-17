import { gsap } from "gsap";
import type Lenis from "lenis";

/*
 * Page transitions for a multi-page (static) site.
 *
 * Exit : the page sinks back and up while the curtain rises from the bottom
 *        and the wordmark letters slide in; then the browser navigates.
 * Enter: the next page starts covered (html.is-entering, set inline in <head>),
 *        the letters slide out, the curtain lifts off the top and the page's
 *        own intro starts part-way through.
 */

export const TRANSITION_KEY = "ts-transition";

const COVERED = "inset(0% 0% 0% 0%)";
const BELOW = "inset(100% 0% 0% 0%)";
const ABOVE = "inset(0% 0% 100% 0%)";

const layer = () => document.getElementById("transition-layer");
const page = () => document.getElementById("page");
const lettersOf = (el: Element) => gsap.utils.toArray<HTMLElement>("[data-letter]", el);

let navigating = false;

/** Intercept internal link clicks and play the exit before navigating. */
export function initPageTransitions(lenis: Lenis | null) {
  document.addEventListener("click", (e) => {
    const url = transitionTarget(e);
    if (!url) return;
    e.preventDefault();
    if (navigating) return;
    navigating = true;
    playExit(lenis, () => {
      try {
        sessionStorage.setItem(TRANSITION_KEY, "1");
      } catch {
        /* no storage: the next page simply appears without the enter curtain */
      }
      window.location.assign(url.href);
    });
  });

  // Back/forward from the bfcache restores the page mid-exit: put it back.
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    navigating = false;
    const el = layer();
    const p = page();
    if (p) gsap.set(p, { clearProps: "all" });
    if (el) {
      gsap.set(el, { clipPath: BELOW, visibility: "hidden" });
      gsap.set(lettersOf(el), { yPercent: 110 });
    }
    document.documentElement.classList.remove("is-entering");
    lenis?.start();
  });
}

/** Returns the URL to transition to, or null to let the browser handle the click. */
function transitionTarget(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
  if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return null;

  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  // Same page (with or without a hash): smooth-scroll / reload as usual.
  if (url.pathname === location.pathname && url.search === location.search) return null;
  return url;
}

function playExit(lenis: Lenis | null, done: () => void) {
  const el = layer();
  const p = page();
  if (!el || !p) return done();

  lenis?.stop();
  gsap.set(el, { visibility: "visible" });
  // Drop the "View more" disc back to a dot so it doesn't float over the curtain.
  const cursor = document.querySelector<HTMLElement>("[data-cursor-el]");
  if (cursor) cursor.dataset.state = "default";

  const tl = gsap.timeline({ onComplete: done });

  // A transform on #page would re-anchor the open mobile menu (position: fixed
  // inside it), so in that case only the curtain moves.
  if (!document.documentElement.classList.contains("has-menu-open")) {
    tl.to(p, { autoAlpha: 0.9, duration: 0.2 }, 0)
      // scale toward the top of what is on screen, not the top of the document
      .to(p, { scale: 0.9, y: "-16vh", transformOrigin: `50% ${window.scrollY}px`, duration: 1, ease: "power3.inOut" }, 0);
  }

  tl.fromTo(el, { clipPath: BELOW }, { clipPath: COVERED, duration: 1, ease: "power3.inOut" }, 0)
    .fromTo(
      lettersOf(el),
      { yPercent: 110 },
      { yPercent: 0, duration: 0.6, ease: "power2.inOut", stagger: { each: 0.06, from: "random" } },
      "<20%",
    );
}

/** Lift the curtain on a page reached through a transition. Resolves when the page intro should start. */
export function playEnter(): Promise<void> {
  return new Promise((resolve) => {
    const root = document.documentElement;
    const el = layer();
    try {
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch {
      /* ignore */
    }
    if (!el) {
      root.classList.remove("is-entering");
      return resolve();
    }

    gsap.set(el, { visibility: "visible", clipPath: COVERED });
    gsap
      .timeline({
        onComplete: () => {
          root.classList.remove("is-entering");
          gsap.set(el, { visibility: "hidden", clipPath: BELOW });
          gsap.set(lettersOf(el), { yPercent: 110 });
        },
      })
      .fromTo(
        lettersOf(el),
        { yPercent: 0 },
        { yPercent: -110, duration: 0.6, ease: "power2.inOut", stagger: { each: 0.06, from: "random" } },
      )
      .to(el, { clipPath: ABOVE, duration: 0.8, ease: "power3.inOut" }, "<30%")
      .call(() => resolve(), undefined, "<60%");
  });
}
