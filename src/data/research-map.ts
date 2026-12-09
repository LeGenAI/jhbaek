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

// Arrows give a reading direction. Each note compares a specific result or method in both papers.
const readings: [Key, Key, ConnectionKind, string][] = [
  ['search', 'quantum', 'Method', 'SolEvolve evolves search programs and checks their candidate constructions. In the quantum-code study, finite constructions found by program search led to a family whose algebraic certificate could be checked in Lean.'],
  ['quantum', 'bound', 'Question', 'The discovery paper asks which code parameters can be attained with shared entanglement. The Singleton paper asks when a proposed inequality actually constrains those parameters and computes how far it can fail.'],
  ['search', 'problems', 'Method', 'Both evolve candidates and run executable checks. SolEvolve checks a combinatorial witness against constraints. EntropyMaG-1 records a problem’s parents and checks whether its verification program returns the proposed answer.'],
  ['search', 'symmetry', 'Method', 'SolEvolve saves witnesses for feasible constructions. The length-72 study preserves programs and outputs from searches that exclude proposed symmetries. Together they illustrate what a reader needs to check positive and negative search results.'],
  ['building', 'determinant', 'Structure', 'The building-up paper studies generator matrices of self-dual codes under extension and reduction. The determinant paper uses a binary generator matrix in systematic form to extract congruences for row weights and code length.'],
  ['building', 'symmetry', 'Structure', 'Removing two coordinates can recover a parent in a building-up construction. A proposed symmetry at length 72 also forces shorter codes, whose possible extensions can be tested. The reductions have different hypotheses.'],
  ['determinant', 'symmetry', 'Question', 'The determinant argument explains why a Type II length must be divisible by eight. Length 72 passes that arithmetic test. The symmetry paper narrows the possibilities for an extremal code at that length by excluding automorphisms.'],
  ['building', 'designs', 'Method', 'Both formalizations use Lean Comparator. In the building-up work the specification fixes the coordinate pairing. In the design work the challenge statements expose five cited theorems and one computational certificate as inputs.'],
  ['bound', 'designs', 'Method', 'The Singleton formalization identifies where classical MDS lengths enter as literature assumptions. The near-MDS formalization records its cited theorems and finite computation separately. Both make it possible to inspect the boundary of a machine-checked claim.'],
  ['building', 'quantum', 'Structure', 'Self-duality in the building-up paper is expressed through orthogonality of code generators. In the quantum-code paper the radical measures which vectors are orthogonal to the whole classical code and helps determine the required entanglement.'],
  ['sudoku', 'designs', 'Structure', 'Both turn a code into an incidence structure. In Sudoku, perfect codes define the regions a solution must fill. In the near-MDS construction, supports of minimum-weight codewords form blocks covering each four-point set equally often.'],
  ['sudoku', 'symmetry', 'Question', 'For Sudoku, allowed relabelings and board motions determine which solutions count as equivalent. At length 72 the question is which coordinate permutations can preserve one hypothetical code.'],
  ['designs', 'symmetry', 'Question', 'The near-MDS paper distinguishes two designs by showing that no relabeling identifies them. The length-72 paper asks which relabelings can carry a code back to itself.'],
  ['retrieval', 'figures', 'Method', 'A regulatory answer can depend on a linked provision outside the retrieved passage. A visual math answer can depend on an axis or spatial relation lost in transcription. Each study changes the evidence passed to the language model and evaluates the resulting answers.'],
  ['river', 'figures', 'Method', 'The river study compares TimeGPT with SARIMAX and DLinear at different horizons. The visual math study compares the hybrid system with standalone models across MathVision categories. Both use task-specific comparisons to locate where a model helps.'],
  ['alignment', 'agents', 'Question', 'The alignment study examines cases where a final answer hides important details of the reasoning process. The solver–falsifier study exposes an intermediate step to a critic and measures what that extra scrutiny costs.'],
  ['figures', 'problems', 'Question', 'The MathVision study asks how a solver handles existing problems whose figures carry information. EntropyMaG-1 approaches evaluation from the other side, constructing new problems and comparing model performance on seeds and descendants.'],
  ['agents', 'problems', 'Method', 'The falsifier challenges a proposed solution before it is accepted. EntropyMaG-1 checks a generated problem, solution, and answer before release. They apply criticism at different stages of a mathematical evaluation.'],
];

const shortTitles = new Map<string, string>(Object.values(entries));
export const mapPapers = [...publications, sudokuCitation].map(({ slug, title, topic, status, summary, year }) => ({
  slug, title, topic, status, summary, year, shortTitle: shortTitles.get(slug) ?? title,
}));
export const mapConnections = readings.map(([from, to, kind, note]) => ({
  from: entries[from][0], to: entries[to][0], kind, note,
}));
export type MapPaper = typeof mapPapers[number];
export type MapConnection = typeof mapConnections[number];
