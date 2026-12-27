import { fetchJson, hasNonNullValues, toIsoDateFromUnix } from '../lib/helpers.mjs';

const PUBLIC_BASE = 'https://www.naukri.com/code360/api/v3/public_section';

export async function fetchPlatformData({ username, manualEntry, env }) {
    const manualStats = manualEntry?.stats || null;
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const headers = {
        'User-Agent': 'Mozilla/5.0',
        'Referer': `https://www.naukri.com/code360/profile/${encodeURIComponent(username)}`
    };

    try {
        const customEndpoint = env?.CODE360_API_URL;
        if (customEndpoint) {
            const data = await fetchJson(`${customEndpoint.replace(/\/$/, '')}/${encodeURIComponent(username)}`, {}, 12000);
            return {
                status: 'synced',
                dataSource: 'api',
                stats: {
                    problemsSolved: data.problemsSolved ?? null,
                    codingScore: data.codingScore ?? null,
                    streak: data.streak ?? null,
                    exp: data.exp ?? null
                },
                ratingHistory: [],
                activityByDate: data.activityByDate || {}
            };
        }

        const detailsRes = await fetchJson(
            `${PUBLIC_BASE}/profile/user_details?uuid=${encodeURIComponent(username)}&app_context=publicsection&naukri_request=true`,
            { headers },
            12000
        );
        const details = detailsRes?.data;
        const uuid = details?.uuid;
        if (!uuid) {
            throw new Error(`Code360 profile "${username}" not found`);
        }

        const end = new Date().toISOString();
        const start = new Date(Date.now() - 365 * 86400 * 1000).toISOString();

        const [contribRes, ratingRes, streakRes] = await Promise.all([
            fetchJson(
                `${PUBLIC_BASE}/profile/contributions?uuid=${encodeURIComponent(uuid)}&end_date=${encodeURIComponent(end)}&start_date=${encodeURIComponent(start)}&is_stats_required=true&unified=true&app_context=publicsection&naukri_request=true`,
                { headers },
                12000
            ).catch(() => null),
            fetchJson(
                `${PUBLIC_BASE}/user_rating_data?uuid=${encodeURIComponent(uuid)}&app_context=publicsection&naukri_request=true`,
                { headers },
                12000
            ).catch(() => null),
            fetchJson(
                `${PUBLIC_BASE}/streaks/fetch_curr_and_long_streak?uuid=${encodeURIComponent(uuid)}&app_context=publicsection&naukri_request=true`,
                { headers },
                12000
            ).catch(() => null)
        ]);

        const problemCount = details.dsa_domain_data?.problem_count_data;
        const diffList = problemCount?.difficulty_data || [];
        const diffMap = Object.fromEntries(diffList.map((d) => [String(d.level).toLowerCase(), Number(d.count) || 0]));

        const ratingData = ratingRes?.data || {};
        const rawContests = Array.isArray(ratingData.user_rating_data) ? ratingData.user_rating_data : [];
        const ratingHistory = rawContests
            .filter((c) => c.date && c.rating != null)
            .map((c) => ({
                date: toIsoDateFromUnix(c.date),
                rating: Math.round(Number(c.rating)),
                contestName: c.name || 'Code360 Contest',
                rank: c.rank ?? null
            }));

        const activityByDate = {};
        const contribMap = contribRes?.data?.contribution_map || {};
        for (const [date, entry] of Object.entries(contribMap)) {
            const count = Number(entry?.total ?? entry);
            if (Number.isFinite(count) && count > 0) {
                activityByDate[date] = count;
            }
        }

        const currentRating = ratingData.current_user_rating != null ? Math.round(Number(ratingData.current_user_rating)) : null;
        const highestRating = ratingHistory.reduce((max, c) => Math.max(max, c.rating), currentRating ?? 0) || null;

        return {
            status: 'synced',
            dataSource: 'public-api',
            stats: {
                problemsSolved: problemCount?.total_count ?? null,
                easySolved: diffMap.easy ?? null,
                mediumSolved: diffMap.moderate ?? null,
                hardSolved: diffMap.hard ?? null,
                currentRating,
                highestRating,
                contestsParticipated: ratingHistory.length || null,
                streak: streakRes?.data?.longest_streak ?? null,
                exp: details.user_exp ?? null,
                levelName: details.user_level_name ?? null
            },
            ratingHistory,
            activityByDate,
            note: 'Public Code360 profile endpoints (app_context=publicsection); falls back to cached/manual snapshot on failure.'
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
