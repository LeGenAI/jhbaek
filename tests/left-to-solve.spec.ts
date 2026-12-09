import { expect, test } from '@playwright/test';
import { parseContributorRank } from '../src/lib/contributor-rank';
import { rankRefreshMs } from '../src/data/left-to-solve';

test('reads both rank states and rejects an incomplete leaderboard', () => {
  function profile(position: string) {
    return `<main><h1>@LeGenAI</h1><aside class="rankcard"><div class="k">Rank among 500</div><div class="rank">${position}</div><div class="rankkpis"><div><b>201</b><span>points</span></div><div><b>3</b><span>Lean proofs</span></div></div></aside></main>`;
  }
  expect(parseContributorRank(profile('—<span>not ranked yet</span>')).rank).toBeNull();
  expect(parseContributorRank(profile('#480<span>by points</span>'))).toMatchObject({ rank: 480, listed: 500, points: 201, proofs: 3 });
  expect(() => parseContributorRank(profile(''))).toThrow();
});

test('shows the graph cards and refreshes the contributor rank on an open page', async ({ page }) => {
  await page.clock.install();
  let rank: number | null = null;
  await page.route('**/api/left-to-solve', route => route.fulfill({
    json: { rank, listed: 500, points: 201, proofs: 3, checkedAt: new Date().toISOString() },
  }));
  await page.goto('/');
  await expect(page.getByText('Outside the top 500', { exact: false })).toBeVisible();
  await expect(page.getByText('Card 3', { exact: true })).toBeVisible();
  rank = 480;
  await page.clock.fastForward(rankRefreshMs + 1000);
  await expect(page.getByText('Rank #480 of 500', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Explore all 10 problems' }).click();
  await expect(page).toHaveURL(/\/research\/left-to-solve$/);
  const problems = page.getByRole('article');
  await expect(problems).toHaveCount(10);
  await expect(page.getByText('Equivariant maps · Merged disproof')).toBeVisible();
  await expect(page.getByRole('link', { name: /47 pages/ })).toHaveAttribute('href', '/papers/left-to-solve/lts_results.pdf');
  await expect(page.getByRole('link', { name: /@LeGenAI/ })).toHaveAttribute('href', 'https://lefttosolve.com/a/LeGenAI');
  const index = page.getByRole('navigation', { name: 'Problem index' });
  await expect(index.getByRole('link')).toHaveCount(10);
  await index.getByRole('link', { name: 'Irreducible representations' }).click();
  await expect(problems.last().getByRole('heading')).toBeInViewport();
  await expect(problems.last().getByRole('link', { name: /Lean submission/ })).toHaveAttribute('href', /pull\/234547$/);
  await expect(problems.last().getByRole('link', { name: 'Original question' })).toHaveAttribute('target', '_blank');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('each problem shows its original proof diagram and opens a zoomable view', async ({ page }) => {
  await page.goto('/research#left-to-solve');
  await page.locator('#left-to-solve').getByRole('link', { name: 'Explore all 10 problems' }).click();
  const problems = page.getByRole('article');
  const names = ['graph-reconstruction', 'permutation-module', 'equivariant-extension', 'fourier-multiplier', 'balanced-partitions', 'free-group-words', 'projective-line', 'markov-tail', 'monad-morphisms', 'irreducible-representation'];
  for (const [index, name] of names.entries()) {
    const figure = problems.nth(index).getByRole('figure');
    const image = figure.getByRole('img');
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute('src', '/figures/left-to-solve/' + name + '.svg');
    await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await figure.getByRole('link', { name: 'Open full-size figure' }).click();
    const viewer = page.getByRole('dialog');
    await expect(viewer).toBeVisible();
    await viewer.getByRole('button', { name: 'Zoom in' }).click();
    await expect(viewer.getByLabel('Zoom level')).toHaveText('2×');
    await viewer.getByRole('button', { name: 'Close' }).click();
    await expect(viewer).toHaveCount(0);
    await expect(page).toHaveURL(/\/research\/left-to-solve$/);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
