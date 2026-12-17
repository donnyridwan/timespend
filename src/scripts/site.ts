import { formatPrice } from "../lib/format";

/*
 * Plain (non-animated) interactions shared by every page.
 * There is no cart backend yet: the bag is just a count kept in localStorage
 * so "Bag (n)" in the header reflects what was added.
 */

const BAG_KEY = "ts-bag-count";

function getBagCount(): number {
  try {
    return Number(localStorage.getItem(BAG_KEY)) || 0;
  } catch {
    return 0;
  }
}

function renderBagCount(count = getBagCount()) {
  document.querySelectorAll("[data-bag-count]").forEach((el) => (el.textContent = String(count)));
}

function addToBag(qty: number) {
  const next = getBagCount() + qty;
  try {
    localStorage.setItem(BAG_KEY, String(next));
  } catch {
    /* storage unavailable: count only lives for this page view */
  }
  renderBagCount(next);
}

/** Size, quantity, live total and add-to-bag on the product page. */
function initBuyPanel() {
  const panel = document.querySelector<HTMLElement>("[data-pdp]");
  if (!panel) return;

  // Feed the panel height to CSS for the sticky offset (changes when accordions open).
  new ResizeObserver(([entry]) => {
    panel.style.setProperty("--panel-h", `${Math.ceil(entry.borderBoxSize[0].blockSize)}px`);
  }).observe(panel);

  const price = Number(panel.dataset.price);
  const qtyEl = panel.querySelector<HTMLOutputElement>("[data-qty]");
  const dec = panel.querySelector<HTMLButtonElement>("[data-qty-dec]");
  const inc = panel.querySelector<HTMLButtonElement>("[data-qty-inc]");
  const total = panel.querySelector<HTMLElement>("[data-total]");
  const addBtn = panel.querySelector<HTMLButtonElement>("[data-add-to-bag]");
  const addLabel = panel.querySelector<HTMLElement>("[data-add-label]");
  const buyBtn = panel.querySelector<HTMLButtonElement>("[data-buy-now]");
  const MAX_QTY = 10;
  let qty = 1;
  let resetTimer = 0;

  const render = () => {
    if (qtyEl) qtyEl.textContent = String(qty);
    if (dec) dec.disabled = qty <= 1;
    if (inc) inc.disabled = qty >= MAX_QTY;
    if (total) total.textContent = formatPrice(price * qty);
  };

  dec?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    render();
  });
  inc?.addEventListener("click", () => {
    qty = Math.min(MAX_QTY, qty + 1);
    render();
  });

  const add = () => {
    addToBag(qty);
    if (!addBtn || !addLabel) return;
    const original = addLabel.innerHTML;
    addLabel.textContent = "Added to bag";
    addBtn.disabled = true;
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      addLabel.innerHTML = original;
      addBtn.disabled = false;
      // the restored markup holds a fresh total node; refresh it
      const freshTotal = addLabel.querySelector<HTMLElement>("[data-total]");
      if (freshTotal) freshTotal.textContent = formatPrice(price * qty);
    }, 1600);
  };

  addBtn?.addEventListener("click", add);
  // No checkout yet: "Buy it now" adds to the bag as well.
  buyBtn?.addEventListener("click", add);

  // "Size guide" opens the Fit & sizing accordion before jumping to it.
  panel.querySelector("[data-size-guide]")?.addEventListener("click", () => {
    const details = document.getElementById("fit-sizing");
    if (details instanceof HTMLDetailsElement) details.open = true;
  });

  render();
}

/** Newsletter form placeholder until a mailing-list provider is connected. */
function initNewsletter() {
  document.querySelectorAll<HTMLFormElement>("form[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
      if (!button) return;
      const original = button.textContent;
      button.textContent = "Coming soon";
      window.setTimeout(() => (button.textContent = original), 2000);
    });
  });
}

export function initSite() {
  renderBagCount();
  initBuyPanel();
  initNewsletter();
}
