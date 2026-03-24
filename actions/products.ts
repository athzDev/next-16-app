'use server';

import { revalidatePath } from "next/cache";
import { addProductToStore } from "@/lib/products";

// Server Action: handles the mutation on the server, updates the mock store,
// and invalidates the cached /product page so the next render shows fresh data.
export async function addProduct(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const priceInput = String(formData.get("price") ?? "").trim();
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();

  if (!title || !priceInput || !shortDescription) {
    return;
  }

  const price = Number(priceInput);

  if (Number.isNaN(price) || price < 0) {
    return;
  }

  await addProductToStore({
    title,
    price,
    shortDescription,
  });

  revalidatePath("/product");
}
