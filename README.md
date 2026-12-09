# Jae-Hyun Baek · 백재현

I study error-correcting codes at Sogang University. My recent work uses Lean to check algebraic constructions and deterministic solvers to verify codes found through program search. [Research portfolio](https://jhbaek.deep-fountain.com/research)

[Google Scholar](https://scholar.google.com/citations?user=WZRat_4AAAAJ&hl=en) · [ResearchGate](https://www.researchgate.net/profile/Jae-Hyun-Baek/research)

## Selected research

- **Symmetries of a self-dual [72, 36, 16] code.** With Jon-Lark Kim, I proved that if this code exists, its automorphism group has order at most two. [The three exclusions](https://jhbaek.deep-fountain.com/research/publications/self-dual-72-automorphisms) · [Preprint](https://arxiv.org/abs/2612.10610) · [Programs and recorded checks](https://github.com/LeGenAI/selfdual72-automorphisms)

- **[The entanglement-assisted Singleton bound](https://jhbaek.deep-fountain.com/research/publications/entanglement-assisted-quantum-singleton-bound).** Byung-Sun Won and I contributed equally to this work with Jon-Lark Kim. We determine when the bound holds for linear stabilizer codes and how far it can fail. Figure 3 maps the proofs and marks the classical MDS lengths supplied by the literature. [Preprint](https://arxiv.org/abs/2611.32126v1) · [Lean archive](https://doi.org/10.5281/zenodo.24488547)
- **Entanglement-assisted quantum codes.** Our construction and entanglement lifting close 54 gaps in archived code tables. Lean checks the algebraic certificate for Theorem 1. [Preprint](https://arxiv.org/abs/2610.41183v2) · [Lean certificate](https://github.com/LeGenAI/llm_guided_EAQECC_search/blob/3e7b2e8d42487f1f117f0ab9b457c50701588068/formal/eaqecc/README.md)
- **Building up self-dual codes.** With Jon-Lark Kim, I studied how to extend a self-dual code by two coordinates. The pinned Comparator file records the two Lean goals for the fixed-pairing normal form in Theorem 3.15 of v2. [Preprint](https://arxiv.org/abs/2604.08485v2) · [Comparator specification (v2)](https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean)
- **SolEvolve.** The manuscript is under review at Neurocomputing. I built a search system for combinatorial constructions. The reviewer command checks bundled witnesses, including Lucas-cube center sets, without an LLM API key. [Master’s thesis at Sogang University](https://dcollection.sogang.ac.kr/dcollection/srch/srchDetail/000000082888?localeParam=en) · [Reviewer reproduction](https://github.com/LeGenAI/sol_evolve#reviewer-reproduction)

## Run the portfolio locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000/research](http://localhost:3000/research). Run `npm run build` for the production build.

## Updating the research map

Every entry in `src/data/publications.ts` appears as a selectable node, including papers with no curated connections. To draw a reading path, add the pair to `readings` in `src/data/research-map.ts` with a short title, the reused result or specific method, structure or question the papers share, and a source for each end of the arrow. Dagre updates the layout. CI checks the endpoints, source links and acyclicity.

## Browser tests

Install Chromium with `npx playwright install chromium`. After building, run `npm run test:e2e` to test the local site at phone, tablet, and desktop widths. To test a Railway deployment, set `E2E_BASE_URL=https://jhbaek.deep-fountain.com` when running the same command.
