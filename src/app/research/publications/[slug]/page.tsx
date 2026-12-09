import { SiteLink } from '@/components/site-link';
import type { Metadata } from 'next';
import { Equation, MathText } from '@/components/math';
import Image from 'next/image';
import Link from 'next/link';
import { FigureViewer } from '@/components/paper-figure';
import { paperStories } from '@/data/paper-stories';
import { figuresByPaper } from '@/data/paper-figures';
import { notFound } from 'next/navigation';
import { ResearchDetail, DetailSection, DetailList } from '@/components/research-detail';
import { SymmetryCases } from '@/components/symmetry-cases';
import { symmetryPaper, symmetryPaperPath, nearMdsPaper, publications, singletonPaper, singletonPaperPath, sudokuCitation, type PublicationLinkKey } from '@/data/publications';
import { projectArtifacts } from '@/data/projects';

const linkLabels: Record<PublicationLinkKey, string> = {
  doi: 'DOI',
  openReview: 'OpenReview',
  arxiv: 'arXiv preprint',
  plainLanguage: 'Gist.Science · AI-generated explanation',
  proofs: 'Lean proofs and certificate',
  leanArchive: 'Lean proofs and Comparator verdicts (ZIP)',
  certificate: 'Lean certificate',
  specification: 'Comparator specification (v2)',
  paper: 'Paper',
  thesis: 'Master’s thesis (Sogang University)',
  project: 'Project',
  code: 'Code',
  source: 'Source',
  googleScholar: 'Google Scholar',
  researchGate: 'ResearchGate',
  artifact: 'Artifact',
  slides: 'Slides',
  data: 'Data',
};

