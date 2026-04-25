import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Atelier Nord" },
      { name: "description", content: "A small studio in Copenhagen making considered, slow-produced wardrobe essentials." },
      { property: "og:title", content: "About Atelier Nord" },
      { property: "og:description", content: "A small studio making considered wardrobe essentials." },
      { property: "og:image", content: hero },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <div className="eyebrow">Studio</div>
        <h1 className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
          We make slowly, so you wear it longer.
        </h1>
        <p className="mt-8 text-[15px] leading-relaxed text-muted-foreground">
          Atelier Nord is a small Copenhagen studio of seven. Every garment
          is drawn, fit, and produced in collaboration with family-run mills
          across Portugal and Italy. We release two collections a year, in
          quantities small enough to know each piece by name.
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-24">
        <div className="aspect-[16/9] overflow-hidden bg-secondary">
          <img src={hero} alt="Studio" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-16 px-6 pb-32 md:grid-cols-3">
        {[
          { t: "Materials", d: "Only natural fibres — wool, cotton, linen, leather. Traceable from spinner to seam." },
          { t: "Production", d: "Family ateliers in Porto and Biella. Fair wages and small batch runs are non-negotiable." },
          { t: "Longevity", d: "Free repairs for the lifetime of the garment. We design pieces to outlast the trend cycle." },
        ].map(b => (
          <div key={b.t}>
            <div className="eyebrow">{b.t}</div>
            <p className="mt-4 text-[15px] leading-relaxed">{b.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
