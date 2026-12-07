'use client';

import { useQuery } from '@tanstack/react-query';
import { leftToSolveProfile, rankRefreshMs, type ContributorRank } from '@/data/left-to-solve';
import { SiteLink } from './site-link';

export function ContributorStanding() {
  const { data, isError } = useQuery<ContributorRank>({
    queryKey: ['left-to-solve-rank'],
    queryFn: async ({ signal }) => {
      const response = await fetch('/api/left-to-solve', { signal });
      if (!response.ok) throw new Error('Rank unavailable');
      return response.json();
    },
    staleTime: rankRefreshMs,
    refetchInterval: rankRefreshMs,
    retry: 1,
  });
  const checkedAt = data && new Date(data.checkedAt);
  const stale = data && (isError || Date.now() - checkedAt.getTime() > rankRefreshMs);
  return (
    <div className="mt-3 border-l-2 border-[#8aa795] pl-3 text-sm leading-relaxed" aria-label="Left to Solve leaderboard">
      <p><SiteLink href={leftToSolveProfile} className="font-semibold underline underline-offset-4">@LeGenAI on Left to Solve ↗</SiteLink></p>
      {data ? <>
        <p className="tabular-nums">{data.rank === null ? `Outside the top ${data.listed}` : `Rank #${data.rank} of ${data.listed}`} · {data.points.toLocaleString('en-US')} points · {data.proofs} Lean {data.proofs === 1 ? 'proof' : 'proofs'}</p>
        <p className="text-xs text-[#4a6258]">{stale ? 'Last available' : 'Checked'} <time dateTime={data.checkedAt}>{checkedAt.toISOString().slice(0, 16).replace('T', ' ')} UTC</time> · Updated daily</p>
      </> : <p className="text-[#4a6258]">{isError ? 'Ranking unavailable. See the contributor profile above.' : 'Checking the leaderboard…'}</p>}
    </div>
  );
}
