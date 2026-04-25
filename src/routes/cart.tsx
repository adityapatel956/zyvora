import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart, fmt } from "@/lib/cart";
import { Minus, Plus, X } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Bag — Atelier Nord" }] }),
  component: Cart,
});

function Cart() {
  const { detailed, setQty, remove, subtotal, count } = useCart();
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 12;
  const total = subtotal + shipping;

  if (count === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-32 text-center">
        <div className="eyebrow">Your bag</div>
        <h1 className="mt-4 font-display text-5xl">It's empty.</h1>
        <p className="mt-4 text-sm text-muted-foreground">No pieces yet — explore the collection to begin.</p>
        <Link to="/shop" className="mt-10 inline-block bg-foreground px-8 py-3 text-[13px] tracking-[0.22em] text-background hover:bg-accent">
          SHOP NOW
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="eyebrow">Your bag</div>
      <h1 className="mt-3 font-display text-5xl">{count} {count === 1 ? "piece" : "pieces"}</h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-border border-y border-border">
          {detailed.map(({ item, product }) => (
            <li key={`${item.id}-${item.size}`} className="grid grid-cols-[100px_1fr_auto] gap-6 py-6">
              <Link to="/product/$id" params={{ id: product.id }}>
                <img src={product.image} alt={product.name} className="aspect-[4/5] w-full object-cover" />
              </Link>
              <div>
                <Link to="/product/$id" params={{ id: product.id }} className="text-sm hover:text-accent">
                  {product.name}
                </Link>
                <div className="mt-1 text-xs text-muted-foreground">{product.color} · Size {item.size}</div>
                <div className="mt-4 flex items-center gap-3">
                  <button onClick={() => setQty(item.id, item.size, item.qty - 1)} className="grid h-7 w-7 place-items-center border border-border hover:border-foreground">
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-6 text-center text-sm">{item.qty}</span>
                  <button onClick={() => setQty(item.id, item.size, item.qty + 1)} className="grid h-7 w-7 place-items-center border border-border hover:border-foreground">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => remove(item.id, item.size)} aria-label="Remove" className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
                <div className="text-sm">{fmt(product.price * item.qty)}</div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-border bg-secondary/40 p-8">
          <div className="eyebrow">Summary</div>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{fmt(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : fmt(shipping)}</dd></div>
            <div className="mt-3 flex justify-between border-t border-border pt-3 text-base">
              <dt>Total</dt><dd>{fmt(total)}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="mt-8 block bg-foreground py-4 text-center text-[13px] tracking-[0.22em] text-background hover:bg-accent">
            CHECKOUT
          </Link>
          <Link to="/shop" className="mt-4 block text-center text-xs tracking-[0.16em] uppercase text-muted-foreground hover:text-foreground">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
