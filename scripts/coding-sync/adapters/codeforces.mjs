import { fetchJson, toIsoDateFromUnix } from '../lib/helpers.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPlatformData({ username }) {
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const infoRes = await fetchJson(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(username)}`);
    if (infoRes.status !== 'OK' || !infoRes.result?.length) {
        throw new Error(`Codeforces user.info failed for "${username}"`);
    }
    const user = infoRes.result[0];

    await sleep(600);
    const ratingRes = await fetchJson(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(username)}`);
    const ratingHistory = (ratingRes.result || []).map((c) => ({
        date: toIsoDateFromUnix(c.ratingUpdateTimeSeconds),
        rating: c.newRating,
        contestName: c.contestName,
        rank: c.rank
    }));

    let problemsSolved = null;
    const activityByDate = {};
    try {
        await sleep(600);
        const statusRes = await fetchJson(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(username)}&from=1&count=5000`);
        const solvedKeys = new Set();
        for (const sub of statusRes.result || []) {
            if (sub.creationTimeSeconds) {
                const iso = toIsoDateFromUnix(sub.creationTimeSeconds);
                activityByDate[iso] = (activityByDate[iso] || 0) + 1;
            }
            if (sub.verdict === 'OK' && sub.problem) {
                solvedKeys.add(`${sub.problem.contestId || 'x'}-${sub.problem.index}-${sub.problem.name}`);
            }
        }
        problemsSolved = solvedKeys.size;
    } catch {
        // Leave problemsSolved null if user.status times out
    }

    return {
        status: 'synced',
        dataSource: 'api',
        stats: {
            currentRating: user.rating ?? null,
            maxRating: user.maxRating ?? null,
            currentRank: user.rank ?? null,
            maxRank: user.maxRank ?? null,
            contestsParticipated: ratingHistory.length,
            problemsSolved
        },
        ratingHistory,
        activityByDate
    };
}
