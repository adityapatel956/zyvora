import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Atelier Nord" },
      { name: "description", content: "Browse the full Atelier Nord collection: knitwear, outerwear, tailoring, footwear, and accessories." },
      { property: "og:title", content: "Shop — Atelier Nord" },
      { property: "og:description", content: "Browse the full collection." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");

  const items = useMemo(() => {
    let list = cat === "All" ? products : products.filter(p => p.category === cat);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, sort]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-16">
      <div className="border-b border-border pb-10">
        <div className="eyebrow">Collection</div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">All pieces</h1>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "piece" : "pieces"} · Cut and sewn in small batches across Europe.
        </p>
      </div>

      <div className="sticky top-16 z-20 -mx-6 mt-0 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-background/90 px-6 py-4 backdrop-blur">
        <div className="flex flex-wrap gap-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 text-[12px] tracking-[0.16em] uppercase transition ${
                cat === c ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value as typeof sort)}
          className="border-b border-border bg-transparent py-1 text-[12px] tracking-[0.16em] uppercase focus:outline-none"
        >
          <option value="featured">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
        {items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
