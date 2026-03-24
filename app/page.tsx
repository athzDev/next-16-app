import Link from "next/link";

// Server Component by default: this page is static marketing/navigation UI.
export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-600">
          Next.js 16 learning project
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Learn Server Components, Server Actions, and optimistic cart updates.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          This demo keeps pages on the server by default and moves only the cart
          interaction to client components.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/product"
          className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Browse products
        </Link>
        <Link
          href="/product/starter-kit"
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Open a sample product
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          "Server-first pages",
          "Client cart context",
          "Cookie-backed Server Action",
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
              Focus
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
