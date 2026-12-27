import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { fetchPlatformData as fetchLeetCode } from './adapters/leetcode.mjs';
import { fetchPlatformData as fetchCodeChef } from './adapters/codechef.mjs';
import { fetchPlatformData as fetchCodeforces } from './adapters/codeforces.mjs';
import { fetchPlatformData as fetchGeeksforGeeks } from './adapters/geeksforgeeks.mjs';
import { fetchPlatformData as fetchCode360 } from './adapters/code360.mjs';
import { fetchPlatformData as fetchHackerRank } from './adapters/hackerrank.mjs';
import { fetchPlatformData as fetchAtCoder } from './adapters/atcoder.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const DATA_DIR = path.join(ROOT, 'data');

const CONFIG_PATH = path.join(DATA_DIR, 'coding-profiles.config.json');
const MANUAL_PATH = path.join(DATA_DIR, 'coding-profiles.manual.json');
const HISTORY_PATH = path.join(DATA_DIR, 'coding-profiles.history.json');
const OUTPUT_PATH = path.join(DATA_DIR, 'coding-profiles.json');

const ADAPTERS = {
    leetcode: fetchLeetCode,
    codechef: fetchCodeChef,
    codeforces: fetchCodeforces,
    geeksforgeeks: fetchGeeksforGeeks,
    code360: fetchCode360,
    hackerrank: fetchHackerRank,
    atcoder: fetchAtCoder
};

