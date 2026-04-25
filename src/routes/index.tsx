import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Atelier Nord — Autumn Collection" },
      { name: "description", content: "Discover the new autumn collection: tailored wool, soft knitwear, and considered accessories." },
      { property: "og:title", content: "Atelier Nord — Autumn Collection" },
      { property: "og:description", content: "Discover the new autumn collection." },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.slice(0, 4);
  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="grid min-h-[88vh] md:grid-cols-12">
          <div className="order-2 flex flex-col justify-end px-6 pb-12 md:order-1 md:col-span-5 md:px-16 md:pb-20">
            <div className="eyebrow fade-up">Collection 04 — Autumn</div>
            <h1 className="fade-up mt-6 font-display text-5xl leading-[1.02] md:text-7xl">
              The quiet weight of&nbsp;wool.
            </h1>
            <p className="fade-up mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              A study in proportion, fibre and restraint. Garments cut from
              Italian and Portuguese mills, made in small runs to last a lifetime.
            </p>
            <div className="fade-up mt-10 flex items-center gap-6">
              <Link to="/shop" className="bg-foreground px-8 py-3 text-[13px] tracking-[0.18em] text-background hover:bg-accent">
                SHOP COLLECTION
              </Link>
              <Link to="/about" className="border-b border-foreground pb-1 text-[13px] tracking-[0.18em] hover:text-accent">
                THE STUDIO
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2 md:col-span-7">
            <img
              src={hero}
              alt="Model wearing camel overcoat from autumn collection"
              width={1600}
              height={1200}
              className="h-full max-h-[88vh] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="overflow-hidden border-y border-border py-5">
        <div className="marquee-track flex w-max gap-16 whitespace-nowrap font-display text-2xl">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Made in Portugal", "·", "Vegetable-tanned leather", "·", "Italian wool", "·", "Small-run production", "·", "Free shipping over $200", "·"]
              .map((t, i) => <span key={`${k}-${i}`}>{t}</span>)
          )}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="flex items-end justify-between">
          <div>
            <div className="eyebrow">Featured</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Selected pieces</h2>
          </div>
          <Link to="/shop" className="hidden text-[13px] tracking-[0.18em] hover:text-accent md:block">
            VIEW ALL →
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Editorial split */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-24 md:grid-cols-2 md:gap-20">
        <div className="aspect-[4/5] overflow-hidden bg-secondary">
          <img src={products[2].image} alt="Camel overcoat" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <div className="eyebrow">Materials</div>
          <h3 className="mt-4 font-display text-4xl md:text-5xl">A coat for ten winters.</h3>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Spun from a 720gsm virgin wool in Biella, our overcoat is built on
            full canvas and finished by hand. Heavy enough to hold its line,
            soft enough to wear close.
          </p>
          <div className="mt-8">
            <Link to="/product/$id" params={{ id: "camel-overcoat" }} className="border-b border-foreground pb-1 text-[13px] tracking-[0.18em] hover:text-accent">
              DISCOVER THE OVERCOAT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
