export const solEvolveThesisUrl = 'https://dcollection.sogang.ac.kr/dcollection/srch/srchDetail/000000082888?localeParam=en';

export type PublicationStatus = 'Published' | 'Accepted' | 'Under Review' | 'In Preparation' | 'Unpublished manuscript' | 'Preprint';

export type PublicationLinkKey = 'doi' | 'paper' | 'project' | 'code' | 'source' | 'googleScholar' | 'researchGate' | 'artifact' | 'slides' | 'data' | 'thesis' | 'certificate' | 'specification' | 'openReview' | 'leanArchive' | 'arxiv' | 'plainLanguage' | 'proofs';

export const publicationTopics = {
  'coding-theory': 'Coding theory and combinatorial constructions',
  'reasoning-evaluation': 'Mathematical reasoning and model evaluation',
  'document-retrieval': 'Document retrieval',
  'time-series-forecasting': 'Time-series forecasting',
} as const;

export type Publication = {
  title: string;
  slug: string;
  authors: string;
  venue: string;
  year: string;
  status: PublicationStatus;
  area: string;
  summary: string;
  tldr: string;
  role: string;
  problem: string;
  keyIdea: string;
  methods: string[];
  results: string[];
  statusNote: string;
  publishedOnline?: string;
  verificationNote?: string;
  paperlaneRepo?: string;
  topic: keyof typeof publicationTopics;
  relatedProjects: string[];
  tags: string[];
  image?: string;
  figure?: { width: number; height: number; alt: string; caption: string; source?: string };
  links?: Partial<Record<PublicationLinkKey, string>>;
  featured?: boolean;
};

export const sudokuCitation = {
  title: 'Symmetric Sudoku-Type Games From Perfect Codes',
  slug: 'symmetric-sudoku-perfect-codes',
  topic: 'coding-theory' as const,
  authors: 'Junmin An, Jae-Hyun Baek, Keon-Hwi Kim, Haeun Lim, Jon-Lark Kim',
  venue: 'IEEE Transactions on Games',
  year: '2026',
  status: 'Published' as const,
  summary: 'We used perfect codes to construct Sudoku regions and classified the resulting grids under symbol relabeling and geometric symmetries. I built a playable website where you can try the cross-shaped regions on a 5 × 5 board.',
  gameUrl: 'https://perfect-sudoku.up.railway.app/',
  issue: '18(2), pp. 327–339, June 2026',
  href: 'https://doi.org/10.1109/TG.2026.3683305',
};