async function readJsonSafe(filePath, fallback) {
    try {
        const raw = await fs.readFile(filePath, 'utf8');
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

function buildProfileUrl(template, username) {
    if (!template || !username) return null;
    return template.replace('{username}', encodeURIComponent(username));
}

function mergeActivityMaps(platforms) {
    const merged = {};
    for (const record of Object.values(platforms)) {
        const map = record.activityByDate || {};
        for (const [date, count] of Object.entries(map)) {
            const num = Number(count);
            if (Number.isFinite(num) && num > 0) {
                merged[date] = (merged[date] || 0) + num;
            }
        }
    }
    return merged;
}

function computeSummary(platforms, activityHeatmap = {}) {
    let platformReportedSolved = 0;
    let totalContests = 0;
    let connectedPlatforms = 0;
    let highestContestRating = null;
    let highestRatingPlatform = null;
    let maximumStreak = null;
    let maximumStreakPlatform = null;

    for (const record of Object.values(platforms)) {
        const s = record.stats || {};
        if (record.username) {
            connectedPlatforms += 1;
        }
        if (typeof s.problemsSolved === 'number' && s.problemsSolved > 0) {
            platformReportedSolved += s.problemsSolved;
        }
        const contests = s.contestsParticipated ?? s.totalContests;
        if (typeof contests === 'number' && contests > 0) {
            totalContests += contests;
        }
        if (typeof s.streak === 'number' && Number.isFinite(s.streak)) {
            if (maximumStreak === null || s.streak > maximumStreak) {
                maximumStreak = s.streak;
                maximumStreakPlatform = record.name;
            }
        }
        const ratingCandidates = [s.highestRating, s.maxRating, s.contestRating, s.currentRating]
            .filter((v) => typeof v === 'number' && Number.isFinite(v));
        for (const r of ratingCandidates) {
            if (highestContestRating === null || r > highestContestRating) {
                highestContestRating = r;
                highestRatingPlatform = record.name;
            }
        }
    }

    const totalActiveDays = Object.values(activityHeatmap).filter((v) => Number(v) > 0).length;

    return {
        platformReportedSolved,
        totalContests,
        connectedPlatforms,
        totalPlatforms: Object.keys(platforms).length,
        highestContestRating,
        highestRatingPlatform,
        maximumStreak,
        maximumStreakPlatform,
        totalActiveDays
    };
}

async function main() {
    const now = new Date();
    const nowIso = now.toISOString();
    const todayKey = nowIso.slice(0, 10);

    const config = await readJsonSafe(CONFIG_PATH, { syncIntervalHours: 24, platforms: {} });
    const manual = await readJsonSafe(MANUAL_PATH, { platforms: {} });
    const prevOutput = await readJsonSafe(OUTPUT_PATH, { platforms: {} });
    const historyData = await readJsonSafe(HISTORY_PATH, { snapshots: [] });

    const intervalHours = Number(config.syncIntervalHours) || 24;
    const nextScheduledSync = new Date(now.getTime() + intervalHours * 3600 * 1000).toISOString();

    const updatedPlatforms = {};
    let syncedCount = 0;
    let staleCount = 0;
    let manualCount = 0;
    let errorCount = 0;

    for (const [id, cfg] of Object.entries(config.platforms || {})) {
        if (!cfg.enabled) continue;
        const envHandleKey = `HANDLE_${id.toUpperCase()}`;
        const manualEntry = manual.platforms?.[id] || null;
        const username = (process.env[envHandleKey] || cfg.username || manualEntry?.username || '').trim();
        const prevRecord = prevOutput.platforms?.[id] || null;
        const adapter = ADAPTERS[id];

        if (!adapter) continue;

        try {
            const result = await adapter({ username, manualEntry, env: process.env });

            if (result.status === 'synced') syncedCount += 1;
            if (result.status === 'manual') manualCount += 1;

            updatedPlatforms[id] = {
                id,
                name: cfg.name,
                username: username || null,
                profileUrl: buildProfileUrl(cfg.profileUrlTemplate, username),
                syncStatus: result.status,
                dataSource: result.dataSource,
                lastSuccessfulSync: result.status === 'synced' ? nowIso : (manualEntry?.updatedAt || prevRecord?.lastSuccessfulSync || null),
                lastAttempt: nowIso,
                stats: result.stats || {},
                ratingHistory: result.ratingHistory || [],
                activityByDate: result.activityByDate || {},
                note: result.note || null,
                error: null
            };
        } catch (err) {
            errorCount += 1;
            const hasPreviousData = prevRecord && prevRecord.stats && Object.keys(prevRecord.stats).length > 0;
            if (hasPreviousData) {
                staleCount += 1;
                updatedPlatforms[id] = {
                    ...prevRecord,
                    username: username || prevRecord.username,
                    profileUrl: buildProfileUrl(cfg.profileUrlTemplate, username || prevRecord.username),
                    syncStatus: 'stale',
                    lastAttempt: nowIso,
                    error: err.message
                };
            } else {
                updatedPlatforms[id] = {
                    id,
                    name: cfg.name,
                    username: username || null,
                    profileUrl: buildProfileUrl(cfg.profileUrlTemplate, username),
                    syncStatus: 'unavailable',
                    dataSource: 'none',
                    lastSuccessfulSync: null,
                    lastAttempt: nowIso,
                    stats: {},
                    ratingHistory: [],
                    activityByDate: {},
                    note: null,
                    error: err.message
                };
            }
        }
    }

    const activityHeatmap = mergeActivityMaps(updatedPlatforms);
    const summary = computeSummary(updatedPlatforms, activityHeatmap);

    const snapshotEntry = {
        date: todayKey,
        timestamp: nowIso,
        platformReportedSolved: summary.platformReportedSolved,
        totalContests: summary.totalContests,
        highestContestRating: summary.highestContestRating,
        byPlatform: Object.fromEntries(
            Object.entries(updatedPlatforms).map(([id, rec]) => [
                id,
                {
                    problemsSolved: rec.stats?.problemsSolved ?? null,
                    rating: rec.stats?.contestRating ?? rec.stats?.currentRating ?? null
                }
            ])
        )
    };

    const existingSnapshots = Array.isArray(historyData.snapshots) ? historyData.snapshots : [];
    const filteredSnapshots = existingSnapshots.filter((s) => s.date !== todayKey);
    filteredSnapshots.push(snapshotEntry);
    filteredSnapshots.sort((a, b) => a.date.localeCompare(b.date));
    const trimmedSnapshots = filteredSnapshots.slice(-365);

    const overallStatus =
        errorCount === 0 && syncedCount > 0
            ? 'healthy'
            : syncedCount > 0 || manualCount > 0
              ? 'partial'
              : 'degraded';

    const lastSuccessfulSync =
        syncedCount > 0 ? nowIso : (prevOutput.lastSuccessfulSync || null);

    const outputPayload = {
        schemaVersion: 1,
        generatedAt: nowIso,
        lastSuccessfulSync,
        nextScheduledSync,
        syncIntervalHours: intervalHours,
        overallStatus,
        summary,
        platforms: updatedPlatforms,
        activityHeatmap,
        history: trimmedSnapshots
    };

    await fs.writeFile(HISTORY_PATH, JSON.stringify({ snapshots: trimmedSnapshots }, null, 2) + '\n', 'utf8');
    await fs.writeFile(OUTPUT_PATH, JSON.stringify(outputPayload, null, 2) + '\n', 'utf8');

    console.log(
        `Sync complete: synced=${syncedCount}, manual=${manualCount}, stale=${staleCount}, errors=${errorCount}, status=${overallStatus}`
    );
}

main().catch((err) => {
    console.error('Fatal sync error:', err);
    process.exit(1);
});
