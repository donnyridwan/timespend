import type { ImageMetadata } from "astro";
import timelessSatin from "../assets/timeless-satin.png";
import doubleTee from "../assets/double-tee.png";

export interface Product {
  id: string;
  name: string;
  href: string;
  price: string;
  compareAt?: string;
  tag: string;
  image: ImageMetadata;
  alt: string;
}

export const featuredProducts: Product[] = [
  {
    id: "timeless-satin",
    name: "Timeless Satin",
    href: "#timeless-satin",
    price: "$53.00",
    compareAt: "$70.00",
    tag: "Outerwear",
    image: timelessSatin,
    alt: "Timeless Satin cropped zip hoodie with rhinestone sleeves",
  },
  {
    id: "double-tee",
    name: "Double $ Tee",
    href: "#double-tee",
    price: "$35.00",
    compareAt: "$45.00",
    tag: "Tees · Preorder",
    image: doubleTee,
    alt: "Black Double $ tee with pink dollar signs",
  },
];
