import { ResearchMap } from '@/components/research-map';
import { mapPapers, mapConnections } from '@/data/research-map';
import { ResearchSourceLink } from '@/components/research-source-link';
import { PaperlaneBadge } from '@/components/paperlane-badge';
import { ContributorStanding } from '@/components/contributor-rank';
import { boardProblems } from '@/data/board-problems';
import { SiteLink } from '@/components/site-link';
import { figuresByPaper } from '@/data/paper-figures';
import { academicProfiles } from '@/data/profiles';
import type { Metadata } from 'next';
import Link from 'next/link';
import { symmetryPaperPath, nearMdsPaper, publicationSourceLinks, publicationTopics, publications, singletonPaper, solEvolveThesisUrl, sudokuCitation, type PublicationStatus } from '@/data/publications';

// Publication decisions should be visible on the next visit after a deployment.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Lean proofs for error-correcting codes, reproducible search experiments, and publications by Jae-Hyun Baek.',
  alternates: { canonical: '/research' },
};

const selectedResearch = [
  {
    id: 'singleton-bound',
    slug: 'entanglement-assisted-quantum-singleton-bound',
    credit: `Jae-Hyun Baek and Byung-Sun Won (equal contribution), Jon-Lark Kim · ${singletonPaper.venue} · ${singletonPaper.status}`,
    finding: singletonPaper.summary,
    links: [
      { label: 'Singleton bound preprint', href: singletonPaper.links.paper },
      { label: 'Lean proof archive', href: singletonPaper.links.artifact },
    ],
  },
  {
    id: nearMdsPaper.slug,
    slug: nearMdsPaper.slug,
    credit: `${nearMdsPaper.authors} · ${nearMdsPaper.year} preprint`,
    finding: 'We constructed a second family with the Tang–Ding design parameters. The two designs cover the same five-point sets, yet no relabeling takes one design to the other.',
    links: [
      { label: 'arXiv preprint', href: nearMdsPaper.links.arxiv },
      { label: 'Lean proofs and certificate', href: nearMdsPaper.links.proofs },
      { label: 'Gist.Science · AI-generated explanation', href: nearMdsPaper.links.plainLanguage },
    ],
  },
  {
    id: 'eaqecc',
    slug: 'eaqecc-evolutionary-discovery',
    credit: 'Jae-Hyun Baek, Byung-Sun Won, Jon-Lark Kim · 2026 preprint',
    finding: 'We derived a family of quantum codes from finite constructions found by program search. Lean checks the algebraic certificate for Theorem 1. The family and entanglement lifting close 54 gaps in archived code tables.',
    links: [
      { label: 'Lean certificate', href: 'https://github.com/LeGenAI/llm_guided_EAQECC_search/blob/3e7b2e8d42487f1f117f0ab9b457c50701588068/formal/eaqecc/README.md' },
      { label: 'EAQECC preprint', href: 'https://arxiv.org/abs/2610.41183v2' },
    ],
  },
  {
    id: 'self-dual-codes',
    slug: 'self-dual-codes-building-up',
    credit: 'Jae-Hyun Baek, Jon-Lark Kim · AFM · Under review',
    finding: 'We studied when removing two coordinates reverses a building-up construction. Theorem 3.15 in v2 fixes the pairing of the coordinates and gives a rank-r normal form. The pinned Comparator file states the two Lean goals in Listing 9.',
    links: [
      { label: 'Comparator specification (v2)', href: 'https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean' },
      { label: 'Self-dual codes preprint', href: 'https://arxiv.org/abs/2604.08485v2' },
    ],
  },
  {
    id: 'solevolve',
    slug: 'solevolve-evolutionary-discovery',
    credit: 'Lead developer · Under review at Neurocomputing',
    finding: 'I built an LLM-guided system for searching combinatorial constructions. The reviewer command checks bundled witnesses, including Lucas-cube center sets, and writes a report without calling an LLM.',
    links: [
      { label: 'Reviewer reproduction', href: 'https://github.com/LeGenAI/sol_evolve#reviewer-reproduction' },
      { label: 'Master’s thesis (Sogang University)', href: solEvolveThesisUrl },
    ],
  },
].map(work => {
  const publication = publications.find(paper => paper.slug === work.slug);
  if (!publication) throw new Error(`Missing selected publication: ${work.slug}`);
  return { ...work, title: publication.title, paperlaneRepo: publication.paperlaneRepo };
});

const textLink = 'source-link';

const statusOrder: Record<PublicationStatus, number> = {
  Published: 0, Accepted: 1, Preprint: 2,
  'Under Review': 5, 'In Preparation': 7, 'Unpublished manuscript': 8,
};

