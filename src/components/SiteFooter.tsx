import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="font-display text-2xl">Atelier Nord</div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Slow-made wardrobe essentials, considered for a lifetime of wear.
            </p>
          </div>
          <FCol title="Shop" links={[["Women","/shop"],["Men","/shop"],["Accessories","/shop"],["New Arrivals","/shop"]]} />
          <FCol title="Studio" links={[["Journal","/about"],["About","/about"],["Sustainability","/about"],["Stockists","/about"]]} />
          <div>
            <div className="eyebrow">Newsletter</div>
            <form className="mt-3 flex border-b border-foreground/40" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
              />
              <button className="text-sm tracking-wide hover:text-accent">→</button>
            </form>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} Atelier Nord. All rights reserved.</div>
          <div>Crafted in Copenhagen.</div>
        </div>
      </div>
    </footer>
  );
}

function FCol({ title, links }: { title: string; links: [string,string][] }) {
  return (
    <div>
      <div className="eyebrow">{title}</div>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map(([l, h]) => (
          <li key={l}><Link to={h} className="hover:text-accent">{l}</Link></li>
        ))}
      </ul>
    </div>
  );
}
