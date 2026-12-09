export const boardProblems = [
  {
    slug: 'graph-reconstruction', topic: 'Graph reconstruction', question: 'Can three incomplete pictures identify a graph?',
    mo: 416568, pr: 198006, page: 3, figurePage: 8, width: 455, height: 309,
    explanation: 'Erase a vertex and its incident edges from a graph. Repeat with two other vertices, then shuffle the labels on each picture. For almost every large graph, any three such pictures identify the original up to relabeling. This formalizes a theorem of Bollobás. The fraction of graphs for which it works tends to one as their size grows.',
    caption: 'One branch translates reconstruction from the complete deck into decoding. The other branches explain when three cards determine the graph and count how rarely the required rigidity fails.',
  },
  {
    slug: 'permutation-module', topic: 'Matrices over finite fields', question: 'Can a pattern stay hidden under every change of coordinates?',
    mo: 201516, pr: 210649, page: 7, figurePage: 14, width: 389, height: 305,
    explanation: 'Give each full-rank matrix a weight. Group the matrices by their top square block and add the weights in each group with an invertible block. Weights can cancel in one view. If they cancel in every group after every change of coordinates, the proof shows that each individual weight is zero.',
    caption: 'Averaging gives sums along lines. Characters detect weights from these sums, and completing matrices lets the argument narrow a group down to a single matrix.',
  },
  {
    slug: 'equivariant-extension', topic: 'Equivariant maps', question: 'Can symmetry-preserving maps always be extended consistently?',
    mo: 220468, pr: 219861, page: 13, figurePage: 18, width: 387, height: 152, disproof: true,
    explanation: 'Start with a group of two elements. Try to extend a map to larger groups so that extending in stages agrees with extending directly. Two circle groups share a sequence of finite subgroups. Compatibility forces the maps to agree on a sequence of points, but continuity would give that same image sequence two different limits.',
    caption: 'The two circle models provide the conflicting limits. The inclusions and the construction of the target space turn that conflict into a counterexample to the posted statement.',
  },
  {
    slug: 'fourier-multiplier', topic: 'Fourier multipliers', question: 'Does a reversible frequency filter still work with unequal weights?',
    mo: 229789, pr: 219919, page: 18, figurePage: 22, width: 387, height: 255,
    explanation: 'A Fourier multiplier changes each frequency of a signal by a prescribed factor. Here both the factor and its reciprocal are bounded and analytic on a strip. Even when signal energy is weighted differently to the left and right of the origin, filtering and undoing the filter both remain bounded operations.',
    caption: 'Shifting the integration contour makes interactions between distant intervals decay exponentially. The Schur estimate combines these local bounds. Applying the argument to the reciprocal supplies the inverse.',
  },
  {
    slug: 'balanced-partitions', topic: 'Balanced partitions', question: 'How many ways can two piles be close to balanced?',
    mo: 321935, pr: 221291, page: 23, figurePage: 26, width: 337, height: 197,
    explanation: String.raw`Split $2n$ positive weights into two piles. Call the split balanced if removing the largest weight from either pile leaves that pile no heavier than the other. There are always at least $\tfrac12\binom{2n}{n}$ unordered balanced splits. Equal weights attain the minimum.`,
    caption: 'Adding weights in increasing order constructs an injection from the middle layer of subsets. Counting a split and its complement only once gives the factor of one half.',
  },
  {
    slug: 'free-group-words', topic: 'Words in a free group', question: 'How many ways can a word retrace its steps?',
    mo: 200762, pr: 225698, page: 26, figurePage: 31, width: 387, height: 143,
    explanation: String.raw`Imagine a walk written as letters and their inverses. Cut it into consecutive blocks, each a walk immediately followed by its reverse. Some words reduce to the identity yet admit no such cut. At length $2N$, at most $2^{N-1}$ cuts work, and a word alternating one letter with its inverse reaches that bound.`,
    caption: 'Each decomposition specifies an ordered list of half-block lengths. Counting those lists gives the upper bound. Choosing the letters in the first half of each block also gives the total across words.',
  },
  {
    slug: 'projective-line', topic: 'The projective line', question: 'Can all nonzero self-maps be reversible even with a proper subobject?',
    mo: 72924, pr: 228827, page: 31, figurePage: 34, width: 287, height: 202,
    explanation: 'Consider the regular functions on the projective line over a field. Every nonzero endomorphism of their structure sheaf is multiplication by a nonzero constant, so it has an inverse. Yet the functions vanishing at one chosen point form a proper, nonzero subsheaf.',
    caption: 'Two affine charts determine the global constants. A separate branch constructs the ideal of a point. Together they give an object with invertible nonzero endomorphisms and a proper subobject.',
  },
  {
    slug: 'markov-tail', topic: 'A two-state Markov chain', question: 'How likely is a string of signs to average near zero?',
    mo: 413145, pr: 234546, page: 34, figurePage: 38, width: 387, height: 143,
    explanation: String.raw`A stationary sequence of plus and minus signs flips with probability $\delta$ at each step. To bring the average away from either extreme, at least one of the $n-1$ transitions must flip. This puts an upper bound of $(n-1)\delta$ on the probability. A single flip near the middle already suffices, giving a lower bound as well.`,
    caption: 'The left branch counts opportunities for any flip. The lower estimate counts paths with exactly one flip in the qualifying positions. The two estimates bound the same event.',
  },
  {
    slug: 'monad-morphisms', topic: 'Morphisms of monads', question: 'Can a translation between categories carry their algebras with it?',
    mo: 420299, pr: 234545, page: 38, figurePage: 41, width: 188, height: 148,
    explanation: 'A monad specifies operations and laws for combining them. Suppose a functor translates between two categories and comes with an invertible comparison that respects those laws. The comparison tells us how to equip each translated algebra with an action, so the translation lifts to the categories of algebras.',
    caption: 'Check the unit and multiplication laws for the new action, then check that maps preserve it. The final comparison relates the lifted functor to the free and forgetful functors.',
  },
  {
    slug: 'irreducible-representation', topic: 'Irreducible representations', question: 'Can commuting matrices detect a hidden invariant subspace?',
    mo: 99910, pr: 234547, page: 41, figurePage: 45, width: 337, height: 202,
    explanation: 'Represent a finite group by complex matrices. Look for matrices that commute with every generator. If their space has dimension one, only scalar matrices qualify, and the representation is irreducible. A proper, nonzero invariant subspace would let us build another commuting matrix.',
    caption: 'Schur’s lemma gives scalar endomorphisms in the irreducible case. In the other direction, averaging a projection onto an invariant subspace constructs the nonscalar matrix.',
  },
];