export default function ResearchPage() {
  const papers = [...publications, sudokuCitation].sort((a, b) =>
    b.year.localeCompare(a.year) || statusOrder[a.status] - statusOrder[b.status] || a.title.localeCompare(b.title, 'en')
  );

  const topics = Object.entries(publicationTopics).map(([id, title]) => {
    const items = papers.filter((paper) => paper.topic === id);
    const years = [...new Set(items.map((paper) => paper.year))];
    return { id, title, years, items };
  }).filter(({ items }) => items.length > 0);

  return (
    <main className="portfolio-page">
      <h1 className="page-title">Research map</h1>
      <p className="page-intro">Select a paper to explore its work, or follow an arrow to read two papers together. “Uses result” marks a construction used in the next paper. The other paths pair papers by method, structure, or question.</p>
      <ResearchMap papers={mapPapers} connections={mapConnections} />
      <h2 className="section-title mt-10">Selected Research in Formal Verification</h2>
      <nav aria-label="Research sections" className="mt-3 grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:gap-x-5">
        <Link className={textLink} href={symmetryPaperPath}>Length-72 preprint</Link>
        <Link className={textLink} href="/research/projects/entropymath-entropymag-entropymalean">EntropyMaLean harness</Link>
        <a className={textLink} href="#left-to-solve">Left to Solve contributions</a>
        <a className={textLink} href="#publications">Publications</a>
      </nav>
      <div className="mt-3 divide-y divide-[#c8d1c6] border-y border-[#c8d1c6]">
        {selectedResearch.map((work) => (
          <article id={work.id} key={work.id} className="scroll-mt-20 py-5 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-10 sm:py-7">
            <header>
              <h2 className="text-xl font-semibold leading-tight sm:text-2xl"><Link className="underline decoration-[#8aa795] decoration-1 underline-offset-4 hover:text-[#225441]" href={`/research/publications/${work.slug}`}>{work.title}</Link></h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a6258]">{work.credit}</p>
            </header>
            <div className="mt-3 sm:mt-0">
              <div className="flex flex-wrap gap-x-5">
                <PaperlaneBadge repo={work.paperlaneRepo} />
                {work.links.map(link => <ResearchSourceLink key={link.href} {...link} />)}
              </div>
              <p className="mt-1 leading-relaxed">{work.finding}</p>
            </div>
          </article>
        ))}
      </div>
      <section id="left-to-solve" aria-labelledby="lts-heading" className="mt-10 max-w-3xl scroll-mt-24">
        <h2 id="lts-heading" className="section-title">Left to Solve contributions</h2>
        <p className="mt-3 max-w-prose">From reconstructing a graph to detecting an invariant subspace, each problem has an illustrated proof and a link to the merged Lean submission.</p>
        <Link href="/research/left-to-solve" className={textLink}>Explore all {boardProblems.length} problems →</Link>
        <ContributorStanding />
      </section>
      <section id="entropymalean" className="mt-10 max-w-2xl scroll-mt-24">
        <h2 className="section-title">EntropyMaLean evaluation harness</h2>
        <p className="mt-3 leading-relaxed">I refined the harness to return Lean errors for another proof attempt and replay accepted proofs against the original goal. I set up experiments with two Nemotron models. EntropyMath reports benchmark scores separately.</p>
        <div className="flex flex-wrap gap-x-5">
          <Link className={textLink} href="/research/projects/entropymath-entropymag-entropymalean">Harness and benchmark details</Link>
          <SiteLink className={textLink} href="https://entropymath.com/">EntropyMath leaderboard</SiteLink>
        </div>
      </section>
      <section id="publications" className="mt-12 scroll-mt-24">
        <h2 className="section-title">Publications and manuscripts</h2>
        <nav aria-label="Academic profiles" className="flex flex-wrap gap-x-6">
          {academicProfiles.map(({ label, href }) => <SiteLink key={href} className={textLink} href={href}>{label}</SiteLink>)}
        </nav>
        <nav aria-label="Publication topics" className="mt-3 grid gap-x-8 border-y border-[#c8d1c6] py-2 sm:grid-cols-2">
          {topics.map(({ id, title }) => (
            <a key={id} className={textLink} href={`#papers-${id}`}>{title}</a>
          ))}
        </nav>
        {topics.map(({ id, title, years, items }) => (
          <section key={id} id={`papers-${id}`} aria-labelledby={`topic-${id}`} className="mt-10 scroll-mt-24">
            {id === 'document-retrieval' && <span id="papers-retrieval-forecasting" className="block scroll-mt-24" aria-hidden="true" />}
            <h3 id={`topic-${id}`} className="font-serif text-2xl leading-tight sm:text-3xl">{title}</h3>
            {years.map((year) => (
              <div key={year} className="mt-4 border-t border-[#c8d1c6] sm:grid sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-6">
                <h4 id={`papers-${id}-${year}`} className="pt-3 text-lg font-semibold tabular-nums text-[#225441]">{year}</h4>
                <ul aria-labelledby={`papers-${id}-${year}`} className="divide-y divide-[#c8d1c6]">
                  {items.filter((paper) => paper.year === year).map((paper) => (
                    <li key={paper.slug} id={`publication-${paper.slug}`} className="scroll-mt-20 py-3">
                      <Link className="block py-1 text-base font-semibold leading-snug hover:text-[#225441] hover:underline" href={`/research/publications/${paper.slug}`}>{paper.title}</Link>
                      <p className="meta-text">{paper.venue} · {paper.status}{'publishedOnline' in paper && paper.publishedOnline && ` online on ${paper.publishedOnline}`}</p>
                      <p className="mt-2 max-w-prose leading-relaxed">{paper.summary}</p>
                      <div className="flex flex-wrap gap-x-3">
                        {('href' in paper
                          ? [{ href: paper.href, label: 'Read on IEEE Xplore' }]
                          : publicationSourceLinks(paper).filter(({ href }) => (href.startsWith('https://') || href.endsWith('.txt')) && !href.startsWith('https://scholar.google.'))
                        ).map(link => <ResearchSourceLink key={link.href} {...link} />)}
                      </div>
                      {figuresByPaper[paper.slug] && (
                        <Link className={textLink} href={`/research/publications/${paper.slug}#figures`}>
                          Read the illustrated explanation
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
        <Link className={textLink} href="/artifacts">All projects</Link>
      </section>
    </main>
  );
}
