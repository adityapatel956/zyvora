import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useCart, fmt } from "@/lib/cart";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find(p => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.product.name} — Atelier Nord` },
      { name: "description", content: loaderData.product.description },
      { property: "og:title", content: loaderData.product.name },
      { property: "og:description", content: loaderData.product.description },
      { property: "og:image", content: loaderData.product.image },
    ] : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Piece not found</h1>
      <Link to="/shop" className="mt-6 inline-block border-b border-foreground pb-1 text-sm tracking-wide">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [size, setSize] = useState<string | null>(null);
  const { add } = useCart();
  const navigate = useNavigate();
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAdd = () => {
    if (!size) return;
    add(product.id, size, 1);
    navigate({ to: "/cart" });
  };

  return (
    <div>
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-20 pt-10 md:grid-cols-2 md:gap-16 md:pt-16">
        <div className="aspect-[4/5] overflow-hidden bg-secondary">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" width={900} height={1100} />
        </div>
        <div className="flex flex-col justify-center md:py-12">
          <div className="eyebrow">{product.category}</div>
          <h1 className="mt-4 font-display text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-4 text-lg">{fmt(product.price)}</div>
          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-10">
            <div className="mb-3 flex items-center justify-between">
              <span className="eyebrow">Size</span>
              <button className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-12 border px-4 py-2 text-sm transition ${
                    size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!size}
            className="mt-10 w-full bg-foreground py-4 text-[13px] tracking-[0.22em] text-background transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            {size ? "ADD TO BAG" : "SELECT A SIZE"}
          </button>

          <div className="mt-10 space-y-3 border-t border-border pt-8 text-xs text-muted-foreground">
            <div className="flex justify-between"><span>Shipping</span><span>Free over $200</span></div>
            <div className="flex justify-between"><span>Returns</span><span>30-day, complimentary</span></div>
            <div className="flex justify-between"><span>Made in</span><span>Portugal</span></div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-6 pb-24">
          <div className="eyebrow">You may also like</div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
