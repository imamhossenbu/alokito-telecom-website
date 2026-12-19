"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "features", label: "সুবিধা" },
  { id: "screens", label: "স্ক্রিনশট" },
  { id: "faq", label: "প্রশ্নোত্তর" },
  { id: "download", label: "ডাউনলোড" },
  { id: "help", label: "সাহায্য" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // On the home page sections are plain anchors (smooth-scrolled by Lenis);
  // on the legal pages they link back to the home page section.
  const onHome = usePathname() === "/";
  const to = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-4 px-5 md:h-[84px] md:px-8">
        <Link href={onHome ? "#top" : "/"} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo.png"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 rounded-xl bg-white object-contain md:h-11 md:w-11"
          />
          <span className="text-lg font-bold text-white md:text-xl">আলোকিত টেলিকম</span>
        </Link>

        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-6 text-[17px] md:flex lg:gap-8">
          {LINKS.map((l) => (
            <Link key={l.id} href={to(l.id)} className="text-slate-300 transition-colors hover:text-brand-soft">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href={to("download")}
          className="hidden rounded-full bg-brand px-5 py-3 font-bold text-brand-deep transition-transform hover:scale-[1.04] active:scale-[0.98] md:inline-flex"
        >
          ডাউনলোড
        </Link>

        <button
          type="button"
          aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-panel text-white md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="মোবাইল মেনু" className="min-h-0">
          <div className="flex flex-col gap-1 px-5 pb-5">
            {LINKS.map((l) => (
              <Link
                key={l.id}
                href={to(l.id)}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-lg text-slate-200 hover:bg-panel"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
