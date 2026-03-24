'use client';

import Link from "next/link";
import { useCart } from "@/context/CartContext";

// Client Component: the header consumes cart context so the count updates
// immediately after optimistic cart changes.
export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
            Mini Commerce Lab
          </Link>
          <nav className="flex items-center gap-4 text-sm text-slate-600">
            <Link href="/" className="transition hover:text-slate-950">
              Home
            </Link>
            <Link href="/product" className="transition hover:text-slate-950">
              Products
            </Link>
          </nav>
        </div>

        <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
          Cart: <span className="font-semibold text-slate-950">{cartCount}</span>
        </div>
      </div>
    </header>
  );
}
