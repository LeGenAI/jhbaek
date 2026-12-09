import { expect, test } from '@playwright/test';
import { Graph, graphlib } from '@dagrejs/dagre';
import { mapConnections, mapPapers } from '../src/data/research-map';
import { publications, sudokuCitation } from '../src/data/publications';

test('reading connections form a DAG over the public catalog', () => {
  const ids = mapPapers.map(p => p.slug);
  expect(ids.sort()).toEqual([...publications, sudokuCitation].map(p => p.slug).sort());
  const graph = new Graph();
  for (const id of ids) graph.setNode(id);
  for (const c of mapConnections) {
    expect(ids).toContain(c.from);
    expect(ids).toContain(c.to);
    expect(graph.hasEdge(c.from, c.to)).toBe(false);
    expect(c.note.trim()).not.toBe('');
    expect(c.sources).toHaveLength(2);
    for (const [, url] of c.sources) expect(url).toMatch(/^https:\/\//);
    graph.setEdge(c.from, c.to);
  }
  expect(graphlib.alg.findCycles(graph)).toEqual([]);
});

test('a reader can explore an arrow, move a paper, zoom and open both sources', async ({ page }) => {
  await page.goto('/research');
  const map = page.getByRole('region', { name: 'Interactive research map' });
  await map.getByRole('button', { name: /All papers/ }).click();
  const cards = map.locator('.react-flow__node');
  await expect(cards).toHaveCount(mapPapers.length);
  expect((await cards.evaluateAll(nodes => nodes.map(n => n.getAttribute('data-id')))).sort())
    .toEqual(mapPapers.map(p => p.slug).sort());
  await expect(map.locator('.react-flow__edge')).toHaveCount(mapConnections.length);

  await map.getByRole('button', { name: 'Focus' }).click();
  await expect(cards).toHaveCount(2);
  const card = map.locator('.react-flow__node.map-active');
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  const box = (await card.boundingBox())!;
  const initial = await card.getAttribute('style');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 18, box.y + box.height / 2 + 22, { steps: 5 });
  await page.mouse.up();
  await expect(card).not.toHaveAttribute('style', initial!);

  await map.getByRole('button', { name: /All papers/ }).click();
  const edge = mapConnections.find(c => c.from === 'eaqecc-evolutionary-discovery' && c.to === 'entanglement-assisted-quantum-singleton-bound')!;
  await map.locator(`.react-flow__edge[data-id="${edge.from}:${edge.to}"]`).focus();
  await page.keyboard.press('Enter');
  await expect(map.getByText(edge.note)).toBeVisible();
  await map.getByRole('button', { name: 'Focus' }).click();
  await expect(cards).toHaveCount(2);
  await expect(map.locator('.map-articles a')).toHaveCount(2);
  const viewport = map.locator('.react-flow__viewport');
  await expect(map.locator('.react-flow__edge-path')).toBeAttached();
  const transform = await viewport.getAttribute('style');
  await map.getByRole('button', { name: /zoom in/i }).click();
  await expect(viewport).not.toHaveAttribute('style', transform!);
  await map.locator(`.map-reading a[href="/research/publications/${edge.to}"]`).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(mapPapers.find(p => p.slug === edge.to)!.title);
});

test('the canvas and controls keep the site palette under both system themes', async ({ page }) => {
  await page.goto('/research');
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme });
    const flow = page.locator('.map-canvas .react-flow');
    await expect(flow).toHaveCSS('color-scheme', 'light');
    await expect(flow).toHaveCSS('background-color', 'rgb(248, 247, 239)');
    await expect(flow.locator('.react-flow__background')).toHaveCSS('background-color', 'rgb(248, 247, 239)');
    await expect(flow.getByRole('button', { name: /zoom in/i })).toHaveCSS('background-color', 'rgb(255, 254, 248)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('a paper without a reading path is a selectable node in both views', async ({ page }) => {
  await page.goto('/research');
  const map = page.getByRole('region', { name: 'Interactive research map' });
  const connected = new Set<string>(mapConnections.flatMap(c => [c.from, c.to]));
  const independent = mapPapers.find(p => !connected.has(p.slug));
  test.skip(!independent, 'Every paper in this catalog has a reading path');
  const paper = independent!;
  await expect(map.getByRole('button', { name: /All papers/ })).toHaveAttribute('aria-pressed', 'true');
  await map.locator(`.react-flow__node[data-id="${paper.slug}"]`).click();
  await expect(map.getByLabel('Paper', { exact: true })).toHaveValue(paper.slug);
  await expect(map.getByText(paper.summary)).toBeVisible();
  await map.getByRole('button', { name: 'Focus' }).click();
  await expect(map.locator('.react-flow__node')).toHaveCount(1);
  await expect(map.locator('.react-flow__edge')).toHaveCount(0);
  await map.getByRole('link', { name: 'Read article: ' + paper.title }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(paper.title);
});
