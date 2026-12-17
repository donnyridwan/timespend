import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { initSite } from "../site";
import { initLenis } from "./lenis";
import { runPreloader } from "./preloader";
import { initHero } from "./hero";
import { initCards } from "./cards";
import { initReveals } from "./reveal";
import { initCursor } from "./cursor";
import { initMenu } from "./menu";
import { initPageTransitions, playEnter } from "./transition";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const PRELOADED_KEY = "ts-preloaded";

// Mode was decided inline in <head> (see Layout.astro).
const reduced = !root.classList.contains("js-anim");

initSite();
initMenu({ reduced });

if (!reduced) void boot();

async function boot() {
  const lenis = initLenis();
  initCursor();
  initPageTransitions(lenis);

  await fontsReady(2500);

  // Each piece only acts on the elements present on the current page.
  const hero = document.querySelector("[data-hero-title]") ? initHero() : null;
  const cards = initCards();
  const reveals = initReveals();
  root.classList.add("anim-init");

  const startPage = () => {
    hero?.play();
    cards.start(hero ? 0.6 : 0.3);
    reveals.start(0.3);
  };

  if (root.classList.contains("is-entering")) {
    await playEnter();
    startPage();
    return;
  }

  if (root.classList.contains("skip-preloader")) {
    startPage();
    return;
  }

  lenis.stop();
  window.scrollTo(0, 0);

  await runPreloader();

  try {
    sessionStorage.setItem(PRELOADED_KEY, "1");
  } catch {
    /* storage unavailable: the preloader simply plays again next visit */
  }
  startPage();
  gsap.delayedCall(0.8, () => lenis.start());
}

/** Wait for web fonts (line breaks + letter widths depend on them), but never forever. */
function fontsReady(timeoutMs: number) {
  return Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, timeoutMs))]);
}
