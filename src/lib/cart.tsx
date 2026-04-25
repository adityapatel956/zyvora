import * as React from "react";
import { products, type Product } from "./products";

export type CartItem = { id: string; size: string; qty: number };

type CartCtx = {
  items: CartItem[];
  add: (id: string, size: string, qty?: number) => void;
  remove: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  detailed: { item: CartItem; product: Product }[];
};

const Ctx = React.createContext<CartCtx | null>(null);
const KEY = "atelier-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  React.useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const add = (id: string, size: string, qty = 1) =>
    setItems(prev => {
      const i = prev.findIndex(x => x.id === id && x.size === size);
      if (i >= 0) {
        const copy = [...prev]; copy[i] = { ...copy[i], qty: copy[i].qty + qty }; return copy;
      }
      return [...prev, { id, size, qty }];
    });

  const remove = (id: string, size: string) =>
    setItems(prev => prev.filter(x => !(x.id === id && x.size === size)));

  const setQty = (id: string, size: string, qty: number) =>
    setItems(prev => qty <= 0
      ? prev.filter(x => !(x.id === id && x.size === size))
      : prev.map(x => x.id === id && x.size === size ? { ...x, qty } : x));

  const clear = () => setItems([]);

  const detailed = items
    .map(item => {
      const product = products.find(p => p.id === item.id);
      return product ? { item, product } : null;
    })
    .filter((x): x is { item: CartItem; product: Product } => !!x);

  const count = items.reduce((s, x) => s + x.qty, 0);
  const subtotal = detailed.reduce((s, { item, product }) => s + item.qty * product.price, 0);

  return (
    <Ctx.Provider value={{ items, add, remove, setQty, clear, count, subtotal, detailed }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export const fmt = (n: number) => `$${n.toFixed(0)}`;
