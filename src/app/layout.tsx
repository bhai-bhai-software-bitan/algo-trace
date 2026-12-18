import SaveLoad from "@/components/SaveLoad";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "AlgoTrace",
  description:
    "Static step-by-step visualizer for NeetCode 150 algorithm solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-950 font-sans text-slate-100">
        <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 md:min-h-14 md:px-8">
            <Link
              href="/"
              className="mr-auto text-sm font-black tracking-tight text-slate-100"
            >
              AlgoTrace
            </Link>
            <nav
              className="flex items-center gap-1 text-slate-200"
              aria-label="Primary"
            >
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold"
              >
                Journey
              </Link>
              <Link
                href="/guide/"
                className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold"
              >
                Knowledge
              </Link>
              <Link
                href="/#library"
                className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold"
              >
                Library
              </Link>
              <Link
                href="/trace/"
                className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold"
              >
                Trace
              </Link>
              <SaveLoad />
            </nav>
          </div>
        </header>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
