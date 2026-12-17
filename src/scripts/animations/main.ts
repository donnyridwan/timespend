import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { initLenis } from "./lenis";
import { runPreloader } from "./preloader";
import { initHero } from "./hero";
import { initCards } from "./cards";
import { initCursor } from "./cursor";
import { initMenu } from "./menu";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const PRELOADED_KEY = "ts-preloaded";

// Mode was decided inline in <head> (see Layout.astro).
const reduced = !root.classList.contains("js-anim");

initMenu({ reduced });

if (!reduced) void boot();

async function boot() {
  const lenis = initLenis();
  initCursor();

  await fontsReady(2500);

  const hero = initHero();
  const cards = initCards();
  root.classList.add("anim-init");

  if (root.classList.contains("skip-preloader")) {
    hero.play();
    cards.start(0.6);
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
  hero.play();
  cards.start(0.6);
  gsap.delayedCall(0.8, () => lenis.start());
}

/** Wait for web fonts (line breaks + letter widths depend on them), but never forever. */
function fontsReady(timeoutMs: number) {
  return Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, timeoutMs))]);
}
