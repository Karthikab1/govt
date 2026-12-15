import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SchemeSathi | Your Companion for Government Schemes & Welfare",
  description: "Discover eligible Indian central and state government schemes, check eligibility, calculate benefits, and access application guides.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased bg-slate-50 text-slate-900 selection:bg-amber-100 selection:text-amber-900">
        {children}
      </body>
    </html>
  );
}
