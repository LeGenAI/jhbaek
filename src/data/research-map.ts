import { publications, sudokuCitation } from './publications';

const entries = {
  search: ['solevolve-evolutionary-discovery', 'SolEvolve'],
  quantum: ['eaqecc-evolutionary-discovery', 'Quantum code discovery'],
  bound: ['entanglement-assisted-quantum-singleton-bound', 'Quantum Singleton bound'],
  designs: ['near-mds-four-designs', 'Near-MDS 4-designs'],
  symmetry: ['self-dual-72-automorphisms', 'Length-72 symmetries'],
  determinant: ['type-ii-codes-and-shadow-weights', 'Type II codes & shadows'],
  building: ['self-dual-codes-building-up', 'Building up self-dual codes'],
  sudoku: ['symmetric-sudoku-perfect-codes', 'Perfect-code Sudoku'],
  agents: ['llm-lean-closed-agent-math-solving', 'Solver & falsifier'],
  problems: ['entropymath-evolutionary-benchmark-generation', 'EntropyMaG-1'],
  figures: ['hybrid-multimodal-genai-math-figures', 'Math with figures'],
  alignment: ['alignment-faking-llm-case-study', 'Alignment faking'],
  retrieval: ['regulatory-rag-llm-understanding', 'Regulatory retrieval'],
  river: ['timegpt-gamcheon-water-level', 'River-level forecasts'],
} as const;

type Key = keyof typeof entries;
export type ConnectionKind = 'Method' | 'Structure' | 'Question' | 'Uses result';

// A new publication appears on its own until a pair has a specific, sourced reason to read it together.
type Reading = {
  from: Key; to: Key; kind: ConnectionKind; title: string; note: string;
  sources: [string, string][];
};

