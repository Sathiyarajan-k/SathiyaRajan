import { fetchJson } from '../lib/helpers.mjs';

export async function fetchPlatformData({ username }) {
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const history = await fetchJson(`https://atcoder.jp/users/${encodeURIComponent(username)}/history/json`);
    if (!Array.isArray(history)) {
        throw new Error(`AtCoder history returned unexpected payload for "${username}"`);
    }

    const ratedContests = history.filter((item) => item.IsRated);
    const ratingHistory = ratedContests.map((item) => ({
        date: item.EndTime ? item.EndTime.slice(0, 10) : null,
        rating: item.NewRating,
        contestName: item.ContestName,
        rank: item.Place,
        performance: item.Performance
    })).filter((item) => item.date);

    const latest = ratedContests[ratedContests.length - 1] || null;
    const highestRating = ratedContests.reduce((max, item) => Math.max(max, item.NewRating ?? 0), 0) || null;
    const bestPerformance = ratedContests.reduce((max, item) => Math.max(max, item.Performance ?? 0), 0) || null;

    let problemsSolved = null;
    let rank = null;
    try {
        const acRes = await fetchJson(`https://kenkoooo.com/atcoder/atcoder-api/v3/user/ac_rank?user=${encodeURIComponent(username)}`);
        if (typeof acRes?.count === 'number') {
            problemsSolved = acRes.count;
        }
        if (typeof acRes?.rank === 'number') {
            rank = acRes.rank;
        }
    } catch {
        // Optional AtCoder Problems API unavailable
    }

    return {
        status: 'synced',
        dataSource: 'unofficial-api',
        stats: {
            currentRating: latest ? latest.NewRating : null,
            highestRating,
            bestPerformance,
            currentRank: rank,
            contestsParticipated: ratedContests.length,
            totalContests: history.length,
            problemsSolved
        },
        ratingHistory,
        activityByDate: {},
        note: 'Unofficial integration via AtCoder public history JSON and community-maintained AtCoder Problems API (kenkoooo.com).'
    };
}
