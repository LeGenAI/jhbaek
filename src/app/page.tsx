import { GraphCards } from '@/components/graph-cards';
import { ContributorStanding } from '@/components/contributor-rank';
import { graphProof, resultsPdf } from '@/data/left-to-solve';
import { SiteLink } from '@/components/site-link';
import { Equation } from '@/components/math';
import type { Metadata } from 'next';
import { Portrait } from '@/components/portrait';
import Link from 'next/link';
import { FigureViewer } from '@/components/paper-figure';
import { proofDiagram } from '@/data/paper-figures';
import { SymmetryCases } from '@/components/symmetry-cases';
import { symmetryPaper, symmetryPaperPath, singletonPaper, singletonPaperPath } from '@/data/publications';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EaqeccProof } from '@/components/eaqecc-proof';

export const metadata: Metadata = {
  title: { absolute: 'Jae-Hyun Baek · Coding theory and formal verification' },
  description: 'Research by Jae-Hyun Baek at Sogang University. A new preprint with Jon-Lark Kim bounds the symmetries of a hypothetical extremal self-dual code of length 72.',
};

const selectedWork = [
  { title: 'EntropyMaLean', note: 'How I use Lean errors to guide revisions and replay proofs against the original goal.', href: '/research/projects/entropymath-entropymag-entropymalean' },
  { title: 'Building up self-dual codes in Lean', note: 'How extending a code by two coordinates preserves self-duality.', href: '/research#self-dual-codes' },
  { title: 'SolEvolve', note: 'Reproducing combinatorial search results with SAT solvers and explicit witnesses.', href: '/research#solevolve' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f4] text-[#192c27]">
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-8 sm:pt-24 lg:px-12 lg:pt-32">
        <div className="grid items-center gap-3 border-b border-[#c8d1c6] pb-8 sm:gap-8 lg:grid-cols-[minmax(0,0.93fr)_minmax(0,1.07fr)] lg:gap-14 lg:pb-14">
          <section className="contents lg:block">
            <header className="order-1">
              <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 sm:block">
                <Portrait className="col-start-2 row-start-1 w-[4.75rem] min-[375px]:w-24 sm:float-left sm:mr-5 sm:w-28" />
                <div className="col-start-1 row-start-1 sm:min-h-36 sm:pt-8">
                  <p className="font-semibold">Jae-Hyun Baek <span lang="ko" className="pl-1 font-normal text-[#4a6258]">백재현</span></p>
                  <p className="meta-text">AI PhD student · Sogang University</p>
                </div>
                <h1 className="col-span-2 mt-3 max-w-xl font-serif text-[2.15rem] leading-[1.03] tracking-[-0.04em] sm:clear-both sm:text-5xl lg:text-6xl">How symmetric could the missing length-72 code be?</h1>
              </div>
            </header>
            <div className="order-2 lg:mt-5">
              <p className="max-w-lg text-base leading-relaxed sm:text-lg">In 1973, Sloane asked whether a binary self-dual [72, 36, 16] code exists. The question remains open. We proved that if it exists, at most one nonidentity permutation of the 72 coordinates can leave the set of codewords unchanged.</p>
              <p className="meta-text mt-3">{symmetryPaper.authors} · 7 December 2026 · Preprint</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <Link href={symmetryPaperPath} className="inline-flex min-h-11 items-center gap-2 rounded bg-[#173f35] px-4 text-sm font-semibold text-white hover:bg-[#245848]">Explore the symmetry bound <ArrowRight size={16} aria-hidden="true" /></Link>
                <SiteLink href={symmetryPaper.links.arxiv} className="source-link">Read the preprint</SiteLink>
              </div>
            </div>
          </section>
          <SymmetryCases />
        </div>
        <section aria-labelledby="left-to-solve" className="grid items-center gap-5 border-b border-[#c8d1c6] py-7 lg:grid-cols-[3fr_2fr] lg:gap-14 lg:py-10">
          <div>
            <h2 id="left-to-solve" className="section-title">Lean proofs on Left to Solve</h2>
            <p className="page-intro">Can you identify a graph from three pictures, each missing one vertex? Bollobás proved that for almost every large graph, any three such cards suffice. I used Claude Code to formalize this result in Lean.</p>
            <div className="flex flex-wrap gap-x-5">
              <SiteLink href={graphProof} className="source-link">Read the graph proof ↗</SiteLink>
              <a href={resultsPdf} target="_blank" rel="noopener noreferrer" className="source-link">Collected results (PDF)</a>
              <Link href="/research#left-to-solve" className="source-link">Read the four problems</Link>
            </div>
            <ContributorStanding />
          </div>
          <GraphCards />
        </section>
        <section aria-labelledby="selected-work" className="pt-7 lg:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <h2 id="selected-work" className="font-serif text-3xl tracking-tight">Selected work</h2>
            <Link href="/research" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">All research <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="mt-4 grid gap-5 sm:grid-cols-3 lg:gap-8">
            {selectedWork.map((work) => (
              <li key={work.href} className="border-t border-[#c8d1c6] pt-1">
                <Link href={work.href} className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold leading-snug hover:underline">{work.title}<ArrowRight size={15} aria-hidden="true" className="shrink-0" /></Link>
                <p className="text-sm leading-relaxed text-[#4a6258]">{work.note}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="singleton-feature" className="mt-10 grid items-center gap-6 border-t border-[#c8d1c6] pt-7 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="singleton-feature" className="section-title">How much entanglement does a quantum code need?</h2>
            <div className="order-2 lg:mt-5">
              <p className="max-w-lg text-base leading-relaxed sm:text-lg">A six-qubit code can recover from four erasures using two shared entangled pairs. The usual entanglement-assisted bound predicts at least three. We prove when the bound holds for linear stabilizer codes and how far it can fail.</p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-lg">
                <Equation tex={String.raw`[\![6,1,5;2]\!]_2`} />
                <Equation tex={String.raw`\Delta=2(5-1)-(6-1+2)=1`} />
              </div>
              <p className="meta-text mt-3">Jae-Hyun Baek and Byung-Sun Won (equal contribution), Jon-Lark Kim · {singletonPaper.venue} · {singletonPaper.status}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <Link href={singletonPaperPath} className="inline-flex min-h-11 items-center gap-2 rounded bg-[#173f35] px-4 text-sm font-semibold text-white hover:bg-[#245848]">Explore the proof <ArrowRight size={16} aria-hidden="true" /></Link>
                <SiteLink href={singletonPaper.links.paper} className="source-link">arXiv preprint</SiteLink>
                <SiteLink href={singletonPaper.links.artifact} className="source-link">Lean proof archive</SiteLink>
              </div>
            </div>
          </div>
          <FigureViewer figure={proofDiagram} number={3} compact />
        </section>
        <section aria-labelledby="october-construction" className="mt-10 grid items-center gap-6 border-t border-[#c8d1c6] pt-7 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="meta-text">October 2026</p>
            <h2 id="october-construction" className="section-title">Searching for quantum codes</h2>
            <p className="page-intro">Our search programs found finite qubit constructions. We used their structure to derive a family of quantum codes. Lean checks the dimension, radical, and weight results. The paper applies the stabilizer correspondence to obtain the code parameters.</p>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <SiteLink href="https://arxiv.org/abs/2610.41183v2" className="source-link">EAQECC paper <ArrowUpRight size={16} aria-hidden="true" /></SiteLink>
              <SiteLink href="https://github.com/LeGenAI/llm_guided_EAQECC_search/blob/3e7b2e8d42487f1f117f0ab9b457c50701588068/formal/eaqecc/README.md" className="source-link">Lean certificate</SiteLink>
            </div>
          </div>
          <EaqeccProof />
        </section>
      </main>
    </div>
  );
}
