import type { PublicationRanking } from "@/content/publications";

interface Props {
  rankings?: PublicationRanking[];
}

export default function PublicationRankings({ rankings }: Props) {
  if (!rankings?.length) return null;

  return (
    <span className="inline-flex flex-wrap items-center gap-3 not-italic">
      {rankings.map((ranking) => (
        <span
          key={ranking.label}
          title={ranking.description}
          className="text-[13px] text-text-tertiary"
        >
          {ranking.label}
        </span>
      ))}
    </span>
  );
}
