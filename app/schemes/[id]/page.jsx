import { notFound } from "next/navigation";
import { getAllSchemes, getSchemeById } from "../../../lib/schemes";
import SchemeDetail from "../../../components/SchemeDetail";

export function generateStaticParams() {
  return getAllSchemes().map((s) => ({ id: s.id }));
}

export function generateMetadata({ params }) {
  const scheme = getSchemeById(params.id);
  if (!scheme) return { title: "Scheme not found — YojanaSathi" };
  return {
    title: `${scheme.nameEn} — YojanaSathi`,
    description: scheme.benefitTextEn,
  };
}

export default function SchemeDetailPage({ params }) {
  const scheme = getSchemeById(params.id);
  if (!scheme) notFound();
  return <SchemeDetail scheme={scheme} />;
}
