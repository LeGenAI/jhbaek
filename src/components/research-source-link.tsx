import { SiteLink } from '@/components/site-link';
import { nearMdsPaper } from '@/data/publications';

const sourceBadges: Record<string, { source: string; detail: string }> = {
  [nearMdsPaper.links.arxiv]: { source: 'arXiv', detail: '2611.39596v1' },
  [nearMdsPaper.links.proofs]: { source: 'Lean 4', detail: 'Proofs & certificate' },
  [nearMdsPaper.links.plainLanguage]: { source: 'Gist.Science', detail: 'AI-generated explanation' },
};

export function ResearchSourceLink({ href, label }: { href: string; label: string }) {
  const badge = sourceBadges[href];
  if (!badge) return <SiteLink href={href} className="source-link">{label}</SiteLink>;

  return (
    <SiteLink href={href} className="research-source-badge" title={label}>
      <span className="flex overflow-hidden rounded-[3px] text-xs leading-5">
        <span className="bg-[#2c4238] px-2 font-semibold text-white">{badge.source}</span>
        <span className="bg-[#e0e9e1] px-2 text-[#223e30]">{badge.detail}</span>
      </span>
    </SiteLink>
  );
}
