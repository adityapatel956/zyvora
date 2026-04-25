import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart, fmt } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Atelier Nord" }] }),
  component: Checkout,
});

function Checkout() {
  const { detailed, subtotal, clear, count } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 12;
  const total = subtotal + shipping;

  if (count === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-32 text-center">
        <h1 className="font-display text-4xl">Your bag is empty.</h1>
        <Link to="/shop" className="mt-6 inline-block border-b border-foreground pb-1 text-sm tracking-wide">Browse the collection</Link>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      clear();
      navigate({ to: "/order-confirmed" });
    }, 900);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="eyebrow">Checkout</div>
      <h1 className="mt-3 font-display text-5xl">Almost there.</h1>

      <form onSubmit={onSubmit} className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
        <div className="space-y-10">
          <Section title="Contact">
            <Field label="Email" type="email" name="email" required />
          </Section>

          <Section title="Shipping address">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="First name" name="firstName" required />
              <Field label="Last name" name="lastName" required />
            </div>
            <Field label="Address" name="address" required />
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="City" name="city" required />
              <Field label="Postal code" name="zip" required />
              <Field label="Country" name="country" required />
            </div>
          </Section>

          <Section title="Payment">
            <Field label="Card number" name="card" placeholder="4242 4242 4242 4242" required />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Expiry" name="exp" placeholder="MM / YY" required />
              <Field label="CVC" name="cvc" placeholder="123" required />
            </div>
            <p className="text-xs text-muted-foreground">Demo checkout — no real charges are processed.</p>
          </Section>
        </div>

        <aside className="h-fit border border-border bg-secondary/40 p-8">
          <div className="eyebrow">Order</div>
          <ul className="mt-5 space-y-4">
            {detailed.map(({ item, product }) => (
              <li key={`${item.id}-${item.size}`} className="flex gap-4 text-sm">
                <img src={product.image} alt="" className="h-16 w-14 object-cover" />
                <div className="flex-1">
                  <div>{product.name}</div>
                  <div className="text-xs text-muted-foreground">Size {item.size} · Qty {item.qty}</div>
                </div>
                <div>{fmt(product.price * item.qty)}</div>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{fmt(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : fmt(shipping)}</dd></div>
            <div className="mt-2 flex justify-between border-t border-border pt-2 text-base">
              <dt>Total</dt><dd>{fmt(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={submitting}
            className="mt-8 w-full bg-foreground py-4 text-[13px] tracking-[0.22em] text-background transition hover:bg-accent disabled:opacity-50"
          >
            {submitting ? "PLACING ORDER…" : "PLACE ORDER"}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="eyebrow block">{label}</span>
      <input
        {...rest}
        className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}
