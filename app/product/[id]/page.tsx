import { Suspense } from "react";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import ProductDetails from "@/components/ProductDetails";
import { getProductById } from "@/lib/products";

async function ProductDetailsContent({
  params,
}: {
  params: PageProps<"/product/[id]">["params"];
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <ProductDetails product={product} />

      <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Purchase panel
        </p>
        <p className="mt-4 text-3xl font-semibold text-slate-950">
          ${product.price.toFixed(2)}
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This button is a Client Component because it needs local state,
          context, and an optimistic update.
        </p>
        <div className="mt-6">
          <AddToCartButton productId={product.id} />
        </div>
      </aside>
    </div>
  );
}

// Server Component by default: the page renders a static shell immediately and
// defers the runtime params read to a suspended server child.
export default function ProductDetailsPage(
  props: PageProps<"/product/[id]">,
) {
  return (
    <Suspense
      fallback={
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
            <div className="mt-8 h-10 w-64 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="mt-3 h-4 w-5/6 animate-pulse rounded bg-slate-200" />
          </section>
          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-8 w-28 animate-pulse rounded bg-slate-200" />
            <div className="mt-8 h-12 w-full animate-pulse rounded bg-slate-200" />
          </aside>
        </div>
      }
    >
      <ProductDetailsContent params={props.params} />
    </Suspense>
  );
}
