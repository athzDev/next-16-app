import { cacheLife } from "next/cache";

export type Product = {
  id: string;
  title: string;
  price: number;
  shortDescription: string;
  description: string;
  highlights: string[];
};

const products: Product[] = [
  {
    id: "starter-kit",
    title: "Starter Kit",
    price: 29,
    shortDescription: "A small bundle for learning product page patterns.",
    description:
      "The Starter Kit is a simple mock product that helps demonstrate server-rendered product details and a client-side add-to-cart action.",
    highlights: [
      "Great for App Router demos",
      "Small enough to read end to end",
      "Perfect for testing optimistic UI",
    ],
  },
  {
    id: "focus-desk",
    title: "Focus Desk",
    price: 149,
    shortDescription: "A clean workspace upgrade for deep work sessions.",
    description:
      "Focus Desk is a mock premium item with a richer description so the detail page can feel more realistic without adding backend complexity.",
    highlights: [
      "Minimal footprint",
      "Built for long study sessions",
      "Pairs nicely with TypeScript and coffee",
    ],
  },
  {
    id: "travel-bottle",
    title: "Travel Bottle",
    price: 18,
    shortDescription: "A lightweight bottle for coding on the move.",
    description:
      "Travel Bottle rounds out the catalog with a low-cost accessory and shows that the same server-first page structure works for different product types.",
    highlights: [
      "Compact and lightweight",
      "Easy demo pricing",
      "Helpful for reusable card layouts",
    ],
  },
];

type NewProductInput = {
  title: string;
  price: number;
  shortDescription: string;
};

// Cached server helper: Next.js 16 caches this function result until the page
// is revalidated, which keeps the demo focused on server-side data flow.
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");

  return products;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}

// Demo-only mutable mock store. This is intentionally in-memory, so data resets
// when the server restarts and is not suitable for multi-instance production use.
export async function addProductToStore({
  title,
  price,
  shortDescription,
}: NewProductInput): Promise<Product> {
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const newProduct: Product = {
    id: `${id}-${products.length + 1}`,
    title,
    price,
    shortDescription,
    description: `${title} was created from a Server Action and appears after /product is revalidated.`,
    highlights: [
      "Created from a server form submission",
      "Stored in a demo in-memory array",
      "Visible after revalidatePath('/product')",
    ],
  };

  products.unshift(newProduct);

  return newProduct;
}
