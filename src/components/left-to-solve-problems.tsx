import { MathText } from './math';
import { SiteLink } from './site-link';
import { graphProof, moduleProof, resultsPdf } from '@/data/left-to-solve';

const problems = [
  {
    question: 'Can three incomplete pictures identify a graph?',
    explanation: 'Erase one vertex and every edge touching it. Do this three times, erasing a different vertex each time, and shuffle the labels. The surviving edges overlap across the three pictures. For almost every graph, that overlap pins down the original graph up to relabeling. Here “almost every” means the fraction tends to one as the number of vertices grows.',
    status: 'Formalization of Bollobás’s theorem · Merged',
    source: graphProof,
    label: 'Reconstructing a graph · Lean proof',
    page: 2,
  },
  {
    question: 'Can four things each square to zero while their product survives?',
    explanation: String.raw`Work modulo 9, with two extra rules: $x^6=0$ and $y^6=0$. Even the ordinary number 3 now squares to zero. So do $x^3$, $y^3$ and $x^4+4x^2y^2+y^4$. Multiply all four together and $3x^5y^5$ survives: neither exponent reaches six and the coefficient is still nonzero modulo 9. This gives four elements where the proposed limit was three.`,
    status: 'Checked locally · Awaiting the problem statement’s merge before submission',
    source: 'https://mathoverflow.net/questions/504074',
    label: 'Original question',
    page: 6,
  },
  {
    question: 'Can a pattern stay hidden under every change of coordinates?',
    explanation: 'Give each full-rank matrix over a finite field a weight. Group the matrices by their top square block and add their weights in each group with an invertible block. A single view can hide a pattern when positive and negative weights cancel. The proof shows that if every sum is zero in every coordinate system, each individual weight must already be zero.',
    status: 'Lean proof · Merged',
    source: moduleProof,
    label: 'A permutation module for GL(n, q) · Lean proof',
    page: 10,
  },
  {
    question: 'Can a larger number system make a missing product possible?',
    explanation: 'Start with a symmetry that cycles through three versions of a number. Multiplying those three versions gives its norm. The question specifies a value that no number in the starting field can produce this way. Under the stated symmetry assumptions, adjoining a root of a carefully chosen cubic polynomial gives a larger field where the desired product exists.',
    status: 'Lean proof · Submitted for merge',
    source: 'https://github.com/lefttosolve2/open-math-agents/pull/214650',
    label: 'Cubic extension · Proof submission',
    page: 15,
  },
];

export function LeftToSolveProblems() {
  return (
    <>
      <p className="mt-3 leading-relaxed">Four problems from my 7 December 2026 notes. The submission labels below describe the work at the time of writing.</p>
      <div className="mt-4 divide-y divide-[#c8d1c6] border-y border-[#c8d1c6]">
        {problems.map(problem => (
          <article key={problem.page} className="py-4">
            <h3 className="text-lg font-semibold">{problem.question}</h3>
            <p className="mt-1 leading-relaxed"><MathText>{problem.explanation}</MathText></p>
            <p className="meta-text mt-2">{problem.status}</p>
            <div className="flex flex-wrap gap-x-5">
              <SiteLink href={problem.source} className="source-link">{problem.label} ↗</SiteLink>
              <a href={resultsPdf + '#page=' + problem.page} target="_blank" rel="noopener noreferrer" className="source-link">Proof notes, p. {problem.page}</a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