function IllustratedPaper({ slug }: { slug: string }) {
  const sections = paperStories[slug];
  const figures = figuresByPaper[slug];
  if (!sections || !figures) return null;
  return (
    <article id="figures" aria-label="Illustrated explanation" className="paper-story">
      {sections.map(section => (
        <section key={section.heading} className="story-section">
          <h2>{section.heading}</h2>
          <p><MathText>{section.text}</MathText></p>
          {section.figures.length > 0 && (
            <div className={section.figures.length === 1 ? 'story-illustration' : 'story-comparison'}>
              {section.figures.map(number => {
                const figure = figures[number - 1];
                return (
                  <FigureViewer key={number} figure={figure} number={number}>
                    <p><MathText>{figure.caption}</MathText></p>
                  </FigureViewer>
                );
              })}
            </div>
          )}
          {section.after && <p><MathText>{section.after}</MathText></p>}
        </section>
      ))}
      {slug === 'solevolve-evolutionary-discovery' && <p className="meta-text">Figures from the manuscript submitted to Neurocomputing.</p>}
      {slug === sudokuCitation.slug && <p className="meta-text">Figures from IEEE Transactions on Games · © 2026 IEEE</p>}
      {['timegpt-gamcheon-water-level', 'hybrid-multimodal-genai-math-figures', 'regulatory-rag-llm-understanding'].includes(slug) &&
        <p className="meta-text">Figures © The Korean Institute of Intelligent Systems · <SiteLink className="underline" href="https://creativecommons.org/licenses/by-nc/3.0/">CC BY-NC 3.0</SiteLink></p>}
    </article>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === symmetryPaper.slug) {
    const { title, summary: description } = symmetryPaper;
    const images = [{ url: '/previews/selfdual72-social.png', width: 1200, height: 630, alt: title }];
    return {
      title, description, alternates: { canonical: symmetryPaperPath },
      openGraph: { type: 'article', title, description, url: symmetryPaperPath, images },
      twitter: { card: 'summary_large_image', title, description, images },
    };
  }
  if (slug === nearMdsPaper.slug) {
    const path = `/research/publications/${slug}`;
    return {
      title: nearMdsPaper.title, description: nearMdsPaper.summary, alternates: { canonical: path },
      openGraph: { type: 'article', title: nearMdsPaper.title, description: nearMdsPaper.summary, url: path, images: [figuresByPaper[slug]![1].image] },
    };
  }
  if (slug !== singletonPaper.slug) return {};
  const { title, summary: description, figure } = singletonPaper;
  const image = '/previews/ea-singleton-social.png';
  return {
    title, description,
    alternates: { canonical: singletonPaperPath },
    openGraph: { type: 'article', title, description, url: singletonPaperPath, images: [{ url: image, alt: figure.alt, width: figure.width, height: figure.height }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function generateStaticParams() {
  return [...publications, sudokuCitation].map(({ slug }) => ({ slug }));
}

export default async function PublicationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === sudokuCitation.slug) {
    return (
      <main className="portfolio-page">
        <Link href="/research#publications" className="source-link">Back to research</Link>
        <h1 className="page-title mt-4">{sudokuCitation.title}</h1>
        <p className="mt-4">{sudokuCitation.authors}</p>
        <p className="meta-text mt-2"><cite>{sudokuCitation.venue}</cite> · {sudokuCitation.issue}</p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <SiteLink href={sudokuCitation.href} className="source-link">Read on IEEE Xplore</SiteLink>
          <a href="#play" className="source-link">Try a puzzle</a>
        </div>
        <IllustratedPaper slug={slug} />
        <section id="play" className="scroll-mt-20 section-rule grid items-center gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="section-title">Play Perfect Sudoku</h2>
            <p className="mt-3 max-w-prose leading-relaxed">I built Perfect Sudoku so you can try these puzzles in your browser. Start with the 5 × 5 board or challenge a friend to an online match.</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <SiteLink href={sudokuCitation.gameUrl} className="inline-flex min-h-11 items-center rounded bg-[#173f35] px-4 text-sm font-semibold text-white hover:bg-[#245848]">Play Perfect Sudoku</SiteLink>
            </div>
          </div>
          <figure className="max-w-[17.5rem]">
            <Image src="/previews/perfect-sudoku-board.png" alt="A partially filled 5 × 5 board with five colored regions, several crossing the edges." width={560} height={560} sizes="(max-width: 320px) 90vw, 280px" />
            <figcaption className="meta-text mt-2">A puzzle from Perfect Sudoku. Each color marks one region.</figcaption>
          </figure>
        </section>
      </main>
    );
  }

  const publication = publications.find((item) => item.slug === slug);

  if (!publication) {
    notFound();
  }

  const relatedArtifacts = projectArtifacts.filter((artifact) => publication.relatedProjects.includes(artifact.slug));

  const labels = slug === symmetryPaper.slug
    ? { ...linkLabels, code: 'Programs and recorded outputs', data: 'Archived data on Zenodo' }
    : linkLabels;
  const links = Object.entries(publication.links ?? {}).map(([key, href]) => ({ label: labels[key as PublicationLinkKey], href }));

  const figures = figuresByPaper[slug];

  return (
    <ResearchDetail back={{ href: '/research', label: 'Back to research' }} title={publication.title}
      metadata={publication.status + ' · ' + publication.area} byline={publication.authors}
      venue={publication.venue + ' · ' + publication.year} summary={publication.summary} image={publication.image} figure={publication.figure} explanation={figures && <IllustratedPaper slug={slug} />} links={links}
      paperlaneRepo={publication.paperlaneRepo}
      notes={<>
        <DetailSection title="My role"><p>{publication.role}</p></DetailSection>
        {publication.verificationNote && <DetailSection title="Lean verification"><p>{publication.verificationNote}</p></DetailSection>}
        {publication.paperlaneRepo && <DetailSection title="Independent build check"><p>Paperlane runs <code>lake build</code> on a clean clone, counts <code>sorry</code> warnings, and lists the axioms used by each theorem. The report identifies the commit it checked. The authors’ Comparator records document the statements checked against the paper.</p></DetailSection>}
        <DetailSection title="Publication status"><p>{publication.statusNote}</p></DetailSection>
        {relatedArtifacts.length > 0 && (
          <DetailSection title="Related projects">
            {relatedArtifacts.map((item) => <div key={item.slug}><Link className="source-link" href={`/research/projects/${item.slug}`}>{item.title}</Link></div>)}
          </DetailSection>
        )}
      </>}>
      {(!figures || publication.topic === 'coding-theory') && <div>
        {!figures && <DetailSection title="Research question"><p><MathText>{publication.problem}</MathText></p></DetailSection>}
        {publication.slug === singletonPaper.slug && (
          <DetailSection title="The bound and its violation">
            <p><MathText>{String.raw`A code $[\![n,k,d;c]\!]_q$ encodes $k$ logical qudits into $n$ physical qudits of dimension $q$, has distance $d$, and uses $c$ shared entangled pairs. The BDH bound is`}</MathText></p>
            <Equation display tex={String.raw`2(d-1)\le n-k+c.`} />
            <p><MathText>{String.raw`Define the Singleton defect $\sigma$ and the violation $\Delta$ by`}</MathText></p>
            <Equation display tex={String.raw`\begin{aligned}\sigma &= n-k-d+1,\\ \Delta &= 2(d-1)-(n-k+c).\end{aligned}`} />
            <p><MathText>{String.raw`When $\Delta>0$, the code uses $\Delta$ fewer pairs than the bound predicts.`}</MathText></p>
          </DetailSection>
        )}
        {slug === symmetryPaper.slug && <>
          <SymmetryCases />
          <DetailSection title="Checking the computations">
            <p>Each of the three code directories pairs a quick check with recorded outputs. The quick checks replay small parts of the searches. Separate verification scripts check file hashes and recompute the reported counts from the saved outputs. The Zenodo archive includes the larger census files.</p>
          </DetailSection>
        </>}
        {!figures && <DetailSection title="Approach"><p><MathText>{publication.keyIdea}</MathText></p></DetailSection>}
        {!figures && slug !== symmetryPaper.slug && <DetailList title="Methods" items={publication.methods} />}
        {(!figures || publication.topic === 'coding-theory') && publication.results.length > 0 && <DetailList title="Results" items={publication.results} />}
      </div>}
    </ResearchDetail>
  );
}
