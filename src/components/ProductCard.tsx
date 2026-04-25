import { Link } from "@tanstack/react-router";
import { fmt } from "@/lib/cart";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group block"
    >
      <div className="aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={900}
          height={1100}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] tracking-wide">{product.name}</div>
          <div className="mt-1 text-xs text-muted-foreground">{product.color}</div>
        </div>
        <div className="text-[13px]">{fmt(product.price)}</div>
      </div>
    </Link>
  );
}
