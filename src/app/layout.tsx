import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Architecture Studio CMS",
  description: "Comparative scale plate monograph and publishing CMS starter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-neutral-200">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight">architecture-studio-cms</Link>
            <nav className="flex gap-5 text-sm text-neutral-600">
              <Link href="/" className="hover:text-neutral-900">Scale Plate</Link>
              <Link href="/work" className="hover:text-neutral-900">Work</Link>
              <Link href="/cms" className="hover:text-neutral-900">Studio CMS</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