const readings: Reading[] = [
  {
    from: 'determinant', to: 'symmetry', kind: 'Structure', title: 'Why length 72 is admissible',
    note: 'Every binary self-dual [72, 36, 16] code would be doubly even. The determinant paper proves that the length of a doubly-even self-dual code must be divisible by eight. Length 72 meets that necessary condition. The symmetry paper then asks which coordinate permutations could preserve such a code if it exists.',
    sources: [['Determinant argument in AMC', 'https://doi.org/10.3934/amc.2026.101104'], ['Length-72 paper, introduction', 'https://arxiv.org/html/2612.10610v1#S1']],
  },
  {
    from: 'search', to: 'quantum', kind: 'Method', title: 'Evolving the search program',
    note: 'SolEvolve evolves programs that propose combinatorial witnesses, then checks the witnesses independently. The EAQECC study uses program evolution to find finite quantum-code constructions. Its extra step is mathematical: a pattern in the search results becomes a family with a Lean-checked algebraic certificate.',
    sources: [['SolEvolve reproduction', 'https://github.com/LeGenAI/sol_evolve#reviewer-reproduction'], ['EAQECC preprint', 'https://arxiv.org/abs/2610.41183v2']],
  },
  {
    from: 'quantum', to: 'bound', kind: 'Uses result', title: 'From a code family to its entanglement cost',
    note: 'Proposition 15 of the Singleton paper uses the codes from Theorem 1 of the discovery paper. Those constructions supply the achievable cost for one logical qudit at distance n − 1. The lower bound in Theorem 13 explains when that cost is minimal.',
    sources: [['EAQECC, Theorem 1', 'https://arxiv.org/abs/2610.41183v2'], ['Singleton paper, Proposition 15', 'https://arxiv.org/html/2611.32126v1#Thmtheorem15.2']],
  },
  {
    from: 'building', to: 'designs', kind: 'Method', title: 'Checking the exact statement in Lean',
    note: 'Both projects use Lean Comparator to check a proof against a separately written statement. Listing 9 in the building-up paper fixes the coordinate pairing. The 4-designs archive pins the challenge statements and records the five cited theorems and one computational certificate they assume.',
    sources: [['Listing 9 specification', 'https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean'], ['4-designs proof archive', 'https://github.com/LeGenAI/nmds-four-designs/tree/48a367aa11e45825ef4a25ccb4d7f8613aa8025e']],
  },
  {
    from: 'building', to: 'determinant', kind: 'Structure', title: 'Reading self-duality from a generator matrix',
    note: 'Proposition 2.1 of the building-up paper writes the self-duality test for a systematic generator matrix [I | A] as an equation for A times its transpose. The determinant paper starts with that binary matrix and lifts its entries to the integers. Taking a determinant there reveals a divisibility condition on the code length.',
    sources: [['Building-up, Proposition 2.1', 'https://arxiv.org/html/2604.08485v2#S2'], ['Integer determinant proof', 'https://doi.org/10.3934/amc.2026.101104']],
  },
  {
    from: 'search', to: 'building', kind: 'Question', title: 'What can extra coordinates buy?',
    note: 'SolEvolve searches for coordinates to append to a fixed generator matrix until its rows become self-orthogonal. The building-up paper starts with a self-dual code and asks when adding a pair of coordinates and a generator yields a larger self-dual code. The starting assumptions explain why the two extension problems have different answers.',
    sources: [['Embedding witnesses', 'https://github.com/LeGenAI/sol_evolve#reviewer-reproduction'], ['Building-up constructions, §3', 'https://arxiv.org/html/2604.08485v2#S3']],
  },
  {
    from: 'building', to: 'quantum', kind: 'Structure', title: 'What a Gram matrix measures',
    note: 'In the building-up paper, the generator rows of a self-dual code must pair to zero. The quantum-code construction allows a nonzero pairing: its rank measures entanglement consumption, and its kernel identifies the radical. This gives two ways to read orthogonality information from generators.',
    sources: [['Self-duality criterion', 'https://arxiv.org/html/2604.08485v2#S2'], ['EAQECC stabilizer construction', 'https://arxiv.org/html/2610.41183v2#S2']],
  },
  {
    from: 'sudoku', to: 'designs', kind: 'Structure', title: 'Turning a code into a family of blocks',
    note: 'In Perfect Sudoku, balls around perfect-code words partition the board, so each cell belongs to exactly one region. In the 4-designs paper, the occupied positions of minimum-weight words give the blocks. Here the regularity is an overlap count: every four positions lie in the same number of blocks.',
    sources: [['Sudoku construction in IEEE Transactions on Games', 'https://doi.org/10.1109/TG.2026.3683305'], ['Counting blocks through four positions', 'https://arxiv.org/html/2611.39596v1#S3.SS3']],
  },
  {
    from: 'designs', to: 'symmetry', kind: 'Question', title: 'Which permutations preserve the construction?',
    note: 'The 4-designs paper determines the full permutation group preserving each design and finds the same projective semilinear group for two different designs. The length-72 paper tackles the corresponding symmetry question for a hypothetical code: excluding possible automorphisms leaves a group of order at most two.',
    sources: [['4-designs and their automorphisms', 'https://arxiv.org/html/2611.39596v1#S4'], ['Length-72 exclusions', 'https://arxiv.org/html/2612.10610v1#S1']],
  },
  {
    from: 'designs', to: 'bound', kind: 'Structure', title: 'Distance at the Singleton limit',
    note: 'The near-MDS codes have distance one below the classical Singleton limit, and their minimum-weight words support the designs. In the quantum paper, equality in a classical distance bound plays a different role: a violation in the boundary case requires a classical MDS code inside the hull. The two papers use distance from the same classical limit to ask different questions.',
    sources: [['Near-MDS parameters, §2', 'https://arxiv.org/html/2611.39596v1#S2'], ['Singleton paper, boundary case', 'https://arxiv.org/html/2611.32126v1#S3.SS2']],
  },
  {
    from: 'search', to: 'problems', kind: 'Method', title: 'What survives a generation?',
    note: 'SolEvolve evolves search programs and tests the constructions they produce. EntropyMaG-1 evolves the problem statements themselves: it mutates one parent or combines two, checks the answer against executable code, and records the surviving child’s ancestry.',
    sources: [['SolEvolve search and verification', 'https://github.com/LeGenAI/sol_evolve'], ['EntropyMaG-1 generation and checks', 'https://huggingface.co/datasets/sgmlc1234/EntropyMath-Gen-v1']],
  },
  {
    from: 'retrieval', to: 'figures', kind: 'Method', title: 'What information reaches the language model?',
    note: 'In the regulatory study, a provision can depend on a clause elsewhere in the document. A graph preserves those links for retrieval. In the visual mathematics study, a question can depend on where a mark sits on an axis. ColPali represents the figure for the reasoning model. Each paper changes what the retriever preserves before an answer is generated.',
    sources: [['Regulatory retrieval study', 'https://doi.org/10.5391/jkiis.2025.35.1.65'], ['ColPali and MathVision study', 'https://doi.org/10.5391/ijfis.2026.26.1.1']],
  },
];

const shortTitles = new Map<string, string>(Object.values(entries));
export const mapPapers = [...publications, sudokuCitation].map(({ slug, title, topic, status, summary, year }) => ({
  slug, title, topic, status, summary, year, shortTitle: shortTitles.get(slug) ?? title,
}));
export const mapConnections = readings.map(({ from, to, ...reading }) => ({
  from: entries[from][0], to: entries[to][0], ...reading,
}));
export type MapPaper = typeof mapPapers[number];
export type MapConnection = typeof mapConnections[number];
