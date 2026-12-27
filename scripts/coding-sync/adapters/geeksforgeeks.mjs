import { fetchJson, hasNonNullValues } from '../lib/helpers.mjs';

const DEFAULT_BASE = 'https://gfg-stats.tashif.codes';

export async function fetchPlatformData({ username, manualEntry, env }) {
    const manualStats = manualEntry?.stats || null;
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const baseUrl = (env?.GFG_API_URL || DEFAULT_BASE).replace(/\/$/, '');
    const handle = encodeURIComponent(username);

    try {
        const [summaryRes, profileRes, statsRes, heatmapRes] = await Promise.all([
            fetchJson(`${baseUrl}/${handle}`, {}, 12000),
            fetchJson(`${baseUrl}/${handle}/profile`, {}, 12000).catch(() => null),
            fetchJson(`${baseUrl}/${handle}/stats`, {}, 12000).catch(() => null),
            fetchJson(`${baseUrl}/${handle}/heatmap`, {}, 12000).catch(() => null)
        ]);

        if (summaryRes?.status === 'error' && summaryRes?.totalProblemsSolved == null) {
            throw new Error(summaryRes?.message || 'GeeksforGeeks profile unavailable');
        }

        const sumData = summaryRes?.data || {};
        const statsData = statsRes?.data || {};
        const heatData = heatmapRes?.data || {};
        const profileData = profileRes?.data || {};

        const problemsSolved =
            statsData.totalSolved ??
            summaryRes?.totalProblemsSolved ??
            sumData.totalSolved ??
            null;

        if (problemsSolved == null && sumData.totalActiveDays == null && heatData.totalActiveDays == null) {
            throw new Error('Empty GeeksforGeeks stats response');
        }

        const rawDiff = statsData.byDifficulty || null;
        const difficultyBreakdown = rawDiff
            ? {
                  school: rawDiff.school ?? null,
                  basic: rawDiff.basic ?? null,
                  easy: rawDiff.easy ?? null,
                  medium: rawDiff.medium ?? null,
                  hard: rawDiff.hard ?? null
              }
            : null;

        const activityByDate = {};
        const rawHeat = heatData.dailyContributions || heatmapRes?.heatMap || heatmapRes?.heatmap || [];
        if (Array.isArray(rawHeat)) {
            for (const item of rawHeat) {
                const count = Number(item.count ?? item.value);
                if (item.date && Number.isFinite(count) && count > 0) {
                    activityByDate[item.date] = (activityByDate[item.date] || 0) + count;
                }
            }
        }

        return {
            status: 'synced',
            dataSource: 'unofficial-api',
            stats: {
                problemsSolved,
                totalActiveDays: heatData.totalActiveDays ?? sumData.totalActiveDays ?? null,
                currentStreak: heatData.currentStreak ?? null,
                streak: heatData.longestStreak ?? null,
                codingScore: summaryRes?.codingScore ?? statsData.codingScore ?? null,
                instituteRank: summaryRes?.instituteRank ?? statsData.instituteRank ?? null,
                institution: profileData.institution ?? null,
                difficultyBreakdown
            },
            ratingHistory: [],
            activityByDate,
            note: 'Unofficial integration via gfg-stats.tashif.codes (/{username}, /profile, /stats, /heatmap); falls back to cached/manual snapshot on failure.'
        };
    } catch (err) {
        if (hasNonNullValues(manualStats)) {
            return {
                status: 'manual',
                dataSource: 'manual',
                stats: manualStats,
                ratingHistory: [],
                activityByDate: {},
                note: `Manual fallback (${err.message})`
            };
        }
        throw err;
    }
}
