import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "Track categories, amounts, and descriptions in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen min-w-0 flex-col">
          <SiteHeader />
          <main className="min-w-0 flex-1 px-4 pb-12 pt-6 sm:px-6 lg:px-8">
            <div className="mx-auto min-w-0 w-full max-w-6xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
