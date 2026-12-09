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
  await expect(map.locator('.react-flow__edge')).toHaveCount(mapConnections.length);

  await map.getByRole('button', { name: 'One connection' }).click();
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
  await map.getByRole('button', { name: 'One connection' }).click();
  await expect(cards).toHaveCount(2);
  await expect(map.locator('.map-reading a')).toHaveCount(2);
  const viewport = map.locator('.react-flow__viewport');
  await expect(map.locator('.react-flow__edge-path')).toBeAttached();
  const transform = await viewport.getAttribute('style');
  await map.getByRole('button', { name: /zoom in/i }).click();
  await expect(viewport).not.toHaveAttribute('style', transform!);
  await map.locator(`.map-reading a[href="/research/publications/${edge.to}"]`).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(mapPapers.find(p => p.slug === edge.to)!.title);
});
