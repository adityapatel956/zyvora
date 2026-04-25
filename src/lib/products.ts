import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import p7 from "@/assets/p7.jpg";
import p8 from "@/assets/p8.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Knitwear" | "Trousers" | "Outerwear" | "Shirts" | "Accessories" | "Footwear" | "Dresses";
  color: string;
  image: string;
  description: string;
  sizes: string[];
};

export const products: Product[] = [
  { id: "cream-wool-sweater", name: "Cream Wool Sweater", price: 220, category: "Knitwear", color: "Cream", image: p1, sizes: ["XS","S","M","L"], description: "Oversized merino wool sweater knitted in Portugal. Heavyweight, drops just past the hip." },
  { id: "tailored-wool-trousers", name: "Tailored Wool Trousers", price: 295, category: "Trousers", color: "Black", image: p2, sizes: ["24","26","28","30","32"], description: "High-rise pleated trouser in Italian wool. Wide leg, ankle break." },
  { id: "camel-overcoat", name: "Camel Overcoat", price: 690, category: "Outerwear", color: "Camel", image: p3, sizes: ["XS","S","M","L","XL"], description: "Double-breasted longline coat in pure virgin wool. Dropped shoulder." },
  { id: "poplin-shirt", name: "Cotton Poplin Shirt", price: 165, category: "Shirts", color: "White", image: p4, sizes: ["XS","S","M","L","XL"], description: "Crisp organic cotton poplin with a relaxed cut and mother-of-pearl buttons." },
  { id: "leather-tote", name: "Soft Leather Tote", price: 380, category: "Accessories", color: "Cognac", image: p5, sizes: ["One"], description: "Vegetable-tanned Italian leather. Unlined, softens with use." },
  { id: "chelsea-boot", name: "Chelsea Boot", price: 420, category: "Footwear", color: "Black", image: p6, sizes: ["36","37","38","39","40","41"], description: "Hand-finished calfskin Chelsea boot on a leather sole. Made in Spain." },
  { id: "ribbed-scarf", name: "Ribbed Cashmere Scarf", price: 145, category: "Accessories", color: "Cream", image: p7, sizes: ["One"], description: "Brushed cashmere scarf with hand-knotted fringe." },
  { id: "linen-midi-dress", name: "Linen Midi Dress", price: 245, category: "Dresses", color: "Olive", image: p8, sizes: ["XS","S","M","L"], description: "Lightweight Belgian linen with patch pockets and shell buttons." },
];

export const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))] as const;
