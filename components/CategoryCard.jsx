"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function CategoryCard({ category }) {
  const { tc, lang } = useLanguage();
  const count = category.count;
  return (
    <Link
      href={`/schemes?category=${category.id}`}
      className="category-card group flex flex-col border-b-2 border-line pb-4 hover:border-indigo"
    >
      {category.image ? (
        <div className="relative mb-3 aspect-[16/9] overflow-hidden bg-paper">
          <Image src={category.image} alt={lang === "gu" ? category.descGu : category.descEn} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="category-photo object-cover" />
        </div>
      ) : null}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center justify-center w-9 h-9 text-indigo group-hover:bg-indigo group-hover:text-white transition-colors duration-150">
          <category.icon size={24} aria-hidden="true" />
        </span>
        <span className="text-sm text-ink-soft">
          {count} {lang === "gu" ? "યોજનાઓ" : "schemes"}
        </span>
      </div>
      <h3 className="font-display font-semibold text-xl text-ink mt-2">{tc(category.id)}</h3>
      <p className="text-base text-ink-soft mt-1">
        {lang === "gu" ? category.descGu : category.descEn}
      </p>
    </Link>
  );
}
