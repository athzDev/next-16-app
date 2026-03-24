'use client';

import { useTransition } from "react";
import { addToCart } from "@/actions/cart";
import { useCart } from "@/context/CartContext";

type AddToCartButtonProps = {
  productId: string;
};

// Client Component: this button needs event handlers, context access, and an
// optimistic UI update while the Server Action runs.
export default function AddToCartButton({
  productId,
}: AddToCartButtonProps) {
  const { cartCount, incrementCartCount, setCartCount } = useCart();
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = () => {
    const previousCount = cartCount;

    incrementCartCount();

    startTransition(async () => {
      try {
        const result = await addToCart(productId);

        if (!result.success) {
          setCartCount(previousCount);
          return;
        }

        setCartCount(result.newCount);
      } catch {
        setCartCount(previousCount);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={isPending}
      className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-400"
    >
      {isPending ? "Adding..." : "Add to cart"}
    </button>
  );
}
