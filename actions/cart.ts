'use server';

import { cookies } from "next/headers";
import { getProductById } from "@/lib/products";

export type AddToCartResult = {
  success: boolean;
  newCount: number;
};

const CART_COOKIE_NAME = "cartCount";

function parseCartCount(rawValue: string | undefined) {
  const parsedValue = Number(rawValue ?? "0");

  if (Number.isNaN(parsedValue) || parsedValue < 0) {
    return 0;
  }

  return parsedValue;
}

export async function addToCart(productId: string): Promise<AddToCartResult> {
  const product = await getProductById(productId);

  if (!product) {
    return { success: false, newCount: 0 };
  }

  const cookieStore = await cookies();
  const currentCount = parseCartCount(
    cookieStore.get(CART_COOKIE_NAME)?.value,
  );
  const newCount = currentCount + 1;

  cookieStore.set(CART_COOKIE_NAME, String(newCount), {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return {
    success: true,
    newCount,
  };
}