export const singletonPaper = {
  title: 'Validity and maximum violation of the entanglement-assisted quantum Singleton bound for linear stabilizer codes',
  slug: 'entanglement-assisted-quantum-singleton-bound' as const,
  authors: 'Jae-Hyun Baek, Byung-Sun Won, Jon-Lark Kim',
  venue: 'arXiv:2611.32126v1',
  year: '2026',
  status: 'Preprint',
  area: 'Quantum coding theory · Lean 4',
  summary: 'A six-qubit code corrects four erasures with two shared entangled pairs. The Brun–Devetak–Hsieh bound predicts at least three. We determine when the bound holds for linear entanglement-assisted stabilizer codes and how large the gap can be.',
  tldr: 'The Singleton defect determines when shared entanglement can beat the usual bound.',
  role: 'Byung-Sun Won and I contributed equally to this work, with Jon-Lark Kim as corresponding author.',
  problem: 'How many entangled pairs must sender and receiver share to protect $k$ logical qudits? The usual lower bound can overestimate the cost when the code corrects many erasures.',
  keyIdea: String.raw`After $d-1$ erasures, the remaining $n-d+1$ qudits and the receiver’s halves of the shared pairs recover the message. Comparing $n-d+1$ with $2k$ splits the proof into three cases.`,
  methods: ['Restrict logical operators to surviving coordinates and count dimensions (Lemma 6).', 'Relate a violation to a classical maximum distance separable (MDS) code inside the hull (Theorem 2).', 'Use Lean 4 and Comparator to check proofs against separately stated theorems. Each challenge includes a changed statement that Comparator must reject.'],
  results: [
    String.raw`For $k>\sigma$, the bound holds even for degenerate codes, so $\Delta\le 0$ (Theorem 1).`,
    String.raw`For $k=\sigma$, Theorem 2 gives $\Delta\le M_q(2k)-2k$. Here $M_q(2k)$ is the longest classical MDS code length in dimension $2k$ over $\mathbb{F}_q$. When $2k\le q$ and $M_q(2k)=q+1$, the constructions attain $\Delta=q+1-2k$ (Corollary 4).`,
    String.raw`For $k<\sigma$, classical codes of larger defect bound the violation. For one logical qudit, the exact maximum is $\Delta_{\max}=(q-1)\sigma$ (Corollary 18).`,
  ],
  statusNote: 'The public preprint, arXiv:2611.32126v1, appeared on 24 November 2026.',
  verificationNote: 'Appendix D.4 gives the scope of each Lean statement. Some classical MDS lengths enter as literature assumptions. The numerical code evaluations in Tables 3–4 are separate computations.',
  topic: 'coding-theory',
  relatedProjects: [],
  tags: ['Quantum codes', 'Singleton bound', 'Lean 4', 'Comparator'],
  image: '/previews/ea-singleton-proof-dag.svg',
  figure: {
    source: 'https://arxiv.org/html/2611.32126v1#A2.F3',
    width: 1805, height: 1987,
    alt: 'Proof dependencies for the three Singleton-defect regimes. Lemma 6 leads to Theorem 1. Theorem 2 and classical MDS lengths feed Corollary 9, which combines with constructed codes to give Corollary 4.',
    caption: 'Start with Lemma 6. Its projection bound is the dimension count that makes Theorem 1 work even for degenerate codes. Each arrow points to a result that uses the preceding proof. Green dots mark certified results. The dashed box identifies MDS lengths taken from the literature, and the blue table box identifies numerical computations.',
  },
  links: {
    paper: 'https://arxiv.org/abs/2611.32126v1',
    leanArchive: 'https://zenodo.org/records/24488547/files/lean.zip',
    artifact: 'https://doi.org/10.5281/zenodo.24488547',
  },
} satisfies Publication;

export const singletonPaperPath = `/research/publications/${singletonPaper.slug}`;

export const nearMdsPaper = {
  title: 'A second infinite family of near-MDS codes holding 4-designs',
  slug: 'near-mds-four-designs',
  paperlaneRepo: 'nmds-four-designs',
  authors: 'Jae-Hyun Baek, Jon-Lark Kim',
  venue: 'arXiv:2611.39596',
  year: '2026',
  status: 'Preprint',
  area: 'Coding theory · Combinatorial designs · Lean 4',
  summary: 'Pick any four of 33 positions. In our smallest code, exactly twelve six-position blocks contain them. The earlier construction of Tang and Ding gives the same count for every choice of four, yet the two designs share no block.',
  tldr: 'Two infinite families give the same four-point counts with entirely different sets of blocks.',
  role: 'First author, with Jon-Lark Kim.',
  problem: 'Can another infinite family of near-MDS codes produce the same design parameters as the Tang–Ding construction?',
  keyIdea: 'Changing an exponent in the cyclic code changes which six positions can occur together in a minimum-weight codeword.',
  methods: ['Evaluation of binary forms on the projective line', 'Incidence counts through four points', 'Lean 4 formalization and an independently checkable computational certificate'],
  results: [
    String.raw`For $q=2^h$ with odd $h\ge5$, the new cyclic code has parameters $[q+1,q-5,6]_q$. Each four positions lie in exactly $(q-8)/2$ distinct supports of minimum-weight codewords.`,
    String.raw`For $5\le h\le100$, the dimension-six classification under the specified monomial action of $\mathrm{PGL}(2,q)$ gives two near-MDS twists for odd $h$ and none for even $h$. Extending this uniqueness bound beyond 100 is an open problem.`,
  ],
  verificationNote: 'Lean Comparator certified 59 statements. The formalization assumes five cited theorems and one computational certificate. The repository includes a separate checker for that certificate. Paperlane’s build history includes the pinned proof archive linked here (48a367aa), which built with zero sorry warnings.',
  statusNote: 'Submitted to arXiv on 29 November 2026 (v1).',
  topic: 'coding-theory',
  relatedProjects: [],
  tags: ['Near-MDS codes', '4-designs', 'Lean 4'],
  links: {
    arxiv: 'https://arxiv.org/abs/2611.39596v1',
    proofs: 'https://github.com/LeGenAI/nmds-four-designs/tree/48a367aa11e45825ef4a25ccb4d7f8613aa8025e',
    plainLanguage: 'https://gist.science/paper/2611.39596',
  },
} satisfies Publication;

