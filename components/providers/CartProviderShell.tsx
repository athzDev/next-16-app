import { Suspense } from "react";
import { cookies } from "next/headers";
import Header from "@/components/Header";
import { CartProvider } from "@/components/providers/CartProvider";

type CartProviderShellProps = {
  children: React.ReactNode;
};

function getInitialCartCount(cookieValue: string | undefined) {
  const parsedValue = Number(cookieValue ?? "0");

  if (Number.isNaN(parsedValue) || parsedValue < 0) {
    return 0;
  }

  return parsedValue;
}

function AppChrome({
  children,
  initialCartCount,
}: {
  children: React.ReactNode;
  initialCartCount: number;
}) {
  return (
    <CartProvider initialCartCount={initialCartCount}>
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-8">
          {children}
        </main>
      </div>
    </CartProvider>
  );
}

async function CartProviderShellContent({ children }: CartProviderShellProps) {
  const cookieStore = await cookies();
  const initialCartCount = getInitialCartCount(
    cookieStore.get("cartCount")?.value,
  );

  return <AppChrome initialCartCount={initialCartCount}>{children}</AppChrome>;
}

// Server Component: the cookie read lives inside Suspense so the root layout
// can stream its static shell without blocking on runtime data.
export default function CartProviderShell({
  children,
}: CartProviderShellProps) {
  return (
    <Suspense fallback={<AppChrome initialCartCount={0}>{children}</AppChrome>}>
      <CartProviderShellContent>{children}</CartProviderShellContent>
    </Suspense>
  );
}
