import { expect, test, type Locator, type Page } from '@playwright/test';
import { publicationTopics, publications, sudokuCitation } from '../src/data/publications';

async function expectPageFits(page: Page) {
  await expect.poll(() => page.evaluate(() =>
    document.documentElement.scrollWidth <= document.documentElement.clientWidth
  )).toBe(true);
}

test('CV entry exposes the papers, proofs and reviewer instructions', async ({ page }) => {
  const response = await page.goto('/research');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Selected Research in Formal Verification');
  await expect(page.locator('#singleton-bound h2 a')).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('link', { name: /Proof map and results|SolEvolve manuscript details/ })).toHaveCount(0);
  const links = {
    'Lean certificate': 'https://github.com/LeGenAI/llm_guided_EAQECC_search/blob/3e7b2e8d42487f1f117f0ab9b457c50701588068/formal/eaqecc/README.md',
    'EAQECC preprint': 'https://arxiv.org/abs/2610.41183v2',
    'Comparator specification (v2)': 'https://github.com/LeGenAI/intersection-coding-theory-cohomology/blob/9c2c4a2ce24552dd57b69fbb5a7f0c071d120d5b/Formalization/Verification/Comparator/QaryRankBoxedNormalizationChallenge.lean',
    'Self-dual codes preprint': 'https://arxiv.org/abs/2604.08485v2',
    'Reviewer reproduction': 'https://github.com/LeGenAI/sol_evolve#reviewer-reproduction',
  };
  for (const [label, href] of Object.entries(links)) {
    const link = page.locator('article[id]').getByRole('link', { name: label });
    await expect(link).toHaveAttribute('href', href);
    expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  await expectPageFits(page);
  await page.getByRole('link', { name: 'Publications', exact: true }).click();
  const ieeeUrl = 'https://doi.org/10.1109/TG.2026.3683305';
  const entries = page.locator('#publications li');
  await expect(entries.first()).toContainText('Published');
  const papers = [...publications, sudokuCitation];
  await expect(entries).toHaveCount(papers.length);
  for (const [topic, title] of Object.entries(publicationTopics)) {
    const group = page.getByRole('region', { name: title, exact: true });
    const items = papers.filter((paper) => paper.topic === topic);
    const years = [...new Set(items.map((paper) => paper.year))].sort().reverse();
    await expect(group.getByRole('heading', { level: 4 })).toHaveText(years);
    for (const paper of items) {
      const yearList = group.getByRole('list', { name: paper.year, exact: true });
      const entry = yearList.getByRole('listitem').filter({ has: page.getByRole('link', { name: paper.title, exact: true }) });
      await expect(entry.getByText(paper.summary, { exact: true })).toBeVisible();
    }
  }
  const topicsNav = page.getByRole('navigation', { name: 'Publication topics' });
  await topicsNav.getByRole('link', { name: 'Document retrieval' }).click();
  await expect(page.getByRole('heading', { name: 'Document retrieval', exact: true })).toBeInViewport();
  await expectPageFits(page);
  await expect(entries.filter({ hasText: 'Shortest Self-Orthogonal Embeddings' })).toHaveCount(0);
  await page.getByRole('link', { name: /Sudoku/i }).click();
  await expect(page).toHaveURL(/publications\/symmetric-sudoku-perfect-codes$/);
  await expect(page.getByRole('link', { name: 'Play Perfect Sudoku' })).toHaveAttribute('href', 'https://perfect-sudoku.up.railway.app/');
  await expect(page.getByText('Junmin An, Jae-Hyun Baek, Keon-Hwi Kim, Haeun Lim, Jon-Lark Kim')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Read on IEEE Xplore' })).toHaveAttribute('href', ieeeUrl);
  await expect(page.locator('#figures a[href="' + ieeeUrl + '"]')).toHaveCount(7);
  await expect(page.locator('main a[href*="arxiv"]')).toHaveCount(0);
  await expectPageFits(page);
  await page.getByRole('link', { name: 'Back to research' }).click();
  await expect(page.locator('#eaqecc')).toBeVisible();
  await page.goto('/research/publications/shortest-self-orthogonal-embeddings-binary-codes');
  await expect(page).toHaveURL(/publications\/solevolve-evolutionary-discovery$/);
});

test('publication rows expose source badges and omit submission-only records', async ({ page }) => {
  await page.goto('/research');
  for (const row of await page.locator('#publications li').all()) {
    await expect(row.locator('a.research-source-badge').first()).toBeVisible();
  }
  await expect(page.locator('main')).not.toContainText(/Physical Review A|BMC|AY13069/);
  const privatePath = '/research/publications/mekanet-tiling-enhanced-semisupervised-megakaryocytes';
  await expect(page.locator(`a[href="${privatePath}"]`)).toHaveCount(0);
  const sitemap = await page.goto('/sitemap.xml');
  expect(sitemap?.status()).toBe(200);
  expect(await sitemap!.text()).not.toContain(privatePath);
  expect((await page.goto(privatePath))?.status()).toBe(404);
});

test('AMC lists the determinant paper by citation year and links its published version first', async ({ page }) => {
  await page.goto('/research');
  const entry = page.getByRole('list', { name: '2027', exact: true }).locator('#publication-type-ii-codes-and-shadow-weights');
  await expect(entry).toContainText('vol. 28, article 101104 · Published online on 9 December 2026');
  await entry.getByRole('link').first().click();
  const sources = page.locator('main > header').getByRole('link');
  await expect(sources.first()).toHaveAttribute('href', 'https://doi.org/10.3934/amc.2026.101104');
  await expect(sources.first()).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('link', { name: 'arXiv preprint' })).toHaveAttribute('href', 'https://arxiv.org/abs/2610.30809');
  await expect(page.locator('main > header')).toContainText('Published · Algebraic coding theory');
  await expectPageFits(page);
});

