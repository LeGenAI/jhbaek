import { FigureViewer } from './paper-figure';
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
    diagram: {
      title: 'Graph reconstruction',
      image: '/figures/left-to-solve/graph-reconstruction.svg',
      fragment: 'lts-graph-reconstruction-dag',
      width: 453, height: 307,
      source: resultsPdf + '#page=7',
      alt: 'Two branches meet at Theorem 2.1: decoding a complete deck and identifying a graph from three cards.',
      caption: 'Follow the left branch from received words to a decoder for a complete deck. The middle branch shows why three cards suffice for a rigid graph. On the right, counting the graphs that fail rigidity shows that their fraction tends to zero. Together these give the two parts of Theorem 2.1.',
    },
  },
  {
    question: 'Can four things each square to zero while their product survives?',
    explanation: String.raw`Work modulo 9, with two extra rules: $x^6=0$ and $y^6=0$. Even the ordinary number 3 now squares to zero. So do $x^3$, $y^3$ and $x^4+4x^2y^2+y^4$. Multiply all four together and $3x^5y^5$ survives: neither exponent reaches six and the coefficient is still nonzero modulo 9. This gives four elements where the proposed limit was three.`,
    status: 'Checked locally · Awaiting the problem statement’s merge before submission',
    source: 'https://mathoverflow.net/questions/504074',
    label: 'Original question',
    page: 6,
    diagram: {
      title: 'Four square-zero elements',
      image: '/figures/left-to-solve/square-zero.svg',
      fragment: 'lts-square-zero-dag',
      width: 285, height: 152,
      source: resultsPdf + '#page=9',
      alt: 'Arrows from the square and product lemmas meet at distinctness and then at Theorem 3.1.',
      caption: 'The left branch tracks a coefficient to prove that the product survives. The right branch checks that each square vanishes. If two factors were equal, the product would contain a zero square. This proves the four elements are distinct and completes the example.',
    },
  },
  {
    question: 'Can a pattern stay hidden under every change of coordinates?',
    explanation: 'Give each full-rank matrix over a finite field a weight. Group the matrices by their top square block and add their weights in each group with an invertible block. A single view can hide a pattern when positive and negative weights cancel. The proof shows that if every sum is zero in every coordinate system, each individual weight must already be zero.',
    status: 'Lean proof · Merged',
    source: moduleProof,
    label: 'A permutation module for GL(n, q) · Lean proof',
    page: 10,
    diagram: {
      title: 'Weights under changes of coordinates',
      image: '/figures/left-to-solve/permutation-module.svg',
      fragment: 'lts-permutation-module-dag',
      width: 387, height: 303,
      source: resultsPdf + '#page=15',
      alt: 'Averaging branches into line sums and characters. Tuple and fibre results join the base case at the theorem.',
      caption: 'Start at averaging. One branch controls sums along lines, while the character argument detects weights from those sums. They meet at the result on tuples. Matrix completion supplies the starting case for the fibre sums, which eventually isolate each individual weight.',
    },
  },
  {
    question: 'Can a larger number system make a missing product possible?',
    explanation: 'Start with a symmetry that cycles through three versions of a number. Multiplying those three versions gives its norm. The question specifies a value that no number in the starting field can produce this way. Under the stated symmetry assumptions, adjoining a root of a carefully chosen cubic polynomial gives a larger field where the desired product exists.',
    status: 'Lean proof · Submitted for merge',
    source: 'https://github.com/lefttosolve2/open-math-agents/pull/214650',
    label: 'Cubic extension · Proof submission',
    page: 15,
    diagram: {
      title: 'A cubic extension for the norm',
      image: '/figures/left-to-solve/cubic-extension.svg',
      fragment: 'lts-cubic-extension-dag',
      width: 434, height: 357,
      source: resultsPdf + '#page=23',
      alt: 'Matrix identities lead to an irreducible cubic and a candidate for the norm equation. A separate branch constructs the field.',
      caption: 'At the top, ring identities help build a matrix satisfying a cubic equation. One branch shows the cubic is irreducible and constructs the polynomial that supplies the norm witness. The right branch describes the roots and builds the extension field. The final theorem puts the witness in that field and verifies its norm.',
    },
  },
];

export function LeftToSolveProblems() {
  return (
    <>
      <p className="mt-3 leading-relaxed">Four problems from my 7 December 2026 notes. The submission labels below describe the work at the time of writing. In each diagram, an arrow points from a result to a later step that uses it.</p>
      <div className="mt-4 divide-y divide-[#c8d1c6] border-y border-[#c8d1c6]">
        {problems.map((problem, index) => (
          <article key={problem.page} className="py-4">
            <h3 className="text-lg font-semibold">{problem.question}</h3>
            <p className="mt-1 leading-relaxed"><MathText>{problem.explanation}</MathText></p>
            <div className="my-4">
              <FigureViewer figure={problem.diagram} number={index + 1}>
                <p className="max-w-prose leading-relaxed">{problem.diagram.caption}</p>
              </FigureViewer>
            </div>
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
