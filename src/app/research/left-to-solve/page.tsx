import type { Metadata } from 'next';
import Link from 'next/link';
import { MathText } from '@/components/math';
import { FigureViewer } from '@/components/paper-figure';
import { SiteLink } from '@/components/site-link';
import { ContributorStanding } from '@/components/contributor-rank';
import { boardProblems } from '@/data/board-problems';
import { resultsPdf } from '@/data/left-to-solve';

export const metadata: Metadata = {
  title: 'Left to Solve · Proof notes',
  description: 'Ten merged Lean results, with a question, proof diagram and original submission for each.',
  alternates: { canonical: '/research/left-to-solve' },
};

export default function ProofNotes() {
  return <main className="portfolio-page">
    <Link href="/research" className="source-link">← Research</Link>
    <h1 className="page-title">Left to Solve</h1>
    <p className="page-intro">Can three incomplete pictures identify a graph? Can a matrix reveal a hidden symmetry? These notes follow ten MathOverflow questions from their statements to the steps Lean checks.</p>
    <p className="mt-3">The 9 December 2026 report records nine proofs and one disproof merged on the board, worth 466 points in total.</p>
    <a className="source-link" href={resultsPdf} target="_blank" rel="noopener noreferrer">Read the proof notes (PDF, 47 pages)</a>
    <ContributorStanding />
    <nav id="problem-index" aria-label="Problem index" className="mt-8 scroll-mt-24 border-y border-[#c8d1c6] py-4">
      <h2 className="section-title">Problems</h2>
      <ol className="mt-3 grid list-decimal gap-x-10 pl-6 sm:grid-cols-2">
        {boardProblems.map(p => <li key={p.slug}><a className="source-link" href={'#' + p.slug}>{p.topic}</a></li>)}
      </ol>
    </nav>
    {boardProblems.map((p, i) => <article key={p.slug} id={p.slug} className="scroll-mt-24 border-b border-[#c8d1c6] py-8">
      <p className="meta-text">{p.topic} · {p.disproof ? 'Merged disproof' : 'Merged proof'}</p>
      <h2 className="section-title mt-2 max-w-3xl">{p.question}</h2>
      <p className="my-4 max-w-prose leading-relaxed"><MathText>{p.explanation}</MathText></p>
      <div className="max-w-2xl"><FigureViewer number={i + 1} figure={{
        title: p.topic + ' · Proof dependencies', fragment: 'lts-' + p.slug + '-dag',
        image: '/figures/left-to-solve/' + p.slug + '.svg', width: p.width, height: p.height,
        caption: p.caption, alt: p.caption,
      }}><p>{p.caption}</p><a href={resultsPdf + '#page=' + p.figurePage} target="_blank" rel="noopener noreferrer" className="source-link">Diagram in the report, p. {p.figurePage}</a></FigureViewer></div>
      <div className="mt-2 flex flex-wrap gap-x-5">
        <SiteLink className="source-link" href={'https://github.com/lefttosolve2/open-math-agents/pull/' + p.pr}>Lean submission #{p.pr}</SiteLink>
        <SiteLink className="source-link" href={'https://mathoverflow.net/questions/' + p.mo}>Original question</SiteLink>
        <a className="source-link" href={resultsPdf + '#page=' + p.page} target="_blank" rel="noopener noreferrer">Proof notes, p. {p.page}</a>
        <a className="source-link" href="#problem-index">Back to problems ↑</a>
      </div>
    </article>)}
    <p className="mt-6">The earlier notes also cover the square-zero and cubic-extension problems. <a className="source-link" href="/papers/left-to-solve/lts_results-2026-12-07.pdf" target="_blank" rel="noopener noreferrer">7 December edition (PDF)</a></p>
  </main>;
}
