import { fetchJson, hasNonNullValues } from '../lib/helpers.mjs';

export async function fetchPlatformData({ username, manualEntry }) {
    const manualStats = manualEntry?.stats || null;

    if (!username) {
        if (hasNonNullValues(manualStats)) {
            return {
                status: 'manual',
                dataSource: 'manual',
                stats: manualStats,
                ratingHistory: [],
                activityByDate: {}
            };
        }
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    try {
        const [profileRes, badgesRes] = await Promise.all([
            fetchJson(`https://www.hackerrank.com/rest/contests/master/hackers/${encodeURIComponent(username)}/profile`),
            fetchJson(`https://www.hackerrank.com/rest/hackers/${encodeURIComponent(username)}/badges`).catch(() => null)
        ]);

        const model = profileRes?.model;
        if (!model) {
            throw new Error('Empty HackerRank profile response');
        }

        const badges = (badgesRes?.models || []).map((b) => ({
            name: b.badge_name,
            stars: b.stars ?? 0,
            solved: b.solved ?? null,
            totalChallenges: b.total_challenges ?? null
        }));

        const totalChallengesSolved = badges.reduce((sum, b) => sum + (Number(b.solved) || 0), 0) || null;

        return {
            status: 'synced',
            dataSource: 'api',
            stats: {
                badges,
                badgeCount: badges.length,
                problemsSolved: totalChallengesSolved,
                country: model.country || null,
                skills: manualStats?.skills || [],
                certifications: manualStats?.certifications || []
            },
            ratingHistory: [],
            activityByDate: {}
        };
    } catch (err) {
        if (hasNonNullValues(manualStats)) {
            return {
                status: 'manual',
                dataSource: 'manual',
                stats: manualStats,
                ratingHistory: [],
                activityByDate: {},
                note: `API fallback (${err.message})`
            };
        }
        throw err;
    }
}