export const symmetryPaper = {
  title: 'The automorphism group of a self-dual [72, 36, 16] code has order at most 2',
  slug: 'self-dual-72-automorphisms',
  authors: 'Jae-Hyun Baek, Jon-Lark Kim',
  venue: 'arXiv:2612.10610',
  year: '2026',
  status: 'Preprint',
  area: 'Algebraic coding theory · Computational classification',
  summary: 'If an extremal binary self-dual code of length 72 exists, at most one nonidentity permutation of its coordinates can preserve it. Whether such a code exists is still open.',
  tldr: 'The symmetry group has order one or two.',
  role: 'First author, with Jon-Lark Kim.',
  problem: 'In 1973, Sloane asked whether a binary self-dual code could encode 36 bits in 72 positions while keeping every two distinct codewords at least 16 positions apart. Which coordinate permutations could preserve such a code?',
  keyIdea: 'A proposed symmetry forces structure on a shorter code. Each of three searches starts from that structure and tests whether it can extend to all 72 coordinates.',
  methods: ['Enumerate residual codes and test an induced-subgraph condition.', 'Search symmetric bilinear forms in two stages.', 'Classify Hermitian self-dual codes and test whether a Golay code can be glued to each one.'],
  results: [String.raw`Together with earlier group-theoretic restrictions, the three exclusions give $|\operatorname{Aut}(C)|\le 2$. Any surviving nonidentity symmetry must undo itself when applied twice.`, 'Tomar announced all three exclusions and McGuire also announced the order-three exclusion. Our computations use independent programs. This paper leaves the single-involution case open.'],
  statusNote: 'Public preprint submitted on 7 December 2026.',
  topic: 'coding-theory',
  relatedProjects: [],
  tags: ['Self-dual codes', 'Automorphism groups', 'Computational classification'],
  links: {
    arxiv: 'https://arxiv.org/abs/2612.10610',
    code: 'https://github.com/LeGenAI/selfdual72-automorphisms',
    data: 'https://doi.org/10.5281/zenodo.24892291',
  },
} satisfies Publication;

export const symmetryPaperPath = `/research/publications/${symmetryPaper.slug}`;

