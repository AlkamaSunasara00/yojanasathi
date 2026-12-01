"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import MobileNav from "./MobileNav";

const NAV = [
  { href: "/", key: "navHome" },
  { href: "/check", key: "navCheck" },
  { href: "/schemes", key: "navSchemes" },
  { href: "/saved", key: "navSaved" },
  { href: "/how-it-works", key: "navHow" },
];

export default function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => { if (event.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", closeOnEscape); };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-indigo text-white border-b border-white/15">
      <div className="max-w-shell mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 h-14 md:h-16">
          <Link href="/" className="shrink-0" aria-label="YojanaSathi home">
            <span className="inline-flex items-center gap-2 font-display font-bold text-lg sm:text-2xl leading-none text-white">
              <span className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full border-2 border-haldi text-haldi" aria-hidden="true"><Check size={18} /></span>
              <span>YojanaSathi</span>
            </span>
            <span className="hidden xl:block text-xs text-white/75 mt-1">{t("tagline")}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`min-h-[48px] inline-flex items-center px-3 text-sm font-medium border-b-[3px] transition-colors ${pathname === item.href ? "border-haldi text-white" : "border-transparent text-white/85 hover:text-white hover:border-white/50"}`}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <Link
              href="/check"
              className="hidden lg:inline-flex items-center justify-center min-h-[48px] px-5 rounded-control bg-haldi text-indigo-deep text-sm font-semibold hover:brightness-95"
            >
              {t("navCheck")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? t("close") : t("menu")}
              className="lg:hidden inline-flex items-center justify-center min-h-[48px] min-w-[48px] rounded-control border border-white/40 text-white"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      {open && <MobileNav onClose={() => setOpen(false)} />}
    </header>
  );
}
