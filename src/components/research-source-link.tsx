import { SiteLink } from '@/components/site-link';

const sourceNames: Record<string, string> = {
  'github.com': 'GitHub',
  'zenodo.org': 'Zenodo',
  'openreview.net': 'OpenReview',
  'huggingface.co': 'Hugging Face',
  'dcollection.sogang.ac.kr': 'Sogang',
  'imds.sogang.ac.kr': 'Sogang',
};

function sourceBadge(href: string, label: string) {
  if (href.startsWith('/') && href.endsWith('.txt')) return { source: 'Text', detail: label };
  if (!href.startsWith('https://')) return;
  const { hostname, pathname } = new URL(href);
  if (hostname === 'arxiv.org' && pathname.startsWith('/abs/')) {
    return { source: 'arXiv', detail: pathname.slice(5) };
  }
  if (hostname === 'doi.org') {
    if (pathname.startsWith('/10.5281/zenodo.')) return { source: 'Zenodo', detail: pathname.split('.').at(-1) };
    return { source: 'DOI', detail: pathname.slice(1) };
  }
  if (hostname === 'gist.science') return { source: 'Gist.Science', detail: 'AI-generated explanation' };
  if (hostname === 'github.com' && label === 'Lean proofs and certificate') return { source: 'Lean 4', detail: 'Proofs & certificate' };
  const source = sourceNames[hostname];
  if (source) return { source, detail: source === label ? 'Manuscript' : label };
}

export function ResearchSourceLink({ href, label }: { href: string; label: string }) {
  const badge = sourceBadge(href, label);
  if (!badge) return <SiteLink href={href} className="source-link">{label}</SiteLink>;

  return (
    <SiteLink href={href} className="research-source-badge" title={label} aria-label={badge.detail === label ? `${badge.source} · ${label}` : `${label} · ${badge.source} ${badge.detail}`}>
      <span className="flex max-w-full overflow-hidden rounded-[3px] text-xs leading-5">
        <span className="shrink-0 bg-[#2c4238] px-2 font-semibold text-white">{badge.source}</span>
        <span className="min-w-0 bg-[#e0e9e1] px-2 text-[#223e30] [overflow-wrap:anywhere]">{badge.detail}</span>
      </span>
    </SiteLink>
  );
}
