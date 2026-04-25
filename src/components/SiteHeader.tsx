import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const nav = [
    { to: "/shop", label: "Shop" },
    { to: "/shop", label: "New", search: { category: "All" as string } },
    { to: "/about", label: "Journal" },
    { to: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        <button className="md:hidden" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>

        <nav className="hidden gap-8 md:flex">
          <Link to="/shop" className="text-[13px] tracking-wide hover:text-accent">Shop</Link>
          <Link to="/about" className="text-[13px] tracking-wide hover:text-accent">Journal</Link>
          <Link to="/about" className="text-[13px] tracking-wide hover:text-accent">About</Link>
        </nav>

        <Link to="/" className="font-display text-2xl tracking-tight">
          Atelier&nbsp;Nord
        </Link>

        <div className="flex items-center gap-5">
          <button aria-label="Search" className="hidden md:block hover:text-accent" onClick={() => navigate({ to: "/shop" })}>
            <Search className="h-[18px] w-[18px]" />
          </button>
          <Link to="/cart" className="relative hover:text-accent" aria-label="Cart">
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col px-6 py-4">
            {nav.map(n => (
              <Link key={n.label} to={n.to} className="py-2 text-sm" onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
