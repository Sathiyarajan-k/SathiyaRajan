import { fetchJson, hasNonNullValues } from '../lib/helpers.mjs';

const DEFAULT_BASE = 'https://codechef-stats.tashif.codes';

export async function fetchPlatformData({ username, manualEntry, env }) {
    const manualStats = manualEntry?.stats || null;
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const baseUrl = (env?.CODECHEF_API_URL || DEFAULT_BASE).replace(/\/$/, '');
    const handle = encodeURIComponent(username);

    try {
        const [summaryRes, profileRes, ratingRes, heatmapRes, publicHtml] = await Promise.all([
            fetchJson(`${baseUrl}/${handle}`, {}, 12000),
            fetchJson(`${baseUrl}/profile/${handle}`, {}, 12000).catch(() => null),
            fetchJson(`${baseUrl}/rating/${handle}`, {}, 12000).catch(() => null),
            fetchJson(`${baseUrl}/heatmap/${handle}`, {}, 12000).catch(() => null),
            fetch(`https://www.codechef.com/users/${handle}`, {
                headers: { 'User-Agent': 'Mozilla/5.0' },
                signal: AbortSignal.timeout(12000)
            })
                .then((r) => (r.ok ? r.text() : null))
                .catch(() => null)
        ]);

        const sumData = summaryRes?.data || {};
        const prof = profileRes?.profile || {};

        if (summaryRes?.status === 'error' && !prof.totalSolved && !sumData.totalSolved) {
            throw new Error(summaryRes?.message || 'CodeChef profile unavailable');
        }

        const ratingData = Array.isArray(ratingRes?.ratingData) ? ratingRes.ratingData : [];
        const ratingHistory = ratingData
            .filter((item) => item.end_date && item.rating != null)
            .map((item) => ({
                date: String(item.end_date).slice(0, 10),
                rating: Number(item.rating),
                contestName: item.name || item.code || 'CodeChef Contest',
                rank: item.rank != null ? Number(item.rank) : null
            }));

        // Combine regular rated contests and CodeChef DSA (Monday Munch) contests without duplicates
        const uniqueContestKeys = new Set();
        for (const item of ratingData) {
            const key = item.code || `${item.name}|${String(item.end_date || '').slice(0, 10)}`;
            if (key) uniqueContestKeys.add(key);
        }

        if (publicHtml) {
            const allRatingMatch = publicHtml.match(/var\s+all_rating\s*=\s*(\[[\s\S]*?\]);/);
            if (allRatingMatch) {
                try {
                    const arr = JSON.parse(allRatingMatch[1]);
                    for (const item of arr) {
                        const key = item.code || `${item.name}|${String(item.end_date || '').slice(0, 10)}`;
                        if (key) uniqueContestKeys.add(key);
                    }
                } catch {
                    // Ignore malformed embedded JSON
                }
            }

            const dsaMatch = publicHtml.match(/"dsa_monday":(\[\{[\s\S]*?\}\])[,}]/);
            if (dsaMatch) {
                try {
                    const dsaArr = JSON.parse(dsaMatch[1]);
                    for (const item of dsaArr) {
                        const key = item.code || `${item.name}|${String(item.end_date || '').slice(0, 10)}`;
                        if (key) uniqueContestKeys.add(key);
                    }
                } catch {
                    // Ignore malformed embedded JSON
                }
            }
        }

        const contestsParticipated =
            uniqueContestKeys.size > 0
                ? uniqueContestKeys.size
                : (sumData.totalContests ?? (ratingHistory.length || null));

        const activityByDate = {};
        for (const item of heatmapRes?.heatMap || []) {
            if (item.date && Number(item.value) > 0) {
                activityByDate[item.date] = (activityByDate[item.date] || 0) + Number(item.value);
            }
        }

        const starsRaw = prof.stars || sumData.rank || null;
        const stars = starsRaw ? String(starsRaw).replace('★', '') : null;

        return {
            status: 'synced',
            dataSource: 'unofficial-api',
            stats: {
                currentRating: prof.currentRating ?? sumData.currentRating ?? null,
                highestRating: prof.highestRating ?? sumData.maxRating ?? null,
                stars,
                globalRank: prof.globalRank ?? null,
                countryRank: prof.countryRank ?? null,
                contestsParticipated,
                problemsSolved: prof.totalSolved ?? sumData.totalSolved ?? null,
                totalActiveDays: sumData.totalActiveDays ?? null
            },
            ratingHistory,
            activityByDate,
            note: 'Unofficial scraper-backed integration via codechef-stats.tashif.codes + public CodeChef DSA (Monday Munch) contest records; deduplicated across both tracks.'
        };
    } catch (err) {
        if (hasNonNullValues(manualStats)) {
            return {
                status: 'manual',
                dataSource: 'manual',
                stats: manualStats,
                ratingHistory: Array.isArray(manualEntry?.ratingHistory) ? manualEntry.ratingHistory : [],
                activityByDate: {},
                note: `Manual fallback (${err.message})`
            };
        }
        throw err;
    }
}
