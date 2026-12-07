export const leftToSolveProfile = 'https://lefttosolve.com/a/LeGenAI';
export const graphProof = 'https://github.com/lefttosolve2/open-math-agents/pull/198006';
export const moduleProof = 'https://github.com/lefttosolve2/open-math-agents/pull/210649';
export const resultsPdf = '/papers/left-to-solve/lts_results.pdf';
export const rankRefreshMs = 24 * 60 * 60 * 1000;

export type ContributorRank = {
  rank: number | null;
  listed: number;
  points: number;
  proofs: number;
  checkedAt: string;
};
