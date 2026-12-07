import { parse } from 'node-html-parser';
import type { ContributorRank } from '@/data/left-to-solve';

function count(text: string | undefined) {
  if (!text || !/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) {
    throw new Error('Missing contributor count');
  }
  return Number(text.replaceAll(',', ''));
}

// Read the profile's own rank by points, including its current leaderboard size.
export function parseContributorRank(source: string): ContributorRank {
  const page = parse(source);
  const card = page.querySelector('aside.rankcard');
  if (page.querySelector('main h1')?.text.trim() !== '@LeGenAI' || !card) {
    throw new Error('Missing contributor profile');
  }
  const size = card.querySelector('.k')?.text.trim().match(/^Rank among ([\d,]+)$/);
  const listed = count(size?.[1]);
  const position = card.querySelector('.rank')?.text.trim();
  const match = position?.match(/^#([\d,]+)\s*by points$/);
  const rank = position?.match(/^—\s*not ranked yet$/) ? null : count(match?.[1]);
  if (listed < 1 || (rank !== null && (rank < 1 || rank > listed))) {
    throw new Error('Inconsistent leaderboard position');
  }
  const metrics = new Map(card.querySelectorAll('.rankkpis > div').map(row =>
    [row.querySelector('span')?.text.trim(), row.querySelector('b')?.text.trim()] as const
  ));
  return { rank, listed, points: count(metrics.get('points')), proofs: count(metrics.get('Lean proofs')), checkedAt: new Date().toISOString() };
}
