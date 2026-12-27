import Image from "next/image";
import Link from "next/link";
import {
  formatFeatureDate,
  specialtyLabels,
  type Writer,
} from "@/lib/writers";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function WriterCard({ writer }: { writer: Writer }) {
  const comingSoon = writer.status === "coming-soon";
  return (
    <article className="flex flex-col rounded-[1.75rem] border border-black/5 bg-white/80 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        {writer.photo ? (
          <Image
            src={writer.photo}
            alt={writer.name}
            width={112}
            height={112}
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d5b57a] bg-[#f8efdf] text-base font-bold tracking-[0.08em] text-[#7e5a1f]"
          >
            {initials(writer.name)}
          </span>
        )}
        <span className="rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-steel">
          {comingSoon
            ? `Feature · ${formatFeatureDate(writer.featureDate)}`
            : "Featured writer"}
        </span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-ink">
        {writer.name}
      </h3>
      <p className="mt-2 text-base leading-7 text-steel">{writer.descriptor}</p>
      <p className="mt-3 text-sm font-medium text-steel">{writer.region}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {writer.specialties.map((specialty) => (
          <li
            key={specialty}
            className="rounded-full bg-[#ece9e1] px-3 py-1 text-xs font-semibold text-ink"
          >
            {specialtyLabels[specialty]}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
        <Link
          href={`/writers/${writer.slug}`}
          className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
        >
          {comingSoon ? "Feature coming soon" : "Read the feature"}
        </Link>
        <a
          href={writer.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition hover:decoration-[#c08c2e]"
        >
          {writer.siteLabel} ↗
        </a>
      </div>
    </article>
  );
}