test('research links distinguish the benchmark and the Lean harness', async ({ page }) => {
  await page.goto('/research');
  await page.getByRole('link', { name: 'EntropyMaLean harness', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('EntropyMaLean proof-checking harness');
  await expect(page.getByText(/I refined EntropyMaLean/)).toContainText('two Nemotron models');
  await expect(page.getByRole('link', { name: 'EntropyMath leaderboard' })).toHaveAttribute('href', 'https://entropymath.com/');
  await expect(page.getByRole('link', { name: 'EntropyMath evaluation code' })).toHaveAttribute('href', 'https://github.com/LeGenAI/entropymath_eval');
  await expect(page.locator('a[href*="EntropyMaG-2"]')).toHaveCount(0);
  await expectPageFits(page);
  await page.getByRole('link', { name: 'Back to artifacts' }).click();
  await page.getByRole('link', { name: 'CodingTheoryLib / CodingTheoryLib-MCP', exact: true }).click();
  await expect(page.getByRole('link', { name: 'MCP usage guide (documentation)' })).toHaveAttribute('href', 'https://codingtheorylib.com/mcp-guide');
  await expect(page.getByText(/Neo4j lookup:/)).toBeVisible();
  await expect(page.locator('a[href="https://github.com/LeGenAI/CodingTheoryLib"]')).toHaveCount(0);
  await expectPageFits(page);
});

test('main navigation reaches Research and the mobile menu closes', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const menu = page.getByRole('dialog', { name: 'Navigation' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Research', exact: true }).click();
    await expect(menu).toHaveCount(0);
  } else {
    await page.getByRole('navigation').getByRole('link', { name: 'Research', exact: true }).click();
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Selected Research in Formal Verification');
  await expectPageFits(page);
});

test('homepage lets readers inspect the EAQECC proof and reach its sources', async ({ page }) => {
  await page.goto('/');
  const graph = page.getByRole('figure', { name: 'Theorem 1 · Proof dependencies' });
  await graph.getByRole('button', { name: /Dimension/ }).scrollIntoViewIfNeeded();
  await expect(graph.getByRole('button', { name: /Dimension/ })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('link', { name: 'EAQECC paper' })).toHaveAttribute('href', 'https://arxiv.org/abs/2610.41183v2');
  await expect(page.getByRole('link', { name: 'Lean certificate' })).toHaveAttribute('href', /formal\/eaqecc\/README\.md$/);
  await expect(graph.getByRole('link', { name: 'Fig. 6' })).toHaveAttribute('href', 'https://arxiv.org/html/2610.41183v1#A4.F6');
  await expect(graph.getByText(/For prime powers/).locator('annotation')).toHaveText([String.raw`q\ge 3`, String.raw`n\ge 2q+1`, 'q=2', 'n', String.raw`n\ge 5`]);
  const firstWork = page.locator('section[aria-labelledby="selected-work"] li a').first();
  await expect(firstWork).toHaveText('EntropyMaLean');
  await expect(firstWork).toHaveAttribute('href', '/research/projects/entropymath-entropymag-entropymalean');
  for (const [name, field, line] of [['Dimension', 'normalizerFinrank', '316'], ['Radical', 'radicalIff', '315'], ['Weight', 'distanceAttained', '319']]) {
    const branch = graph.getByRole('button', { name: new RegExp(name) });
    await branch.click();
    await expect(branch).toHaveAttribute('aria-pressed', 'true');
    await expect(graph.getByRole('link', { name: field })).toHaveAttribute('href', new RegExp('Theorem1.lean#L' + line + '$'));
    await expectPageFits(page);
  }
  await page.getByRole('link', { name: 'SolEvolve', exact: true }).click();
  await expect(page.locator('#solevolve')).toBeInViewport();
});

test('portrait keeps its original proportions on Home and About', async ({ page }) => {
  for (const path of ['/', '/about']) {
    await page.goto(path);
    const portrait = page.getByRole('img', { name: 'Jae-Hyun Baek', exact: true });
    await expect(portrait).toBeInViewport({ ratio: 1 });
    await expect.poll(() => portrait.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(360);
    const box = (await portrait.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(76);
    expect(box.width / box.height).toBeCloseTo(360 / 462, 2);
  }
});

test('portfolio navigation, source links and certificate viewer work across sections', async ({ page, isMobile }) => {
  await page.goto('/');
  for (const [label, title] of [
    ['About', 'Jae-Hyun Baek'], ['Awards', 'Awards'], ['Writing', 'Writing'],
    ['Artifacts', 'Research artifacts'], ['Contact', 'Contact'],
  ]) {
    if (isMobile) await page.getByRole('button', { name: 'Open navigation' }).click();
    const menu = isMobile ? page.getByRole('dialog', { name: 'Navigation' }) : page.getByRole('navigation', { name: 'Main navigation' });
    await menu.getByRole('link', { name: label, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expectPageFits(page);
    if (label === 'Awards') {
      await page.getByRole('button', { name: /^Expand/ }).first().click();
      const dialog = page.getByRole('dialog');
      await expect(dialog.getByRole('img', { name: /certificate/ })).toBeVisible();
      await dialog.getByRole('button', { name: 'Close expanded image' }).click();
      await expect(dialog).toHaveCount(0);
    }
    if (label === 'Writing') {
      await expect(page.getByRole('link', { name: 'Read the thesis at Sogang' })).toHaveAttribute('href', /000000082888/);
    }
  }
  await expect(page.getByRole('link', { name: 'bjh3641@gmail.com' })).toHaveAttribute('href', 'mailto:bjh3641@gmail.com');
});

test('EntropyMaG-1 opens the validation diagram extracted from the manuscript', async ({ page }) => {
  await page.goto('/research/publications/entropymath-evolutionary-benchmark-generation');
  const figure = page.locator('figure').filter({ hasText: 'Figure 1, p. 3.' });
  const diagram = figure.getByRole('img');
  await diagram.scrollIntoViewIfNeeded();
  await expect.poll(() => diagram.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expectPageFits(page);
  await figure.getByRole('link', { name: 'Open full-size figure' }).click();
  await expect(page).toHaveURL(/\/previews\/entropymag-1-figure-1\.jpg$/);
  await expect.poll(() => page.locator('img').evaluate((img: HTMLImageElement) =>
    [img.naturalWidth, img.naturalHeight]
  )).toEqual([1531, 938]);
});

test('home leads to the Singleton bound paper, original diagram and proof archive', async ({ page }) => {
  await page.goto('/');
  const openPaper = page.getByRole('link', { name: 'Explore the proof' });
  await expect(openPaper).toBeVisible();
  await expectPageFits(page);
  await openPaper.click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Validity and maximum violation');
  const toggle = page.getByRole('button', { name: 'Paper details' });
  if (await toggle.isVisible()) await toggle.click();
  await expect(page.getByText(/contributed equally/)).toBeVisible();
  await expect(page.getByText('Preprint · Quantum coding theory · Lean 4')).toBeVisible();
  await expect(page.getByText(/The public preprint, arXiv:2611.32126v1/)).toBeVisible();
  const bound = page.locator('.katex-display').filter({ has: page.locator('annotation', { hasText: String.raw`2(d-1)\le n-k+c` }) });
  await expect(bound).toBeVisible();
  await expect(page.locator('math msub').first()).toBeAttached();
  await expect(page.getByRole('link', { name: /^Paper · arXiv/ })).toHaveAttribute('href', 'https://arxiv.org/abs/2611.32126v1');
  await expect(page.getByRole('link', { name: /Lean proofs and Comparator/ })).toHaveAttribute('href', 'https://zenodo.org/records/24488547/files/lean.zip');
  await expectPageFits(page);
  for (const path of [new URL(page.url()).pathname, '/']) {
    await page.goto(path);
    const trigger = page.getByRole('figure', { name: /Figure 3 · Lean proof/ }).getByRole('link', { name: 'Open full-size figure' });
    await trigger.scrollIntoViewIfNeeded();
    const position = await page.evaluate(() => window.scrollY);
    await trigger.click();
    const viewer = page.getByRole('dialog', { name: 'Lean proof dependencies' });
    const diagram = viewer.getByRole('region').getByRole('img');
    await expect(diagram).toHaveAttribute('src', '/previews/ea-singleton-proof-dag.svg');
    const initialWidth = (await diagram.boundingBox())!.width;
    for (let i = 0; i < 2; i++) await viewer.getByRole('button', { name: 'Zoom in' }).click();
    expect((await diagram.boundingBox())!.width).toBeGreaterThan(initialWidth * 2.5);
    const canvas = viewer.getByRole('region');
    await canvas.evaluate(el => el.scrollTo(el.scrollWidth, el.scrollHeight));
    await expect(viewer.getByRole('button', { name: 'Close' })).toBeInViewport({ ratio: 1 });
    await viewer.getByRole('button', { name: 'Zoom out' }).click();
    await expect(viewer.locator('output')).toHaveText('2×');
    await page.keyboard.press('Escape');
    await expect(viewer).toHaveCount(0);
    await expect(trigger).toBeFocused();
    expect(Math.abs(await page.evaluate(() => window.scrollY) - position)).toBeLessThan(4);
    await page.getByRole('link', { name: 'Enlarge Figure 3 · Lean proof dependencies' }).click();
    await expect(viewer.locator('output')).toHaveText('1×');
    await viewer.getByRole('button', { name: 'Close' }).click();
    await expect(viewer).toHaveCount(0);
    expect(new URL(page.url()).pathname).toBe(path);
  }
});

test('old proof image link opens a viewer with a way home', async ({ page }) => {
  await page.goto('/previews/ea-singleton-proof-dag.png');
  const viewer = page.getByRole('dialog', { name: 'Lean proof dependencies' });
  await expect(viewer).toBeVisible();
  await viewer.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Validity and maximum violation');
  await page.getByRole('figure', { name: /Figure 3 · Lean proof/ }).getByRole('link', { name: 'Open full-size figure' }).click();
  await viewer.getByRole('link', { name: 'Home' }).click();
  expect(new URL(page.url()).pathname).toBe('/');
  await expect(viewer).toHaveCount(0);
});

const storyCounts = {
  'solevolve-evolutionary-discovery': 4,
  'entanglement-assisted-quantum-singleton-bound': 3,
  'eaqecc-evolutionary-discovery': 6,
  'self-dual-codes-building-up': 1,
  'symmetric-sudoku-perfect-codes': 7,
  'timegpt-gamcheon-water-level': 11,
  'hybrid-multimodal-genai-math-figures': 7,
  'regulatory-rag-llm-understanding': 6,
  'near-mds-four-designs': 4,
};

for (const [slug, count] of Object.entries(storyCounts)) {
  test(`the illustrated explanation embeds and opens every figure: ${slug}`, async ({ page }) => {
    await page.goto('/research/publications/' + slug);
    const story = page.getByRole('article', { name: 'Illustrated explanation' });
    const sections = story.locator(':scope > section');
    expect(await sections.count()).toBeGreaterThan(1);
    for (const section of await sections.all()) {
      await expect(section.getByRole('heading', { level: 2 })).toBeVisible();
      expect((await section.locator(':scope > p').first().innerText()).length).toBeGreaterThan(80);
    }
    const figures = story.getByRole('figure');
    await expect(figures).toHaveCount(count);
    for (let index = 0; index < count; index++) {
      const number = slug === 'solevolve-evolutionary-discovery' && index === 3 ? 'C[.]1' : index + 1;
      const figure = story.getByRole('figure', { name: new RegExp(`^Figure ${number} ·`) });
      await figure.scrollIntoViewIfNeeded();
      const preview = figure.getByRole('img');
      await expect.poll(() => preview.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    const trigger = figures.last().getByRole('link', { name: 'Open full-size figure' });
    await trigger.click();
    if (slug === 'solevolve-evolutionary-discovery') {
      await expect(page).toHaveURL(/#figure-c1$/);
      await expect(story.getByText('Figures from the manuscript submitted to Neurocomputing.')).toBeVisible();
    }
    const viewer = page.getByRole('dialog');
    await expect(viewer).toBeVisible();
    await expect.poll(() => viewer.getByRole('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await viewer.getByRole('button', { name: 'Zoom in' }).click();
    await expect(viewer.locator('output')).toHaveText('2×');
    await viewer.getByRole('button', { name: 'Close' }).click();
    await expect(viewer).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expectPageFits(page);
  });
}

test('selected research titles open their own articles; external sources open another tab', async ({ page, context }) => {
  const selected = [
    ['singleton-bound', 'entanglement-assisted-quantum-singleton-bound'],
    ['near-mds-four-designs', 'near-mds-four-designs'],
    ['eaqecc', 'eaqecc-evolutionary-discovery'],
    ['self-dual-codes', 'self-dual-codes-building-up'],
    ['solevolve', 'solevolve-evolutionary-discovery'],
  ];
  await page.goto('/research');
  for (const [id, slug] of selected) {
    const link = page.locator('article#' + id).getByRole('heading').getByRole('link');
    const title = publications.find(paper => paper.slug === slug)!.title;
    await expect(link).toHaveText(title);
    await link.click();
    await expect(page).toHaveURL(new RegExp('/research/publications/' + slug + '$'));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goBack();
  }
  for (const label of ['EAQECC preprint', 'Lean certificate', 'Paperlane Lean build report for nmds-four-designs']) {
    const source = page.locator('article[id]').getByRole('link', { name: label });
    const href = (await source.getAttribute('href'))!;
    await context.route(href, route => route.fulfill({ contentType: 'text/plain', body: 'External source' }));
    const popupPromise = page.waitForEvent('popup');
    await source.click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL(href);
    expect(await popup.evaluate(() => window.opener === null)).toBe(true);
    await popup.close();
    await expect(page).toHaveURL(/\/research$/);
  }
});

test('the three Lean papers link their live Paperlane badges to the matching reports', async ({ page }) => {
  const papers = [
    ['near-mds-four-designs', 'near-mds-four-designs', 'nmds-four-designs'],
    ['eaqecc', 'eaqecc-evolutionary-discovery', 'llm_guided_EAQECC_search'],
    ['self-dual-codes', 'self-dual-codes-building-up', 'intersection-coding-theory-cohomology'],
  ];
  await page.goto('/research');
  await expect(page.getByRole('link', { name: /Paperlane Lean build report for/ })).toHaveCount(3);
  for (const [id, slug, repo] of papers) {
    const base = 'https://pragyaangaur.dev/Paperlane/lean/LeGenAI/' + repo;
    const name = 'Paperlane Lean build report for ' + repo;
    const row = page.locator('article#' + id);
    async function checkBadge(container: Locator) {
      const badge = container.getByRole('link', { name });
      await expect(badge).toBeVisible();
      await expect(badge).toHaveAttribute('href', base + '.html');
      await expect(badge).toHaveAttribute('target', '_blank');
      await expect(badge.getByRole('img')).toHaveAttribute('src', base + '.svg');
    }
    await checkBadge(row);
    await row.getByRole('heading').getByRole('link').click();
    await expect(page).toHaveURL(new RegExp('/research/publications/' + slug + '$'));
    await checkBadge(page.locator('main > header'));
    await expectPageFits(page);
    await page.goBack();
  }
});

test('paper details follow the article on desktop and expand in place on smaller screens', async ({ page }) => {
  await page.goto('/research/publications/entanglement-assisted-quantum-singleton-bound');
  const notes = page.getByRole('complementary', { name: 'Paper details' });
  const role = notes.getByRole('heading', { name: 'My role' });
  const toggle = notes.getByRole('button', { name: 'Paper details' });
  const story = page.getByRole('article', { name: 'Illustrated explanation' });

  if (page.viewportSize()!.width < 1024) {
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(role).toBeHidden();
    await toggle.click();
    await expect(role).toBeVisible();
    await expect(notes.getByRole('heading', { name: 'Lean verification' })).toBeVisible();
    await toggle.click();
    await expect(role).toBeHidden();
    await story.locator('section').nth(1).scrollIntoViewIfNeeded();
    await expect(notes).not.toBeInViewport();
  } else {
    await expect(role).toBeVisible();
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    for (const heading of (await story.getByRole('heading', { level: 2 }).all()).slice(1)) {
      await heading.evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      const panel = (await notes.boundingBox())!;
      const navbar = (await nav.boundingBox())!;
      const article = (await story.boundingBox())!;
      expect(panel.y).toBeGreaterThanOrEqual(navbar.y + navbar.height);
      expect(panel.y).toBeLessThan(navbar.y + navbar.height + 32);
      expect(panel.x).toBeGreaterThanOrEqual(article.x + article.width);
    }
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    const panel = (await notes.boundingBox())!;
    const layout = (await page.locator('.paper-reading-layout').boundingBox())!;
    expect(panel.y + panel.height).toBeLessThanOrEqual(layout.y + layout.height + 1);
  }
  await expectPageFits(page);
});

test('the length-72 feature leads to the three exclusions and public computational evidence', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('length-72');
  await page.getByRole('link', { name: 'Explore the symmetry bound' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The automorphism group of a self-dual [72, 36, 16] code has order at most 2');
  await expect(page.getByRole('link', { name: 'Programs and recorded outputs' })).toHaveAttribute('href', 'https://github.com/LeGenAI/selfdual72-automorphisms');
  await expect(page.getByRole('link', { name: 'Archived data on Zenodo' })).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.24892291');
  await expect(page.getByRole('link', { name: 'arXiv preprint' })).toHaveAttribute('target', '_blank');
  const cases = page.getByRole('region', { name: 'Three excluded symmetries' });
  await expect(cases.getByRole('link')).toHaveCount(3);
  await expectPageFits(page);
  await page.getByRole('link', { name: 'Back to research' }).click();
  await expect(page.getByRole('link', { name: 'Length-72 preprint' })).toBeVisible();
  await expect(page.locator('#publication-self-dual-72-automorphisms')).toContainText('arXiv:2612.10610 · Preprint');
});
