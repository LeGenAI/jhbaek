import Image from 'next/image';
import { SiteLink } from '@/components/site-link';

export function PaperlaneBadge({ repo }: { repo?: string }) {
  if (!repo) return null;
  const base = `https://pragyaangaur.dev/Paperlane/lean/LeGenAI/${repo}`;

  return (
    <SiteLink href={`${base}.html`} className="source-link" title="Open the independent Lean build report">
      <Image unoptimized src={`${base}.svg`} width={143} height={20} alt={`Paperlane Lean build report for ${repo}`} />
    </SiteLink>
  );
}
