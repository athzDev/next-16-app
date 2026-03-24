import Link from "next/link";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

// Server Component by default: this card is pure presentation with link-based
// navigation, so it does not need client-side JavaScript.
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          {product.id}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {product.title}
        </h2>
        <p className="text-sm leading-6 text-slate-600">
          {product.shortDescription}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-xl font-semibold text-slate-950">
          ${product.price.toFixed(2)}
        </p>
        <Link
          href={`/product/${product.id}`}
          className="inline-flex items-center rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
