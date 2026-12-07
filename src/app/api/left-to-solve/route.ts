import { leftToSolveProfile, rankRefreshMs, type ContributorRank } from '@/data/left-to-solve';
import { parseContributorRank } from '@/lib/contributor-rank';

export const dynamic = 'force-dynamic';

let lastGood: ContributorRank | null = null;
let nextCheck = 0;
let pending: Promise<void> | undefined;

async function refresh() {
  try {
    const response = await fetch(leftToSolveProfile, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('Profile unavailable');
    lastGood = parseContributorRank(await response.text());
    nextCheck = Date.now() + rankRefreshMs;
  } catch {
    nextCheck = Date.now() + 60000;
  }
}

export async function GET() {
  if (Date.now() >= nextCheck) {
    pending ??= refresh().finally(() => { pending = undefined; });
    await pending;
  }
  const headers = { 'Cache-Control': 'no-store' };
  if (!lastGood) return Response.json({ error: 'Rank unavailable' }, { status: 503, headers });
  return Response.json(lastGood, { headers });
}