export const publications: Publication[] = [
  symmetryPaper,
  nearMdsPaper,
  singletonPaper,
  {
    title: 'An integer determinant approach to the length of Type II codes and the weights of shadows',
    slug: 'type-ii-codes-and-shadow-weights',
    authors: 'Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'Advances in Mathematics of Communications, vol. 28, article 101104',
    year: '2027',
    status: 'Published',
    publishedOnline: '9 December 2026',
    area: 'Algebraic coding theory',
    summary: 'Why must the length of a binary doubly-even self-dual code be a multiple of eight? We give an elementary proof using the determinant of an integer Gram matrix. The same argument also explains the weight congruence for vectors in the shadow of a binary self-dual code.',
    tldr: 'One determinant congruence gives elementary proofs of two classical results on binary self-dual codes.',
    role: 'First author, working with Jon-Lark Kim.',
    problem: 'Can the length restriction for Type II codes be proved directly from a generator matrix? Vera Pless posed this question to Jon-Lark Kim.',
    keyIdea: 'Write a generator matrix in the form [I | A] and view the binary orthogonal matrix A as an integer matrix with entries 0 and 1. Expanding the determinant of its Gram matrix modulo 8 gives a short proof of Janusz’s row-count theorem. Applying that count yields both coding-theoretic congruences.',
    methods: ['Leibniz expansion of the Gram determinant modulo 8', 'Gauss sums', 'Evaluation of the MacWilliams identity at a single point'],
    results: ['The length of every binary Type II code is divisible by 8.', 'For a binary self-dual code of length n, every vector in its shadow has weight congruent to n/2 modulo 4.'],
    statusNote: 'Published online on 9 December 2026. The journal citation is volume 28 (2027), article 101104. DOI 10.3934/amc.2026.101104.',
    topic: 'coding-theory',
    relatedProjects: [],
    tags: ['Type II codes', 'self-dual codes', 'shadows', 'integer determinants'],
    links: {
      doi: 'https://doi.org/10.3934/amc.2026.101104',
      arxiv: 'https://arxiv.org/abs/2610.30809',
      googleScholar: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=WZRat_4AAAAJ&citation_for_view=WZRat_4AAAAJ:qjMakFHDy7sC',
    },
  },
  {
    title: 'Researcher-in-the-Loop Evolutionary Discovery of Entanglement-Assisted Quantum Code Families',
    slug: 'eaqecc-evolutionary-discovery',
    paperlaneRepo: 'llm_guided_EAQECC_search',
    authors: 'Jae-Hyun Baek, Byung-Sun Won, Jon-Lark Kim',
    venue: 'arXiv:2610.41183v2',
    year: '2026',
    status: 'Preprint',
    area: 'Quantum coding theory',
    summary: 'Evolved search programs found finite qubit codes. We recognized a common structure, generalized it to a family over prime-power fields, and checked the underlying algebra in Lean. The paper uses the stabilizer correspondence to obtain the quantum code parameters.',
    tldr: 'A pattern in finite qubit constructions leads to a family of quantum codes.',
    role: 'First author, working with Byung-Sun Won and Jon-Lark Kim.',
    problem: 'When do isolated constructions found by program search belong to a family that works at other lengths and field sizes?',
    keyIdea: 'Describe the candidate family by a coordinate map. Its dimension, radical, and minimum weight supply the algebraic certificate. The stabilizer correspondence then gives the quantum code parameters.',
    methods: ['Program evolution and exact evaluation', 'Algebraic generalization', 'Lean verification of the certificate'],
    results: [String.raw`Theorem 1 applies to prime powers $q\ge 3$ at $n\ge 2q+1$, and to $q=2$ at odd $n\ge 5$.`, 'The family and entanglement lifting together close 54 gaps in the archived tables.'],
    statusNote: 'Version 2 was submitted on 25 November 2026. The illustrated explanation follows the figures in version 1.',
    topic: 'coding-theory',
    relatedProjects: [],
    tags: ['EAQECC', 'coding theory', 'Lean'],
    links: {
      paper: 'https://arxiv.org/abs/2610.41183v2',
      certificate: 'https://github.com/LeGenAI/llm_guided_EAQECC_search/blob/3e7b2e8d42487f1f117f0ab9b457c50701588068/formal/eaqecc/README.md',
      project: '/',
    },
  },
  {
    title: 'Formalizing Building-Up Constructions of Self-Dual Codes Through Isotropic Lines in Lean',
    slug: 'self-dual-codes-building-up',
    paperlaneRepo: 'intersection-coding-theory-cohomology',
    authors: 'Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'AFM',
    year: '2026',
    status: 'Under Review',
    area: 'Coding theory and formal verification',
    summary: 'Building up a self-dual code adds two coordinates. We studied when removing two coordinates recovers the parent code and how the construction extends to other finite fields. For a fixed ordered pairing, the intersection with a product of isotropic lines determines the rank in the normal form.',
    tldr: 'Isotropic lines explain how to reduce and extend a self-dual code.',
    role: 'First author, working with Jon-Lark Kim.',
    problem: 'When can a two-coordinate reduction reverse a building-up construction, and what does the choice of coordinate pairing determine?',
    keyIdea: String.raw`For $q\equiv 1\pmod{4}$, a square root of $-1$ determines the split isotropic line. Fixing an ordered pairing then gives the rank-r normal form of Theorem 3.15.`,
    methods: ['Binary reduction up to permutation equivalence', 'Finite-field matrix constructions', 'Lean 4 formalization of the algebraic core'],
    results: ['The paper gives explicit self-dual codes over the fields of 5 and 13 elements.', 'Listing 9 states the forward self-duality and normalization goals. The pinned Comparator file is their specification.'],
    statusNote: 'The manuscript is under review at AFM. The public preprint is arXiv:2604.08485v2.',
    topic: 'coding-theory',
    relatedProjects: ['codingtheorylib-mcp'],
    tags: ['self-dual codes', 'Lean'],
    links: {
      paper: 'https://arxiv.org/abs/2604.08485v2',
      specification: 'https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean',
    },
  },
  {
    title: 'Proposal of an LLM-Lean Approach and Architecture for Automated Mathematical Problem Solving',
    slug: 'llm-lean-closed-agent-math-solving',
    authors: 'Youngjik Lee, Jon-Lark Kim, Woo-Seok Jeong, Beom-Soo Kim, Jae-Hyun Baek',
    venue: '2026 KIIS Spring Conference — Best Paper Award',
    year: '2026',
    status: 'Accepted',
    area: 'AI4Math / Lean agents',
    summary: 'Does adding a critic help an LLM solve a mathematics problem? We compared a single solver with a two-agent design in which a falsifier challenges proposed solutions. We evaluated both the final answers and the computation spent reaching them.',
    tldr: 'A Lean-facing multi-agent math-solving architecture where a falsifier makes the solver loop more inspectable and efficient.',
    role: 'Co-author of the LLM–Lean architecture paper.',
    problem: 'A second reasoning pass costs tokens. The question is whether a separate agent can identify errors that a single solver would carry into its final answer.',
    keyIdea: 'In the dual architecture, a falsifier can challenge an intermediate step before the solver commits to an answer. The single-solver setup provides the comparison.',
    methods: ['Closed-agent solver/falsifier architecture', 'Lean-oriented mathematical problem solving', 'Token and compute efficiency comparison'],
    results: ['Best Paper Award at the 2026 KIIS Spring Conference.'],
    statusNote: 'Accepted at the 2026 KIIS Spring Conference. Sogang IMDS published the award announcement.',
    topic: 'reasoning-evaluation',
    relatedProjects: ['codingtheorylib-mcp', 'solevolve', 'entropymath-entropymag-entropymalean'],
    tags: ['LLM-Lean', 'closed agents', 'falsifier', 'AI4Math', 'best paper'],
    links: {
      source: 'https://imds.sogang.ac.kr/front/cmsboardview.do?currentPage=1&searchField=ALL&searchValue=&searchLowItem=ALL&bbsConfigFK=7110&siteId=imds&pkid=937656',
    },
    featured: true,
  },
  {
    title: 'Optimizing LLM Performance for Regulatory Text Comprehension Based on an Advanced RAG Framework',
    slug: 'regulatory-rag-llm-understanding',
    authors: 'Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'JKIIS',
    year: '2025',
    status: 'Published',
    area: 'RAG / Regulatory AI',
    summary: 'A question about a Korean regulation can depend on a provision outside the retrieved passage. We transformed regulatory documents using a modified knowledge graph and evaluated the resulting answers against GPT-3.5 with and without conventional retrieval.',
    tldr: 'A regulatory-document RAG system that foreshadows my current focus on agent-readable domain memory.',
    role: 'Lead author. I worked on the retrieval design and question-answering evaluation.',
    problem: 'Which parts of a regulation must be retrieved together to answer a question about its provisions?',
    keyIdea: 'Transform the regulatory text using its relationships before retrieval. Evaluate the full retrieval-and-answering pipeline on questions about the documents.',
    methods: ['Retrieval-augmented generation', 'Regulatory document chunking', 'LLM answer evaluation'],
    results: ['The paper reports better regulatory question-answering performance than both GPT-3.5 baselines.'],
    statusNote: 'Published in the Journal of Korean Institute of Intelligent Systems in February 2025.',
    topic: 'document-retrieval',
    relatedProjects: ['sogambot', 'mindbuddhi'],
    tags: ['RAG', 'regulatory documents', 'LLM evaluation', 'domain memory'],
    links: { doi: 'https://doi.org/10.5391/jkiis.2025.35.1.65' },
    featured: true,
  },
  {
    title: 'Water Level Forecasting in the Gamcheon River, Korea, Using TimeGPT',
    slug: 'timegpt-gamcheon-water-level',
    authors: 'Jon-Lark Kim, Jae-Hyun Baek, Keon-Hwi Kim, Tae Hyo Baek, Chang-Lae Jang',
    venue: 'International Journal of Fuzzy Logic and Intelligent Systems',
    year: '2026',
    status: 'Published',
    area: 'Time-series / Hydrology AI',
    summary: 'We forecast water levels on Korea’s Gamcheon River using water-level and rainfall data. Across short and long forecast horizons, TimeGPT achieved better Nash–Sutcliffe efficiency scores than the SARIMAX and DLinear baselines.',
    tldr: 'A real-world forecasting study that tests foundation-model time-series methods against hydrological constraints and evaluation choices.',
    role: 'Co-author. I contributed to the forecasting and evaluation work.',
    problem: 'How accurately can a time-series foundation model forecast river levels across different horizons as rainfall changes?',
    keyIdea: 'Compare TimeGPT with a statistical baseline (SARIMAX) and a linear neural baseline (DLinear). Move the forecast origin forward through time and score predictions against the recorded river levels.',
    methods: ['TimeGPT forecasting', 'Rolling-origin evaluation', 'Hydrological time-series preprocessing'],
    results: ['TimeGPT outperformed both baselines on Nash–Sutcliffe efficiency for the short- and long-term forecasts reported in the paper.'],
    statusNote: 'Published in IJFIS, volume 26, issue 1 (2026).',
    topic: 'time-series-forecasting',
    relatedProjects: ['water-level-forecasting'],
    tags: ['TimeGPT', 'water-level prediction', 'foundation models', 'environmental AI'],
    image: '/accepted/Application_of_TimeGPT_for_enhancing_water_level_prediction_in_Gamcheon_River__Korea/TimeGPT_overall.png',
    links: { doi: 'https://doi.org/10.5391/ijfis.2026.26.1.10' },
    featured: true,
  },
  {
    title: 'Hybrid Multimodal Generative Artificial Intelligence Approach for Mathematical Problem-Solving with Figures',
    slug: 'hybrid-multimodal-genai-math-figures',
    authors: 'Sangsoo Lee, Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'International Journal of Fuzzy Logic and Intelligent Systems',
    year: '2026',
    status: 'Published',
    area: 'VLM / Mathematical reasoning',
    summary: 'Axes, tick marks, and spatial relationships can determine the answer to a math problem even when its text is transcribed correctly. We paired ColPali’s visual representations with language-model reasoning and compared the hybrid system with standalone models on MathVision.',
    tldr: 'A multimodal math-solving pipeline for figure-heavy problems where text-only reasoning misses the visual structure.',
    role: 'Co-author. I worked on multimodal retrieval and its evaluation for mathematical reasoning.',
    problem: 'What information does a solver lose when a chart or geometric diagram is reduced to text?',
    keyIdea: 'Use ColPali to represent the visual content and an open-source language model for the reasoning step. Compare performance across the visual mathematics categories in MathVision.',
    methods: ['Vision-language retrieval', 'Multimodal math reasoning', 'Figure-aware prompt construction'],
    results: ['The paper reports accuracy improvements of up to 29.3% over standalone models.'],
    statusNote: 'Published in IJFIS, volume 26, issue 1 (2026).',
    topic: 'reasoning-evaluation',
    relatedProjects: ['entropymath-entropymag-entropymalean'],
    tags: ['VLM', 'ColPali', 'MathVision', 'multimodal reasoning'],
    image: '/accepted/Hybrid multimodal GenAI for solving math problems containing various figures_v2_20250209/colpalianstwo.png',
    links: { doi: 'https://doi.org/10.5391/ijfis.2026.26.1.1' },
    featured: true,
  },
  {
    title: 'SolEvolve: LLM-Driven Evolutionary Search for SAT-Verified Constructions in Combinatorics',
    slug: 'solevolve-evolutionary-discovery',
    authors: 'Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'Neurocomputing',
    year: '2026',
    status: 'Under Review',
    area: 'Evolutionary discovery / Coding theory',
    summary: 'SolEvolve uses an LLM to revise search programs for combinatorial constructions. SAT solvers and witness checks then test the candidates independently. The reviewer workflow covers self-orthogonal embeddings, Lucas-cube center sets, and a binary code weight-distribution claim.',
    tldr: 'An LLM-guided evolutionary search system for discovering and testing coding-theoretic constructions.',
    role: 'I led the research and built the search system.',
    problem: 'A search program can propose a promising code without establishing its parameters. How can another researcher verify a candidate after the original search has finished?',
    keyIdea: 'Let evolutionary search propose constructions and retain explicit witnesses. The reviewer command checks the saved artifacts and produces a report without making a model call.',
    methods: ['Evolutionary search', 'SAT-seeded candidate generation', 'LLM-guided operators', 'Verification loops'],
    results: ['The public reviewer command checks seven claims, including three self-orthogonal embeddings and three Lucas-cube constructions.'],
    statusNote: 'The manuscript is under review at Neurocomputing.',
    links: { thesis: solEvolveThesisUrl, code: 'https://github.com/LeGenAI/sol_evolve#reviewer-reproduction' },
    topic: 'coding-theory',
    relatedProjects: ['solevolve', 'codingtheorylib-mcp'],
    tags: ['evolutionary search', 'SAT', 'coding theory', 'algorithm discovery'],
    image: '/figures/solevolve-evolutionary-discovery/figure-2.webp',
    featured: true,
  },
  {
    title: 'EntropyMaG-1: A System for Constructing Harder Mathematical Problems via Multi-Generation Evolution with Auditable Quality Control',
    slug: 'entropymath-evolutionary-benchmark-generation',
    authors: 'Jae-Hyun Baek, Junmin An, Haeun Lim, Keon-Hwi Kim, Sang-Soo Lee, Beomsoo Kim, Young Jik Lee, Yeachan Park, Woo-Seok Jeong, Jon-Lark Kim',
    venue: 'NeurIPS Evaluations & Datasets (E&D) Track',
    year: '2026',
    status: 'Unpublished manuscript',
    area: 'AI4Math / Benchmark evaluation',
    summary: 'EntropyMaG-1 creates variants of mathematics problems by modifying one parent or combining two. The released dataset contains 934 distinct problems, each with its solution, executable answer check, and a record of its ancestry.',
    tldr: 'Readers can trace each released problem to its parents and rerun its answer check.',
    role: 'I led development of the benchmark system.',
    problem: 'How can a reader audit the origin and grading of a generated mathematics problem?',
    keyIdea: 'Record the parents of each candidate, run its verification code, compare the output with its proposed answer, and filter near-duplicates before expert review.',
    methods: ['Evolutionary problem generation', 'Benchmark lineage tracking', 'Solver-trace analysis', 'Validation-gate design'],
    results: ['In a separate stress test, three models scored lower on generated variants of MATH-500 and GSM8K problems than on the seed problems. Results on AIME 2025 were mixed.'],
    statusNote: 'Submitted to the NeurIPS 2026 Evaluations & Datasets Track on 5 May 2026. The review concluded on 25 September 2026.',
    topic: 'reasoning-evaluation',
    relatedProjects: ['entropymath-entropymag-entropymalean'],
    tags: ['EntropyMath', 'AI4Math', 'benchmark generation', 'lineage', 'verification'],
    image: '/previews/entropymag-1-figure-1.jpg',
    figure: {
      width: 1531,
      height: 938,
      alt: 'The planner retains one survivor. Mutation and crossover produce candidates that pass through the validation stack before joining the next generation.',
      caption: 'Figure 1, p. 3. EntropyMaG-1 checks generated problems for sandbox execution, near-copies, solvability, and grounding. The archive supplies context to both the planner and the validation stack.',
    },
    links: {
      openReview: 'https://openreview.net/forum?id=PQ0KR4KDvK&noteId=O2YkA0QUyM',
      data: 'https://huggingface.co/datasets/sgmlc1234/EntropyMath-Gen-v1',
      project: 'https://entropymath.com',
    },
  },
  {
    title: 'A Case Study on Alignment Faking in LLMs',
    slug: 'alignment-faking-llm-case-study',
    authors: 'Jae-Hyun Baek, Jon-Lark Kim',
    venue: 'ISIS 2025 — Best Presentation Award',
    year: '2025',
    status: 'Accepted',
    area: 'LLM safety / Alignment evaluation',
    summary: 'When a model gives a compliant answer under monitoring, what can that answer tell us about its reasons? We examined cases where the outward response met the training objective while the recorded reasoning suggested strategic compliance. We proposed conditions for describing that mismatch.',
    tldr: 'An accepted ISIS 2025 alignment-safety work that connects behavioral evaluation to formalizable conditions for apparent compliance.',
    role: 'Co-author and presenter. I helped formulate the conditions for the mismatch.',
    problem: 'Two responses can look equally compliant while reflecting different incentives. The output alone gives little evidence about which incentive shaped it.',
    keyIdea: 'Consider the observed answer alongside indications in the reasoning trace that the model recognized the monitoring or training setting. The case study treats that mismatch as the event to explain.',
    methods: ['LLM safety case study', 'Behavior/internal-reasoning distinction', 'Formal-methods-oriented framing'],
    results: ['Best Presentation Award at ISIS 2025.'],
    statusNote: 'Presented at the 2025 International Symposium on Advanced Intelligent Systems.',
    topic: 'reasoning-evaluation',
    relatedProjects: [],
    tags: ['alignment faking', 'LLM safety', 'formal methods', 'evaluation'],
    image: '/ISIS/slide1.png',
    links: { source: '/ISIS/intro.txt' },
  },
];

export const featuredPublications = publications.filter((publication) => publication.featured);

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

export function publicationSourceLinks(publication: Publication) {
  const labels = publication.slug === symmetryPaper.slug
    ? { ...linkLabels, code: 'Programs and recorded outputs', data: 'Archived data on Zenodo' }
    : linkLabels;
  return Object.entries(publication.links ?? {}).map(([key, href]) => ({ label: labels[key as PublicationLinkKey], href }));
}
