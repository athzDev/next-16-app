import { addProduct } from "@/actions/products";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

// Server Component by default: this page renders cached server data and posts a
// plain HTML form to a Server Action for mutation.
export default async function ProductListingPage() {
  const products = await getProducts();

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Product listing
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Cached products fetched in a Server Component
        </h1>
        <p className="max-w-2xl text-slate-600">
          This page uses a cached server helper for the list and a Server Action
          to add a product, then refreshes the route with revalidation.
        </p>
      </div>

      <form
        action={addProduct}
        className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[2fr_1fr_2fr_auto]"
      >
        <input
          type="text"
          name="title"
          placeholder="New product title"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-950"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          min="0"
          step="0.01"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-950"
          required
        />
        <input
          type="text"
          name="shortDescription"
          placeholder="Short description"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-950"
          required
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Add product
        </button>
      </form>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
