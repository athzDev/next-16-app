'use client';

import type { ReactNode } from "react";
import { CartProviderInner } from "@/context/CartContext";

type CartProviderProps = {
  children: ReactNode;
  initialCartCount: number;
};

// Client Component: the provider wraps the app from a server layout while
// keeping context creation inside a client-only file.
export function CartProvider({
  children,
  initialCartCount,
}: CartProviderProps) {
  return (
    <CartProviderInner initialCartCount={initialCartCount}>
      {children}
    </CartProviderInner>
  );
}
