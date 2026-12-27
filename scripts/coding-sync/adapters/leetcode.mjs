import { fetchJson, toIsoDateFromUnix } from '../lib/helpers.mjs';

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

const QUERY = `
query getLeetCodeProfile($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      ranking
    }
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
    userCalendar {
      streak
      totalActiveDays
      submissionCalendar
    }
  }
  userContestRanking(username: $username) {
    rating
    globalRanking
    attendedContestsCount
    topPercentage
  }
  userContestRankingHistory(username: $username) {
    attended
    rating
    ranking
    contest {
      title
      startTime
    }
  }
}
`;

export async function fetchPlatformData({ username }) {
    if (!username) {
        return { status: 'unconfigured', dataSource: 'none', stats: {}, ratingHistory: [], activityByDate: {} };
    }

    const payload = await fetchJson(LEETCODE_GRAPHQL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Referer': 'https://leetcode.com/'
        },
        body: JSON.stringify({ query: QUERY, variables: { username } })
    });

    const user = payload?.data?.matchedUser;
    if (!user) {
        throw new Error(`LeetCode user "${username}" not found or empty response`);
    }

    const acList = user.submitStatsGlobal?.acSubmissionNum || [];
    const byDiff = Object.fromEntries(acList.map((item) => [item.difficulty.toLowerCase(), item.count]));

    let activityByDate = {};
    if (user.userCalendar?.submissionCalendar) {
        const rawCal = JSON.parse(user.userCalendar.submissionCalendar);
        for (const [ts, count] of Object.entries(rawCal)) {
            const iso = toIsoDateFromUnix(ts);
            activityByDate[iso] = (activityByDate[iso] || 0) + Number(count);
        }
    }

    const contest = payload?.data?.userContestRanking;
    const rawHistory = payload?.data?.userContestRankingHistory || [];
    const seenContests = new Set();
    const ratingHistory = [];
    for (const item of rawHistory) {
        if (!item.attended || !item.contest?.startTime) continue;
        const date = toIsoDateFromUnix(item.contest.startTime);
        const contestName = item.contest.title || `Contest ${date}`;
        const key = `${contestName}|${date}`;
        if (seenContests.has(key)) continue;
        seenContests.add(key);
        ratingHistory.push({
            date,
            rating: Math.round(item.rating),
            contestName,
            rank: item.ranking ?? null
        });
    }

    const contestsParticipated = Math.max(contest?.attendedContestsCount ?? 0, ratingHistory.length);

    return {
        status: 'synced',
        dataSource: 'api',
        stats: {
            problemsSolved: byDiff.all ?? null,
            easySolved: byDiff.easy ?? null,
            mediumSolved: byDiff.medium ?? null,
            hardSolved: byDiff.hard ?? null,
            contestRating: contest?.rating ? Math.round(contest.rating) : null,
            globalRanking: contest?.globalRanking ?? user.profile?.ranking ?? null,
            profileRanking: user.profile?.ranking ?? null,
            contestsParticipated,
            topPercentage: contest?.topPercentage ?? null,
            streak: user.userCalendar?.streak ?? null,
            totalActiveDays: user.userCalendar?.totalActiveDays ?? null
        },
        ratingHistory,
        activityByDate
    };
}
