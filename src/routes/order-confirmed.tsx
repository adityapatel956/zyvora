import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/order-confirmed")({
  head: () => ({ meta: [{ title: "Order confirmed — Atelier Nord" }] }),
  component: () => (
    <div className="mx-auto max-w-md px-6 py-32 text-center">
      <div className="eyebrow">Thank you</div>
      <h1 className="mt-4 font-display text-5xl">Your order is in.</h1>
      <p className="mt-6 text-sm text-muted-foreground">
        A confirmation has been sent to your inbox. Each piece is checked,
        wrapped, and shipped from our atelier within 48 hours.
      </p>
      <Link to="/shop" className="mt-10 inline-block bg-foreground px-8 py-3 text-[13px] tracking-[0.22em] text-background hover:bg-accent">
        CONTINUE SHOPPING
      </Link>
    </div>
  ),
});
