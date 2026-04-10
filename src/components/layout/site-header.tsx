"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function IconWallet({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h3v-4Z" />
    </svg>
  );
}

function IconUser({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 min-w-0 border-b border-white/40 bg-white/75 shadow-[0_1px_0_0_rgba(15,23,42,0.06)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/65">
        <div className="mx-auto flex h-16 min-w-0 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/35 ring-2 ring-white/60">
              <IconWallet className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <Link
                href="/"
                className="block truncate text-base font-bold tracking-tight text-slate-900 no-underline transition hover:text-indigo-700 sm:text-lg"
              >
                Expense tracker
              </Link>
              <p className="hidden text-xs text-slate-500 sm:block">
                Spend smarter · track in ₹
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="app-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="group relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/90 bg-white/90 text-slate-800 shadow-md shadow-slate-900/5 ring-1 ring-slate-900/5 transition hover:border-indigo-200 hover:bg-indigo-50/80 hover:text-indigo-800 hover:shadow-lg hover:shadow-indigo-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3.5 w-5" aria-hidden>
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                    open ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                    open ? "-translate-y-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          className="absolute inset-0 h-full w-full cursor-default bg-transparent"
          onClick={() => setOpen(false)}
        />
      </div>

      <aside
        id="app-drawer"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(100%,22rem)] min-w-0 flex-col border-l border-white/20 bg-white/95 shadow-2xl shadow-indigo-950/10 backdrop-blur-xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Navigate
            </p>
            <p className="text-sm font-semibold text-slate-900">Quick links</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close"
          >
            <span className="text-lg leading-none">✕</span>
          </button>
        </div>
        <nav className="flex min-w-0 flex-col gap-2 overflow-y-auto p-4" aria-label="Main">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-2xl border border-transparent bg-slate-50/80 px-4 py-3.5 text-sm font-semibold text-slate-800 no-underline shadow-sm transition hover:border-indigo-200 hover:bg-white hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/80 transition group-hover:ring-indigo-200">
              <IconWallet className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block">Dashboard</span>
              <span className="mt-0.5 block text-xs font-normal text-slate-500">
                Overview & charts
              </span>
            </span>
          </Link>
          <Link
            href="/profile"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-2xl border border-transparent bg-slate-50/80 px-4 py-3.5 text-sm font-semibold text-slate-800 no-underline shadow-sm transition hover:border-indigo-200 hover:bg-white hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm ring-1 ring-slate-200/80 transition group-hover:ring-violet-200">
              <IconUser className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block">Profile</span>
              <span className="mt-0.5 block text-xs font-normal text-slate-500">
                Your details
              </span>
            </span>
          </Link>
          <Link
            href="/monthly"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-2xl border border-transparent bg-slate-50/80 px-4 py-3.5 text-sm font-semibold text-slate-800 no-underline shadow-sm transition hover:border-indigo-200 hover:bg-white hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-fuchsia-600 shadow-sm ring-1 ring-slate-200/80 transition group-hover:ring-fuchsia-200">
              <IconCalendar className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block">Monthly expense</span>
              <span className="mt-0.5 block text-xs font-normal text-slate-500">
                Filter by month
              </span>
            </span>
          </Link>
        </nav>
        <div className="mt-auto border-t border-slate-100 p-4">
          <p className="text-center text-[11px] text-slate-400">
            Built with Next.js · INR · server actions
          </p>
        </div>
      </aside>
    </>
  );
}
