"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";

const NAV = [
  { href: "/", key: "navHome" },
  { href: "/check", key: "navCheck" },
  { href: "/schemes", key: "navSchemes" },
  { href: "/saved", key: "navSaved" },
  { href: "/how-it-works", key: "navHow" },
];

export default function MobileNav({ onClose }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  return (
    <nav className="mobile-sheet lg:hidden fixed inset-x-0 top-14 md:top-16 bottom-0 z-50 overflow-y-auto border-t border-white/15 bg-indigo-deep" aria-label="Mobile">
      <div className="px-4 py-5 flex flex-col gap-2">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            aria-current={pathname === item.href ? "page" : undefined}
            className={`flex items-center min-h-14 px-4 rounded-control text-lg transition-colors duration-150 border-b-2 ${pathname === item.href ? "border-haldi font-semibold text-white" : "border-transparent text-white/85 hover:bg-white/10"}`}
          >
            {t(item.key)}
          </Link>
        ))}
        <Link
          href="/check"
          onClick={onClose}
          className="mt-2 inline-flex items-center justify-center min-h-[48px] px-5 rounded-control bg-haldi text-indigo-deep text-base font-semibold"
        >
          {t("navCheck")}
        </Link>
      </div>
    </nav>
  );
}
