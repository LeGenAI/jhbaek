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
export type ConnectionKind = 'Method' | 'Structure' | 'Question';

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
    from: 'quantum', to: 'bound', kind: 'Question', title: 'How much shared entanglement does a code need?',
    note: 'The discovery paper constructs codes with specified distance and entanglement cost. The Singleton paper examines a proposed lower bound on that cost and gives a six-qubit example that beats it. Read them as a construction question followed by a bounds question.',
    sources: [['EAQECC, Theorem 1', 'https://arxiv.org/abs/2610.41183v2'], ['Singleton bound preprint', 'https://arxiv.org/abs/2611.32126v1']],
  },
  {
    from: 'building', to: 'designs', kind: 'Method', title: 'Checking the exact statement in Lean',
    note: 'Both projects use Lean Comparator to check a proof against a separately written statement. Listing 9 in the building-up paper fixes the coordinate pairing. The 4-designs archive pins the challenge statements and records the five cited theorems and one computational certificate they assume.',
    sources: [['Listing 9 specification', 'https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean'], ['4-designs proof archive', 'https://github.com/LeGenAI/nmds-four-designs/tree/48a367aa11e45825ef4a25ccb4d7f8613aa8025e']],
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
