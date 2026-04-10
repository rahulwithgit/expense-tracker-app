import type { Metadata } from "next";
import { PageBackground } from "@/components/layout/page-background";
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
        <PageBackground />
        <div className="relative z-0 flex min-h-screen min-w-0 flex-col">
          <SiteHeader />
          <main className="relative z-0 min-w-0 flex-1 px-4 pb-14 pt-8 sm:px-6 lg:px-8">
            <div className="mx-auto min-w-0 w-full max-w-6xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
