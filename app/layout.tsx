import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CartProviderShell from "@/components/providers/CartProviderShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Commerce Lab",
  description: "A small Next.js 16 learning project for server and client boundaries.",
};

// Server Component: the root layout reads the cookie on the server and passes
// the initial cart state into a separate client provider.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-950">
        <CartProviderShell>{children}</CartProviderShell>
      </body>
    </html>
  );
}
