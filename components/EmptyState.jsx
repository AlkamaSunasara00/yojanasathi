import Link from "next/link";

export default function EmptyState({ title, body, actionLabel, actionHref }) {
  return (
    <div className="relative overflow-hidden rounded-card border border-line bg-paper p-8 text-left">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-indigo" aria-hidden="true" />
      <div className="pl-2">
      <h2 className="font-display font-semibold text-2xl text-ink">{title}</h2>
      {body ? <p className="text-base text-ink-soft mt-2">{body}</p> : null}
      {actionHref ? (
        <Link
          href={actionHref}
          className="mt-5 inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg bg-leaf text-card text-base font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {actionLabel}
        </Link>
      ) : null}
      </div>
    </div>
  );
}
