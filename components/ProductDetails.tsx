import Link from "next/link";
import type { Product } from "@/lib/products";

type ProductDetailsProps = {
  product: Product;
};

// Server Component by default: product content is rendered from server-fetched
// data and stays separate from the interactive add-to-cart button.
export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Link
        href="/product"
        className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
      >
        Back to all products
      </Link>

      <div className="mt-6 space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Product details
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
            {product.title}
          </h1>
        </div>

        <p className="max-w-2xl text-base leading-7 text-slate-600">
          {product.description}
        </p>

        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Why it exists in this demo
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-slate-900" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
