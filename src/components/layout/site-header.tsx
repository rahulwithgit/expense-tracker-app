"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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
      <header className="sticky top-0 z-40 min-w-0 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto flex h-auto min-w-0 max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:h-14 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="min-w-0 flex-1 break-words text-left text-lg font-bold leading-snug tracking-tight text-slate-900 no-underline transition hover:text-indigo-700 sm:flex-none"
          >
            Expense tracker
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="app-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <span className="leading-none" aria-hidden>
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </header>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px]"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        id="app-drawer"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(100%,20rem)] min-w-0 flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center border-b border-slate-200 px-4">
          <p className="text-sm font-semibold text-slate-900">Menu</p>
        </div>
        <nav className="flex min-w-0 flex-col gap-1 overflow-y-auto p-3" aria-label="Main">
          <Link
            href="/profile"
            onClick={() => setOpen(false)}
            className="break-words rounded-xl px-3 py-3 text-sm font-medium text-slate-800 no-underline transition hover:bg-slate-100"
          >
            Profile
          </Link>
          <Link
            href="/monthly"
            onClick={() => setOpen(false)}
            className="break-words rounded-xl px-3 py-3 text-sm font-medium text-slate-800 no-underline transition hover:bg-slate-100"
          >
            Monthly expense
          </Link>
        </nav>
      </aside>
    </>
  );
}
