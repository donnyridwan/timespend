import type { ImageMetadata } from "astro";
import campaign from "../assets/campaign.png";
import timelessSatin from "../assets/timeless-satin.png";
import satinHoodDetail from "../assets/satin-hood-detail.png";
import satinFrontModel from "../assets/satin-front-model.png";
import doubleTee from "../assets/double-tee.png";

export interface GalleryImage {
  image: ImageMetadata;
  alt: string;
  /** "full" spans the whole gallery column on desktop, "half" sits in a pair. */
  span: "full" | "half";
}

export interface Size {
  label: string;
  soldOut?: boolean;
}

export interface Accordion {
  id: string;
  title: string;
  /** Each entry renders as its own line. */
  lines: string[];
  open?: boolean;
}

export interface Feature {
  title: string;
  body: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Prices in USD. */
  price: number;
  compareAt?: number;
  /** Short category label used on cards, e.g. "Outerwear". */
  tag: string;
  /** Card image (3:4). */
  image: ImageMetadata;
  alt: string;

  // ---- Product detail page ----
  eyebrow: string;
  headline: string;
  description: string;
  color: string;
  sizes: Size[];
  defaultSize: string;
  gallery: GalleryImage[];
  accordions: Accordion[];
  story: {
    label: string;
    statement: string;
    intro: string;
    features: Feature[];
  };
  pairing?: {
    slug: string;
    headline: string;
    body: string;
    cta: string;
  };
}

/*
 * Timeless Satin copy comes from the Figma "Product Page / Timeless Satin" frame.
 * The Fit & sizing / Care / Shipping accordion bodies and all Double $ Tee PDP copy
 * are placeholders (not in the design) — replace with real product info.
 */
export const products: Product[] = [
  {
    slug: "timeless-satin",
    name: "Timeless Satin",
    price: 53,
    compareAt: 70,
    tag: "Outerwear",
    image: timelessSatin,
    alt: "Timeless Satin cropped zip hoodie with rhinestone sleeves",

    eyebrow: "Drop 01  ·  Outerwear",
    headline: "Built for the hours that count.",
    description:
      "A cropped black zip-up with a silk-lined hood that keeps your hair smooth and your silhouette sharp. A rhinestone logo lights up the back, and rhinestone lace frames the hood — loud without trying. Throw it on for the long days and the late nights. It was made to be seen.",
    color: "Black / Clear rhinestone",
    sizes: [{ label: "XS" }, { label: "S" }, { label: "M" }, { label: "L" }, { label: "XL", soldOut: true }],
    defaultSize: "S",
    gallery: [
      { image: campaign, alt: "Back view on model: rhinestone clock logo across the back", span: "full" },
      { image: timelessSatin, alt: "Timeless Satin on a hanger, front view", span: "half" },
      { image: satinHoodDetail, alt: "Close-up of the silk-lined hood and silver zip", span: "half" },
      { image: satinFrontModel, alt: "Front view on model with baggy denim", span: "full" },
    ],
    accordions: [
      {
        id: "details",
        title: "Details",
        open: true,
        lines: [
          "— Cropped, boxy silhouette",
          "— Full-length silver zip",
          "— Silk-lined hood — smooth hair protection",
          "— Rhinestone logo across the back",
          "— Rhinestone lace trim on the hood",
        ],
      },
      {
        id: "fit-sizing",
        title: "Fit & sizing",
        lines: ["— Cropped to sit at the waist", "— Boxy through the body; take your usual size", "— Size up for a looser fit"],
      },
      {
        id: "care",
        title: "Care",
        lines: ["— Cold hand wash, inside out", "— Do not tumble dry", "— Do not iron rhinestones"],
      },
      {
        id: "shipping",
        title: "Shipping & returns",
        lines: ["— Ships in protective packaging", "— Easy size exchanges"],
      },
    ],
    story: {
      label: "Timeless Satin — Drop 01",
      statement: "Every second should shine.",
      intro:
        "Time $pent is for people who treat every hour like it matters. Timeless Satin is our answer to the everyday layer — easy enough for the long days, sharp enough for the late nights, and detailed enough that people stop you to ask where it’s from.",
      features: [
        {
          title: "Silk-lined hood",
          body: "Smooth on your hair, soft on your skin. Protection that keeps your style intact — hood up or down.",
        },
        {
          title: "Rhinestone logo",
          body: "A statement across the back that catches every light in the room. Recognised even when you’re walking away.",
        },
        {
          title: "Rhinestone lace",
          body: "A line of shine framing your face. The detail that turns an easy zip-up into a statement piece.",
        },
        {
          title: "Cropped fit",
          body: "Sits right at the waist. Pairs clean with baggy denim, cargos or a slip skirt — no styling stress.",
        },
      ],
    },
    pairing: {
      slug: "double-tee",
      headline: "Layer it over the Double $ Tee.",
      body: "Oversized, black and loud in all the right places — the tee that sits under Timeless Satin like it was made for it. Because it was.",
      cta: "Preorder the tee — $35",
    },
  },
  {
    slug: "double-tee",
    name: "Double $ Tee",
    price: 35,
    compareAt: 45,
    tag: "Tees · Preorder",
    image: doubleTee,
    alt: "Black Double $ tee with pink dollar signs",

    // Placeholder copy — not part of the Figma design.
    eyebrow: "Drop 01  ·  Tees  ·  Preorder",
    headline: "Say it with two signs.",
    description:
      "An oversized heavyweight black tee with a double dollar print across the chest. Dropped shoulders, a boxy body and a print that reads from across the room. The base layer for everything in Drop 01.",
    color: "Black / Pink print",
    sizes: [{ label: "XS" }, { label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }],
    defaultSize: "M",
    gallery: [{ image: doubleTee, alt: "Double $ Tee, front view", span: "full" }],
    accordions: [
      {
        id: "details",
        title: "Details",
        open: true,
        lines: ["— Oversized, boxy fit", "— Dropped shoulders", "— Double $ chest print"],
      },
      {
        id: "fit-sizing",
        title: "Fit & sizing",
        lines: ["— Oversized by design; take your usual size", "— Size down for a closer fit"],
      },
      {
        id: "care",
        title: "Care",
        lines: ["— Machine wash cold, inside out", "— Do not iron the print"],
      },
      {
        id: "shipping",
        title: "Shipping & returns",
        lines: ["— Preorder: ships when the drop lands", "— Easy size exchanges"],
      },
    ],
    story: {
      label: "Double $ Tee — Drop 01",
      statement: "Loud on purpose.",
      intro:
        "Every drop needs a base layer. The Double $ Tee is ours — simple enough to wear every day, loud enough that nobody forgets what you had on.",
      features: [
        { title: "Oversized fit", body: "Boxy body and dropped shoulders for an easy, relaxed shape." },
        { title: "Double $ print", body: "Two signs, one message. Printed big across the chest." },
        { title: "Made to layer", body: "Sits clean under Timeless Satin or any zip-up." },
        { title: "Preorder", body: "Made in a limited run for Drop 01." },
      ],
    },
    pairing: {
      slug: "timeless-satin",
      headline: "Finish it with Timeless Satin.",
      body: "The cropped, silk-lined zip-up the tee was made to sit under.",
      cta: "Shop Timeless Satin — $53",
    },
  },
];

export const productHref = (slug: string) => `/products/${slug}/`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export { formatPrice } from "../lib/format";

export const savePercent = (p: Product) =>
  p.compareAt ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100) : 0;

/** Products featured on the home page, in display order. */
export const featuredProducts = products;
