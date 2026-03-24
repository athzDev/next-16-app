'use client';

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type CartContextValue = {
  cartCount: number;
  setCartCount: (value: number) => void;
  incrementCartCount: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

type CartProviderInnerProps = {
  children: ReactNode;
  initialCartCount: number;
};

// Client Component file: React context must live in a client boundary because
// it uses createContext and stateful hooks.
export function CartProviderInner({
  children,
  initialCartCount,
}: CartProviderInnerProps) {
  const [cartCount, setCartCount] = useState(initialCartCount);

  const value: CartContextValue = {
    cartCount,
    setCartCount,
    incrementCartCount: () => setCartCount((currentCount) => currentCount + 1),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
