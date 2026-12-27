// Interactive Coding Profiles Analytics Dashboard Renderer
(function () {
    const BASE_PATH = (() => {
        const scripts = document.querySelectorAll('script[src*="js/"]');
        for (const s of scripts) {
            const src = s.getAttribute('src') || '';
            const idx = new URL(src, window.location.href).pathname.indexOf('/js/');
            if (idx !== -1) return new URL(src, window.location.href).pathname.slice(0, idx + 1);
        }
        return '/';
    })();
    const DATA_URL = `${BASE_PATH}data/coding-profiles.json`;
    const CONTEST_ELIGIBLE_IDS = new Set(['leetcode', 'codechef', 'codeforces', 'code360', 'atcoder']);
    const HEATMAP_PLATFORM_IDS = ['leetcode', 'codechef', 'codeforces', 'geeksforgeeks', 'code360'];
    const PS_ELIGIBLE_IDS = ['leetcode', 'geeksforgeeks', 'code360'];

    const PLATFORM_META = {
        leetcode: { icon: 'fas fa-code', accent: 'teal' },
        codechef: { icon: 'fas fa-utensils', accent: 'violet' },
        codeforces: { icon: 'fas fa-chart-line', accent: 'teal' },
        geeksforgeeks: { icon: 'fas fa-terminal', accent: 'emerald' },
        code360: { icon: 'fas fa-layer-group', accent: 'purple' },
        hackerrank: { icon: 'fas fa-award', accent: 'emerald' },
        atcoder: { icon: 'fas fa-bolt', accent: 'violet' }
    };

    const STATUS_LABELS = {
        synced: { text: 'API Synced', cls: 'is-synced' },
        manual: { text: 'Manual Snapshot', cls: 'is-manual' },
        stale: { text: 'Stale Cache', cls: 'is-stale' },
        'manual-required': { text: 'Manual Data Needed', cls: 'is-pending' },
        unconfigured: { text: 'Handle Not Configured', cls: 'is-unconfigured' },
        unavailable: { text: 'Unavailable', cls: 'is-unavailable' }
    };

    function escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTimestamp(iso) {
        if (!iso) return 'Never';
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return 'Unknown';
        return d.toLocaleString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    function formatNextUpdate(iso) {
        if (!iso) return 'Every 24h via GitHub Actions';
        const target = new Date(iso).getTime();
        const diffMs = target - Date.now();
        if (Number.isNaN(target)) return 'Every 24h';
        if (diffMs <= 0) return 'Scheduled soon (24h cron)';
        const hrs = Math.floor(diffMs / 3600000);
        const mins = Math.floor((diffMs % 3600000) / 60000);
        return `In ${hrs}h ${mins}m (${formatTimestamp(iso)})`;
    }

    function fmtNum(n) {
        if (n === null || n === undefined || n === '') return '—';
        return typeof n === 'number' ? n.toLocaleString() : escapeHtml(n);
    }

    function getStatusBadge(status) {
        const info = STATUS_LABELS[status] || STATUS_LABELS.unavailable;
        return `<span class="cp-status-pill ${info.cls}"><span class="cp-status-dot"></span>${info.text}</span>`;
    }

    function computeLongestStreakFromMap(activityMap) {
        const dates = Object.entries(activityMap || {})
            .filter(([, v]) => Number(v) > 0)
            .map(([d]) => d)
            .sort();
        if (!dates.length) return null;

        let best = 1;
        let cur = 1;
        for (let i = 1; i < dates.length; i++) {
            const prev = Date.parse(dates[i - 1] + 'T00:00:00Z');
            const curr = Date.parse(dates[i] + 'T00:00:00Z');
            if ((curr - prev) === 86400000) {
                cur += 1;
                if (cur > best) best = cur;
            } else {
                cur = 1;
            }
        }
        return best;
    }

    function renderPlatformMetrics(id, record) {
        const s = record.stats || {};
        const rows = [];

        if (id === 'leetcode') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.easySolved != null || s.mediumSolved != null || s.hardSolved != null) {
                rows.push({
                    label: 'Easy / Medium / Hard',
                    value: `${fmtNum(s.easySolved)} / ${fmtNum(s.mediumSolved)} / ${fmtNum(s.hardSolved)}`
                });
            }
            if (s.contestRating != null) rows.push({ label: 'Contest Rating', value: fmtNum(s.contestRating) });
            if (s.globalRanking != null) rows.push({ label: 'Global Ranking', value: `#${fmtNum(s.globalRanking)}` });
            if (s.contestsParticipated != null) rows.push({ label: 'Contests', value: fmtNum(s.contestsParticipated) });
            if (s.totalActiveDays != null) rows.push({ label: 'Active Days', value: `${fmtNum(s.totalActiveDays)} days` });
            if (s.streak != null) rows.push({ label: 'Maximum Streak', value: `${fmtNum(s.streak)} days` });
        } else if (id === 'codechef') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.currentRating != null) rows.push({ label: 'Current Rating', value: fmtNum(s.currentRating) });
            if (s.highestRating != null) rows.push({ label: 'Highest Rating', value: fmtNum(s.highestRating) });
            if (s.stars != null) rows.push({ label: 'Star Rating', value: `${escapeHtml(s.stars)}★` });
            if (s.globalRank != null) rows.push({ label: 'Global Rank', value: `#${fmtNum(s.globalRank)}` });
            if (s.contestsParticipated != null) rows.push({ label: 'Contests', value: fmtNum(s.contestsParticipated) });
            if (s.totalActiveDays != null) rows.push({ label: 'Active Days', value: `${fmtNum(s.totalActiveDays)} days` });
            if (s.streak != null) rows.push({ label: 'Longest Streak', value: `${fmtNum(s.streak)} days` });
        } else if (id === 'codeforces') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.currentRating != null) rows.push({ label: 'Current Rating', value: fmtNum(s.currentRating) });
            if (s.maxRating != null) rows.push({ label: 'Maximum Rating', value: fmtNum(s.maxRating) });
            if (s.currentRank != null) rows.push({ label: 'Current Rank', value: escapeHtml(s.currentRank) });
            if (s.maxRank != null) rows.push({ label: 'Maximum Rank', value: escapeHtml(s.maxRank) });
            if (s.contestsParticipated != null) rows.push({ label: 'Contests', value: fmtNum(s.contestsParticipated) });
        } else if (id === 'geeksforgeeks') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.codingScore != null) rows.push({ label: 'Coding Score', value: fmtNum(s.codingScore) });
            if (s.instituteRank != null) rows.push({ label: 'Institute Rank', value: `#${fmtNum(s.instituteRank)}` });
            if (s.globalRank != null) rows.push({ label: 'Global Rank', value: `#${fmtNum(s.globalRank)}` });
            if (s.totalActiveDays != null) rows.push({ label: 'Active Days', value: `${fmtNum(s.totalActiveDays)} days` });
            if (s.streak != null) rows.push({ label: 'Longest Streak', value: `${fmtNum(s.streak)} days` });
            if (s.currentStreak != null) rows.push({ label: 'Current Streak', value: `${fmtNum(s.currentStreak)} days` });
            const d = s.difficultyBreakdown;
            if (d && (d.easy != null || d.medium != null || d.hard != null)) {
                rows.push({ label: 'Easy / Medium / Hard', value: `${fmtNum(d.easy)} / ${fmtNum(d.medium)} / ${fmtNum(d.hard)}` });
            }
            if (d && (d.school != null || d.basic != null)) {
                rows.push({ label: 'School / Basic', value: `${fmtNum(d.school)} / ${fmtNum(d.basic)}` });
            }
        } else if (id === 'code360') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.easySolved != null || s.mediumSolved != null || s.hardSolved != null) {
                rows.push({
                    label: 'Easy / Medium / Hard',
                    value: `${fmtNum(s.easySolved)} / ${fmtNum(s.mediumSolved)} / ${fmtNum(s.hardSolved)}`
                });
            }
            if (s.currentRating != null) rows.push({ label: 'Contest Rating', value: fmtNum(s.currentRating) });
            if (s.contestsParticipated != null) rows.push({ label: 'Contests', value: fmtNum(s.contestsParticipated) });
            if (s.streak != null) rows.push({ label: 'Longest Streak', value: `${fmtNum(s.streak)} days` });
            if (s.exp != null) rows.push({ label: 'Experience (EXP)', value: fmtNum(s.exp) });
        } else if (id === 'hackerrank') {
            if (s.problemsSolved != null) rows.push({ label: 'Challenges Solved', value: fmtNum(s.problemsSolved) });
            if (Array.isArray(s.badges) && s.badges.length) {
                const badgeSummary = s.badges
                    .map((b) => `${escapeHtml(b.name)} (${fmtNum(b.stars)}★)`)
                    .join(', ');
                rows.push({ label: 'Skill Badges', value: badgeSummary });
            }
            if (Array.isArray(s.certifications) && s.certifications.length) {
                rows.push({ label: 'Certifications', value: s.certifications.map(escapeHtml).join(', ') });
            }
            if (Array.isArray(s.skills) && s.skills.length) {
                rows.push({ label: 'Skills', value: s.skills.map(escapeHtml).join(', ') });
            }
        } else if (id === 'atcoder') {
            if (s.problemsSolved != null) rows.push({ label: 'Problems Solved', value: fmtNum(s.problemsSolved) });
            if (s.currentRating != null) rows.push({ label: 'Current Rating', value: fmtNum(s.currentRating) });
            if (s.highestRating != null) rows.push({ label: 'Highest Rating', value: fmtNum(s.highestRating) });
            if (s.currentRank != null) rows.push({ label: 'Current Rank', value: `#${fmtNum(s.currentRank)}` });
            if (s.maxRank != null) rows.push({ label: 'Maximum Rank', value: `#${fmtNum(s.maxRank)}` });
            if (s.contestsParticipated != null) rows.push({ label: 'Contest Participation', value: fmtNum(s.contestsParticipated) });
            if (s.bestPerformance != null) rows.push({ label: 'Best Performance', value: fmtNum(s.bestPerformance) });
        }

        if (!rows.length) {
            const msg = record.username
                ? 'No verified statistics retrieved yet.'
                : 'Add your handle in data/coding-profiles.config.json to enable syncing.';
            return `<p class="cp-empty-note">${escapeHtml(msg)}</p>`;
        }

        return `
            <dl class="cp-metric-list">
                ${rows.map((r) => `
                    <div class="cp-metric-row">
                        <dt>${escapeHtml(r.label)}</dt>
                        <dd>${r.value}</dd>
                    </div>
                `).join('')}
            </dl>
        `;
    }

    function getAvailableYears(activityMap) {
        const years = new Set();
        for (const [date, count] of Object.entries(activityMap || {})) {
            if (Number(count) > 0 && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
                years.add(date.slice(0, 4));
            }
        }
        return Array.from(years).sort((a, b) => b.localeCompare(a));
    }

    function buildOverallActivityMap(platforms) {
        const merged = {};
        for (const id of HEATMAP_PLATFORM_IDS) {
            const map = platforms[id]?.activityByDate || {};
            for (const [date, count] of Object.entries(map)) {
                const num = Number(count);
                if (/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(num) && num > 0) {
                    merged[date] = (merged[date] || 0) + num;
                }
            }
        }
        return merged;
    }

    function renderPlatformHeatmapPanel(modeId, platforms, selectedYear) {
        const isOverall = modeId === 'overall';
        const record = isOverall ? null : platforms[modeId];
        if (!isOverall && !record) {
            return `<p class="cp-analytics-empty">Select a platform to view its submission activity.</p>`;
        }

        const activityMap = isOverall ? buildOverallActivityMap(platforms) : (record.activityByDate || {});
        const years = getAvailableYears(activityMap);
        const s = record?.stats || {};
        const displayName = isOverall ? 'Overall Activity' : record.name;

        if (!years.length) {
            return `
                <div class="cp-heatmap-empty-box">
                    <i class="fas fa-calendar-times" aria-hidden="true"></i>
                    <div>
                        <strong>${escapeHtml(displayName)} daily submission history is unavailable</strong>
                        <p>No daily submission timestamps are currently available.</p>
                    </div>
                </div>
            `;
        }

        const activeYear = years.includes(selectedYear) ? selectedYear : years[0];
        const yearStart = new Date(Date.UTC(Number(activeYear), 0, 1));
        const yearEnd = new Date(Date.UTC(Number(activeYear), 11, 31));
        const start = new Date(yearStart);
        start.setUTCDate(start.getUTCDate() - start.getUTCDay());

        const weeks = [];
        let cursor = new Date(start);
        let maxCount = 0;
        let yearSubmissions = 0;
        let yearActiveDays = 0;

        while (cursor <= yearEnd) {
            const week = [];
            for (let d = 0; d < 7; d++) {
                const iso = cursor.toISOString().slice(0, 10);
                const inRange = cursor >= yearStart && cursor <= yearEnd;
                const count = inRange ? (Number(activityMap[iso]) || 0) : -1;
                if (inRange && count > 0) {
                    yearActiveDays += 1;
                    yearSubmissions += count;
                    if (count > maxCount) maxCount = count;
                }
                week.push({ iso, count, inRange });
                cursor.setUTCDate(cursor.getUTCDate() + 1);
            }
            weeks.push(week);
        }

        const allSubmissions = Object.values(activityMap).reduce((sum, v) => sum + (Number(v) > 0 ? Number(v) : 0), 0);
        const uniqueDatesCount = Object.values(activityMap).filter((v) => Number(v) > 0).length;
        const computedStreak = computeLongestStreakFromMap(activityMap);

        const displayStreak = isOverall ? computedStreak : (s.streak ?? computedStreak);
        const displayActiveDays = isOverall ? uniqueDatesCount : (s.totalActiveDays ?? uniqueDatesCount);

        const levelFor = (count) => {
            if (count <= 0) return 0;
            if (maxCount <= 1) return 2;
            const ratio = count / maxCount;
            if (ratio <= 0.25) return 1;
            if (ratio <= 0.5) return 2;
            if (ratio <= 0.75) return 3;
            return 4;
        };

        const streakLabel = isOverall ? 'Overall Max Streak' : 'Max Streak';
        const activeLabel = isOverall ? 'Overall Active Days' : 'Active Days';
        const footnote = isOverall
            ? `Combined daily activity across LeetCode, CodeChef, Codeforces, GeeksforGeeks, and Code360 (${fmtNum(yearActiveDays)} unique active days in ${escapeHtml(activeYear)}; ${fmtNum(allSubmissions)} total submissions).`
            : `Showing ${escapeHtml(record.name)} activity only (${fmtNum(yearActiveDays)} active days in ${escapeHtml(activeYear)}; ${fmtNum(allSubmissions)} total recorded submissions).`;

        return `
            <div class="cp-hm-platform-bar">
                <div class="cp-hm-stat-pills">
                    <div class="cp-hm-stat-pill">
                        <span class="cp-hm-stat-label">${streakLabel}</span>
                        <strong>${displayStreak != null ? `${fmtNum(displayStreak)} days` : 'Unavailable'}</strong>
                    </div>
                    <div class="cp-hm-stat-pill">
                        <span class="cp-hm-stat-label">${activeLabel}</span>
                        <strong>${displayActiveDays != null ? `${fmtNum(displayActiveDays)} days` : 'Unavailable'}</strong>
                    </div>
                    <div class="cp-hm-stat-pill">
                        <span class="cp-hm-stat-label">${escapeHtml(activeYear)} Submissions</span>
                        <strong>${fmtNum(yearSubmissions)}</strong>
                    </div>
                </div>
                <div class="cp-hm-controls">
                    <label class="cp-year-select-wrap">
                        <span>Year</span>
                        <select id="cp-heatmap-year-select" class="cp-year-select" aria-label="Select heatmap year">
                            ${years.map((y) => `<option value="${y}" ${y === activeYear ? 'selected' : ''}>${y}</option>`).join('')}
                        </select>
                    </label>
                    <div class="cp-heatmap-legend" aria-hidden="true">
                        <span>Less</span>
                        <i class="cp-cell lvl-0"></i>
                        <i class="cp-cell lvl-1"></i>
                        <i class="cp-cell lvl-2"></i>
                        <i class="cp-cell lvl-3"></i>
                        <i class="cp-cell lvl-4"></i>
                        <span>More</span>
                    </div>
                </div>
            </div>
            <div class="cp-heatmap-scroll">
                <div class="cp-heatmap-grid" role="grid" aria-label="${escapeHtml(displayName)} ${escapeHtml(activeYear)} submission heatmap">
                    ${weeks.map((week) => `
                        <div class="cp-heatmap-col">
                            ${week.map((cell) => {
                                if (!cell.inRange) return `<span class="cp-cell is-pad"></span>`;
                                const lvl = levelFor(cell.count);
                                const label = `${displayName} · ${cell.iso}: ${cell.count} submission${cell.count === 1 ? '' : 's'}`;
                                return `<span class="cp-cell lvl-${lvl}" data-tooltip="${escapeHtml(label)}" tabindex="0" aria-label="${escapeHtml(label)}"></span>`;
                            }).join('')}
                        </div>
                    `).join('')}
                </div>
            </div>
            <p class="cp-analytics-footnote">${footnote}</p>
        `;
    }

    function renderDsaDonut(easy, medium, hard) {
        const total = easy + medium + hard;
        if (total <= 0) return '';
        const r = 42;
        const c = 2 * Math.PI * r;
        const segE = (easy / total) * c;
        const segM = (medium / total) * c;
        const segH = (hard / total) * c;

        return `
            <div class="cp-donut-wrap">
                <svg viewBox="0 0 110 110" class="cp-donut-svg" role="img" aria-label="DSA distribution donut chart">
                    <circle cx="55" cy="55" r="${r}" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="11" />
                    <circle cx="55" cy="55" r="${r}" fill="none" stroke="#10b981" stroke-width="11"
                        stroke-dasharray="${segE.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="0" transform="rotate(-90 55 55)" />
                    <circle cx="55" cy="55" r="${r}" fill="none" stroke="#f59e0b" stroke-width="11"
                        stroke-dasharray="${segM.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="-${segE.toFixed(2)}" transform="rotate(-90 55 55)" />
                    <circle cx="55" cy="55" r="${r}" fill="none" stroke="#8b5cf6" stroke-width="11"
                        stroke-dasharray="${segH.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="-${(segE + segM).toFixed(2)}" transform="rotate(-90 55 55)" />
                </svg>
                <div class="cp-donut-center">
                    <strong>${total.toLocaleString()}</strong>
                    <span>DSA</span>
                </div>
            </div>
        `;
    }

    function renderAllPlatformsProblemSolving(platforms) {
        const lc = platforms.leetcode?.stats || {};
        const gfg = platforms.geeksforgeeks?.stats || {};
        const gfgDiff = gfg.difficultyBreakdown || {};
        const c360 = platforms.code360?.stats || {};
        const hr = platforms.hackerrank?.stats || {};
        const cc = platforms.codechef?.stats || {};
        const cf = platforms.codeforces?.stats || {};
        const ac = platforms.atcoder?.stats || {};

        const gfgFundamentals = (Number(gfgDiff.school) || 0) + (Number(gfgDiff.basic) || 0);
        const hrChallenges = Number(hr.problemsSolved) || 0;
        const fundamentalsTotal = gfgFundamentals + hrChallenges;

        const dsaEasy = (Number(lc.easySolved) || 0) + (Number(gfgDiff.easy) || 0) + (Number(c360.easySolved) || 0);
        const dsaMedium = (Number(lc.mediumSolved) || 0) + (Number(gfgDiff.medium) || 0) + (Number(c360.mediumSolved) || 0);
        const dsaHard = (Number(lc.hardSolved) || 0) + (Number(gfgDiff.hard) || 0) + (Number(c360.hardSolved) || 0);
        const dsaTotal = dsaEasy + dsaMedium + dsaHard;

        const cpTotal = (Number(cc.problemsSolved) || 0) + (Number(cf.problemsSolved) || 0) + (Number(ac.problemsSolved) || 0);
        const grandReported = fundamentalsTotal + dsaTotal + cpTotal;
        const pct = (n) => (dsaTotal > 0 ? ((n / dsaTotal) * 100).toFixed(1) : '0.0');

        return `
            <div class="cp-ps-all-grid">
                <div class="cp-ps-pillar-cards">
                    <div class="cp-ps-pillar-card">
                        <span class="cp-ps-pillar-label">1. Fundamentals</span>
                        <strong class="cp-ps-pillar-val">${fundamentalsTotal.toLocaleString()}</strong>
                        <span class="cp-ps-pillar-sub">GFG School/Basic (${gfgFundamentals}) · HackerRank (${hrChallenges})</span>
                    </div>
                    <div class="cp-ps-pillar-card">
                        <span class="cp-ps-pillar-label">2. Data Structures &amp; Algorithms</span>
                        <strong class="cp-ps-pillar-val">${dsaTotal.toLocaleString()}</strong>
                        <span class="cp-ps-pillar-sub">LeetCode (${fmtNum(lc.problemsSolved)}) · GFG E/M/H (${(Number(gfgDiff.easy) || 0) + (Number(gfgDiff.medium) || 0) + (Number(gfgDiff.hard) || 0)}) · Code360 (${fmtNum(c360.problemsSolved)})</span>
                    </div>
                    <div class="cp-ps-pillar-card">
                        <span class="cp-ps-pillar-label">3. Competitive Programming</span>
                        <strong class="cp-ps-pillar-val">${cpTotal.toLocaleString()}</strong>
                        <span class="cp-ps-pillar-sub">CodeChef (${fmtNum(cc.problemsSolved)}) · Codeforces (${fmtNum(cf.problemsSolved)}) · AtCoder (${fmtNum(ac.problemsSolved)})</span>
                    </div>
                </div>

                <div class="cp-ps-dsa-box">
                    <div class="cp-ps-dsa-head">
                        <div>
                            <h5>DSA Difficulty Breakdown</h5>
                            <p>Combined across LeetCode, GeeksforGeeks (E/M/H), and Code360 · Total Reported: <strong>${grandReported.toLocaleString()}</strong> (not deduplicated)</p>
                        </div>
                    </div>
                    <div class="cp-ps-dsa-visual">
                        ${renderDsaDonut(dsaEasy, dsaMedium, dsaHard)}
                        <div class="cp-ps-dsa-bars">
                            <div class="cp-diff-bar" role="img" aria-label="All Platforms DSA: Easy ${dsaEasy}, Medium ${dsaMedium}, Hard ${dsaHard}">
                                <span class="cp-diff-seg is-easy" style="width:${pct(dsaEasy)}%"></span>
                                <span class="cp-diff-seg is-medium" style="width:${pct(dsaMedium)}%"></span>
                                <span class="cp-diff-seg is-hard" style="width:${pct(dsaHard)}%"></span>
                            </div>
                            <div class="cp-diff-legend">
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-easy"></span>
                                    <span class="cp-diff-name">Easy</span>
                                    <strong>${dsaEasy.toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(dsaEasy)}%</span>
                                </div>
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-medium"></span>
                                    <span class="cp-diff-name">Medium</span>
                                    <strong>${dsaMedium.toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(dsaMedium)}%</span>
                                </div>
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-hard"></span>
                                    <span class="cp-diff-name">Hard</span>
                                    <strong>${dsaHard.toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(dsaHard)}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderPlatformDifficultyPanel(id, record, allPlatforms) {
        if (id === 'all') {
            return renderAllPlatformsProblemSolving(allPlatforms);
        }
        if (!record) {
            return `<p class="cp-analytics-empty">Select a platform to inspect its problem-solving breakdown.</p>`;
        }
        const s = record.stats || {};
        const d = s.difficultyBreakdown || {};
        const easy = s.easySolved ?? d.easy ?? null;
        const medium = s.mediumSolved ?? d.medium ?? null;
        const hard = s.hardSolved ?? d.hard ?? null;
        const totalSolved = s.problemsSolved ?? null;
        const hasDifficulty = easy != null && medium != null && hard != null && (easy + medium + hard) > 0;
        const diffSum = hasDifficulty ? (Number(easy) + Number(medium) + Number(hard)) : 0;
        const pct = (n) => (diffSum > 0 ? ((Number(n) / diffSum) * 100).toFixed(1) : '0.0');

        const fundamentalsCount = d && (d.school != null || d.basic != null)
            ? (Number(d.school) || 0) + (Number(d.basic) || 0)
            : null;

        const extraBadges = [];
        if (s.contestsParticipated != null) extraBadges.push(`Contests: ${fmtNum(s.contestsParticipated)}`);
        if (s.currentRating != null || s.contestRating != null) extraBadges.push(`Rating: ${fmtNum(s.currentRating ?? s.contestRating)}`);
        if (s.highestRating != null || s.maxRating != null) extraBadges.push(`Peak Rating: ${fmtNum(s.highestRating ?? s.maxRating)}`);
        if (Array.isArray(s.badges) && s.badges.length) {
            extraBadges.push(`Badges: ${s.badges.map((b) => `${b.name} ${b.stars}★`).join(', ')}`);
        }

        return `
            <div class="cp-ps-summary">
                <div class="cp-ps-total-box">
                    <div>
                        <span class="cp-ps-platform-tag">${escapeHtml(record.name)}</span>
                        ${extraBadges.length ? `<p class="cp-ps-extra-meta">${escapeHtml(extraBadges.join(' · '))}</p>` : ''}
                    </div>
                    <div class="cp-ps-total-row">
                        <span class="cp-ps-total-label">${id === 'hackerrank' ? 'Challenges Solved' : 'Total Problems Solved'}</span>
                        <strong class="cp-ps-total-val">${totalSolved != null ? fmtNum(totalSolved) : 'Unavailable'}</strong>
                    </div>
                </div>
                ${fundamentalsCount != null ? `
                    <div class="cp-ps-fundamentals-row">
                        <span>Fundamentals (School: ${fmtNum(d.school)}, Basic: ${fmtNum(d.basic)})</span>
                        <strong>${fmtNum(fundamentalsCount)}</strong>
                    </div>
                ` : ''}
                ${hasDifficulty ? `
                    <div class="cp-ps-dsa-visual">
                        ${renderDsaDonut(Number(easy), Number(medium), Number(hard))}
                        <div class="cp-ps-dsa-bars">
                            <div class="cp-diff-bar" role="img" aria-label="${escapeHtml(record.name)}: Easy ${easy}, Medium ${medium}, Hard ${hard}">
                                <span class="cp-diff-seg is-easy" style="width:${pct(easy)}%"></span>
                                <span class="cp-diff-seg is-medium" style="width:${pct(medium)}%"></span>
                                <span class="cp-diff-seg is-hard" style="width:${pct(hard)}%"></span>
                            </div>
                            <div class="cp-diff-legend">
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-easy"></span>
                                    <span class="cp-diff-name">Easy</span>
                                    <strong>${Number(easy).toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(easy)}%</span>
                                </div>
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-medium"></span>
                                    <span class="cp-diff-name">Medium</span>
                                    <strong>${Number(medium).toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(medium)}%</span>
                                </div>
                                <div class="cp-diff-item">
                                    <span class="cp-diff-dot is-hard"></span>
                                    <span class="cp-diff-name">Hard</span>
                                    <strong>${Number(hard).toLocaleString()}</strong>
                                    <span class="cp-diff-pct">${pct(hard)}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div class="cp-ps-unavailable">
                        <i class="fas fa-info-circle" aria-hidden="true"></i>
                        <span>${escapeHtml(record.name)} does not expose a verified Easy / Medium / Hard difficulty breakdown via its public API. Only verified platform totals and competitive statistics are displayed above.</span>
                    </div>
                `}
            </div>
        `;
    }

    function renderContestChart(record) {
        const history = record?.ratingHistory || [];
        if (history.length < 2) {
            return `<p class="cp-analytics-empty">Insufficient historical contest rating data for ${escapeHtml(record?.name || 'this platform')}.</p>`;
        }

        const width = 680;
        const height = 220;
        const pad = { top: 20, right: 20, bottom: 32, left: 48 };
        const innerW = width - pad.left - pad.right;
        const innerH = height - pad.top - pad.bottom;

        const ratings = history.map((h) => h.rating);
        const minR = Math.floor((Math.min(...ratings) - 40) / 50) * 50;
        const maxR = Math.ceil((Math.max(...ratings) + 40) / 50) * 50;
        const rangeR = Math.max(50, maxR - minR);

        const coords = history.map((pt, idx) => {
            const x = pad.left + (idx / (history.length - 1)) * innerW;
            const y = pad.top + innerH - ((pt.rating - minR) / rangeR) * innerH;
            return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), ...pt };
        });

        const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x},${c.y}`).join(' ');
        const areaPath = `${linePath} L${coords[coords.length - 1].x},${pad.top + innerH} L${coords[0].x},${pad.top + innerH} Z`;
        const ticks = [minR, Math.round(minR + rangeR / 2), maxR];

        const s = record.stats || {};
        const currentRating = s.currentRating ?? s.contestRating ?? ratings[ratings.length - 1];
        const maxRating = s.highestRating ?? s.maxRating ?? Math.max(...ratings);

        return `
            <div class="cp-contest-meta-pills">
                <span class="cp-contest-stat-pill">Current Rating: <strong>${fmtNum(currentRating)}</strong></span>
                <span class="cp-contest-stat-pill">Maximum Rating: <strong>${fmtNum(maxRating)}</strong></span>
                <span class="cp-contest-stat-pill">Rated Contests: <strong>${history.length}</strong></span>
            </div>
            <div class="cp-chart-wrap">
                <svg viewBox="0 0 ${width} ${height}" class="cp-rating-svg" role="img" aria-label="${escapeHtml(record.name)} rating progression chart">
                    <defs>
                        <linearGradient id="cpAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.32" />
                            <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.02" />
                        </linearGradient>
                        <linearGradient id="cpLineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#14b8a6" />
                            <stop offset="100%" stop-color="#8b5cf6" />
                        </linearGradient>
                    </defs>
                    ${ticks.map((t) => {
                        const ty = pad.top + innerH - ((t - minR) / rangeR) * innerH;
                        return `
                            <line x1="${pad.left}" y1="${ty}" x2="${width - pad.right}" y2="${ty}" class="cp-chart-grid" />
                            <text x="${pad.left - 8}" y="${ty + 4}" text-anchor="end" class="cp-chart-axis">${t}</text>
                        `;
                    }).join('')}
                    <path d="${areaPath}" fill="url(#cpAreaGrad)" />
                    <path d="${linePath}" fill="none" stroke="url(#cpLineGrad)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                    ${coords.map((c) => `
                        <circle cx="${c.x}" cy="${c.y}" r="4" class="cp-chart-point"
                            data-contest="${escapeHtml(c.contestName || 'Contest')}"
                            data-date="${escapeHtml(c.date)}"
                            data-rating="${escapeHtml(c.rating)}"
                            data-rank="${c.rank != null ? escapeHtml(c.rank) : ''}">
                            <title>${escapeHtml(`${c.contestName || 'Contest'} (${c.date}) — Rating: ${c.rating}${c.rank != null ? `, Rank: #${c.rank}` : ''}`)}</title>
                        </circle>
                    `).join('')}
                    <text x="${pad.left}" y="${height - 8}" class="cp-chart-axis">${escapeHtml(history[0].date)}</text>
                    <text x="${width - pad.right}" y="${height - 8}" text-anchor="end" class="cp-chart-axis">${escapeHtml(history[history.length - 1].date)}</text>
                </svg>
                <div class="cp-chart-readout" id="cp-chart-readout">
                    Hover or tap a contest point to inspect rating &amp; rank details.
                </div>
            </div>
        `;
    }

    function renderPlatformComparison(platforms) {
        const comparable = Object.values(platforms || {}).filter(
            (rec) => typeof rec.stats?.problemsSolved === 'number' && rec.stats.problemsSolved > 0
        );

        if (!comparable.length) {
            return `<p class="cp-analytics-empty">Platform problem-count comparison will populate as platforms report solved totals.</p>`;
        }

        const maxSolved = Math.max(...comparable.map((r) => r.stats.problemsSolved));
        return `
            <div class="cp-compare-list">
                ${comparable
                    .sort((a, b) => b.stats.problemsSolved - a.stats.problemsSolved)
                    .map((rec) => {
                        const pct = Math.max(4, Math.round((rec.stats.problemsSolved / maxSolved) * 100));
                        return `
                            <div class="cp-compare-row">
                                <div class="cp-compare-head">
                                    <span>${escapeHtml(rec.name)}</span>
                                    <strong>${rec.stats.problemsSolved.toLocaleString()} solved</strong>
                                </div>
                                <div class="cp-compare-track">
                                    <div class="cp-compare-fill" style="width: ${pct}%"></div>
                                </div>
                            </div>
                        `;
                    })
                    .join('')}
            </div>
            <p class="cp-analytics-footnote">Compares platform-reported problem counts only; incompatible metrics (ratings, badges) are kept separate.</p>
        `;
    }

    async function loadDashboard(isRefresh = false) {
        const root = document.getElementById('coding-profiles-root');
        if (!root) return;

        if (!isRefresh) {
            root.innerHTML = `
                <div class="cp-loading-state">
                    <i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i>
                    <span>Loading coding profiles snapshot...</span>
                </div>
            `;
        }

        try {
            const url = isRefresh ? `${DATA_URL}?t=${Date.now()}` : DATA_URL;
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            renderDashboard(root, data);
        } catch (err) {
            root.innerHTML = `
                <div class="cp-error-state">
                    <i class="fas fa-exclamation-triangle" aria-hidden="true"></i>
                    <h3>Unable to load Coding Profiles snapshot</h3>
                    <p>${escapeHtml(err.message)}. Run <code>node scripts/coding-sync/sync.mjs</code> or wait for the scheduled GitHub Actions sync.</p>
                </div>
            `;
        }
    }

    function renderDashboard(root, data) {
        const platforms = data.platforms || {};
        const platformOrder = Object.keys(platforms);
        const contestPlatforms = platformOrder.filter(
            (id) => CONTEST_ELIGIBLE_IDS.has(id) && (platforms[id].ratingHistory || []).length >= 2
        );

        let activePsPlatform = 'all';
        let activeHeatmapMode = 'overall';
        const overallHeatmapMap = buildOverallActivityMap(platforms);
        let activeHeatmapYear = getAvailableYears(overallHeatmapMap)[0] || '';
        let activeChartPlatform = contestPlatforms[0] || '';
        const heatmapPlatformOrder = HEATMAP_PLATFORM_IDS.filter((id) => platforms[id]);
        const psPlatformOrder = PS_ELIGIBLE_IDS.filter((id) => platforms[id]);
        const summary = data.summary || {};

        const fallbackActiveDays = Object.values(data.activityHeatmap || {}).filter((v) => Number(v) > 0).length;
        const totalActiveDays = summary.totalActiveDays ?? fallbackActiveDays;

        root.innerHTML = `
            <!-- A. Dashboard Header -->
            <div class="cp-header">
                <div class="cp-header-copy">
                    <span class="case-section-eyebrow">BEYOND THE CONTESTS</span>
                    <h2 class="ach-main-heading">Coding <span>Profiles</span></h2>
                    <p class="ach-main-desc">A unified view of my competitive programming journey, problem-solving progress and coding activity across platforms.</p>
                </div>
                <div class="cp-sync-bar">
                    <div class="cp-sync-meta">
                        <span class="cp-overall-badge is-${escapeHtml(data.overallStatus || 'partial')}">
                            <span class="cp-status-dot"></span>
                            Sync: ${escapeHtml((data.overallStatus || 'unknown').toUpperCase())}
                        </span>
                        <span class="cp-sync-item"><i class="far fa-clock" aria-hidden="true"></i> Last sync: <strong>${escapeHtml(formatTimestamp(data.lastSuccessfulSync))}</strong></span>
                        <span class="cp-sync-item"><i class="far fa-calendar-alt" aria-hidden="true"></i> Next update: <strong>${escapeHtml(formatNextUpdate(data.nextScheduledSync))}</strong></span>
                    </div>
                    <button type="button" id="cp-refresh-btn" class="cp-refresh-btn" aria-label="Reload latest cached snapshot" title="Reload latest cached snapshot">
                        <i class="fas fa-sync-alt" aria-hidden="true"></i>
                        <span>Refresh Snapshot</span>
                    </button>
                </div>
            </div>

            <!-- B. Overall Coding Overview (4 Cards) -->
            <section class="cp-section" aria-label="Overall Coding Overview">
                <div class="cp-overview-grid">
                    <div class="cp-overview-card">
                        <span class="cp-overview-label">Total Problems Solved</span>
                        <strong class="cp-overview-value">${fmtNum(summary.platformReportedSolved)}</strong>
                        <span class="cp-overview-sub">Platform-reported sum (not deduplicated)</span>
                    </div>
                    <div class="cp-overview-card">
                        <span class="cp-overview-label">Contests Attended</span>
                        <strong class="cp-overview-value">${fmtNum(summary.totalContests)}</strong>
                        <span class="cp-overview-sub">Normalized across contest platforms</span>
                    </div>
                    <div class="cp-overview-card">
                        <span class="cp-overview-label">Maximum Streak</span>
                        <strong class="cp-overview-value">${summary.maximumStreak != null ? `${fmtNum(summary.maximumStreak)} days` : '—'}</strong>
                        <span class="cp-overview-sub">${summary.maximumStreakPlatform ? `Longest consecutive streak · ${escapeHtml(summary.maximumStreakPlatform)}` : 'No verified streak data'}</span>
                    </div>
                    <div class="cp-overview-card">
                        <span class="cp-overview-label">Total Active Days</span>
                        <strong class="cp-overview-value">${fmtNum(totalActiveDays)}</strong>
                        <span class="cp-overview-sub">Unique dates from available activity history</span>
                    </div>
                </div>
            </section>

            <!-- C. Individual Platform Analytics (Content-Based Masonry) -->
            <section class="cp-section" aria-labelledby="cp-platforms-heading">
                <div class="cp-section-head">
                    <h3 id="cp-platforms-heading" class="case-section-heading">Platform <span>Analytics</span></h3>
                </div>
                <div class="cp-platform-masonry">
                    ${platformOrder.map((id) => {
                        const rec = platforms[id];
                        const meta = PLATFORM_META[id] || { icon: 'fas fa-code', accent: 'teal' };
                        return `
                            <article class="cp-platform-card accent-${meta.accent}">
                                <div class="cp-platform-head">
                                    <div class="cp-platform-title-wrap">
                                        <span class="cp-platform-icon"><i class="${meta.icon}" aria-hidden="true"></i></span>
                                        <div>
                                            <h4 class="cp-platform-name">${escapeHtml(rec.name)}</h4>
                                            <span class="cp-platform-handle">${rec.username ? `@${escapeHtml(rec.username)}` : 'Handle not set'}</span>
                                        </div>
                                    </div>
                                    ${getStatusBadge(rec.syncStatus)}
                                </div>
                                <div class="cp-platform-body">
                                    ${renderPlatformMetrics(id, rec)}
                                </div>
                                ${rec.profileUrl ? `
                                    <div class="cp-platform-foot">
                                        <a href="${escapeHtml(rec.profileUrl)}" target="_blank" rel="noopener noreferrer" class="cp-profile-link">View Profile <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
                                    </div>
                                ` : ''}
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>

            <!-- D. Coding Activity & Problem-Solving Analytics -->
            <section class="cp-section" aria-labelledby="cp-analytics-heading">
                <div class="cp-section-head">
                    <h3 id="cp-analytics-heading" class="case-section-heading">Coding Activity <span>Analytics</span></h3>
                </div>

                <div class="cp-analytics-stack">
                    <!-- 1. Overall & Platform-Specific Submission Heatmaps -->
                    <div class="cp-analytics-panel">
                        <div class="cp-panel-head-row">
                            <h4 class="cp-panel-title"><i class="fas fa-calendar-check" aria-hidden="true"></i> Submission Activity</h4>
                        </div>
                        <div id="cp-heatmap-panel-body">
                            ${renderPlatformHeatmapPanel(activeHeatmapMode, platforms, activeHeatmapYear)}
                        </div>
                        <div class="cp-hm-selector-footer">
                            <span class="cp-hm-selector-label">View Activity:</span>
                            <div class="cp-platform-tabs" role="tablist" aria-label="Select overall or individual platform heatmap">
                                <button type="button" role="tab"
                                    class="cp-tab-btn cp-hm-tab-btn is-active"
                                    aria-selected="true"
                                    data-hm-platform="overall">
                                    Overall
                                </button>
                                ${heatmapPlatformOrder.map((id) => `
                                    <button type="button" role="tab"
                                        class="cp-tab-btn cp-hm-tab-btn"
                                        aria-selected="false"
                                        data-hm-platform="${id}">
                                        ${escapeHtml(platforms[id].name)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- 2. Interactive Problem-Solving Analytics (Full Width Balanced) -->
                    <div class="cp-analytics-panel">
                        <div class="cp-panel-head-row">
                            <h4 class="cp-panel-title"><i class="fas fa-chart-pie" aria-hidden="true"></i> Problem-Solving Analytics</h4>
                            <div class="cp-platform-tabs" role="tablist" aria-label="Select platform for problem-solving analytics">
                                <button type="button" role="tab"
                                    class="cp-tab-btn cp-ps-tab-btn is-active"
                                    aria-selected="true"
                                    data-ps-platform="all">
                                    All Platforms
                                </button>
                                ${psPlatformOrder.map((id) => `
                                    <button type="button" role="tab"
                                        class="cp-tab-btn cp-ps-tab-btn"
                                        aria-selected="false"
                                        data-ps-platform="${id}">
                                        ${escapeHtml(platforms[id].name)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                        <div id="cp-ps-panel-body">
                            ${renderPlatformDifficultyPanel(activePsPlatform, null, platforms)}
                        </div>
                    </div>

                    <!-- 3. Platform Comparison -->
                    <div class="cp-analytics-panel">
                        <h4 class="cp-panel-title"><i class="fas fa-balance-scale" aria-hidden="true"></i> Platform Comparison</h4>
                        ${renderPlatformComparison(platforms)}
                    </div>

                    <!-- 4. Contest Performance (Eligible Platforms Only) -->
                    <div class="cp-analytics-panel">
                        <div class="cp-panel-head-row">
                            <h4 class="cp-panel-title"><i class="fas fa-chart-line" aria-hidden="true"></i> Contest Performance</h4>
                            ${contestPlatforms.length ? `
                                <div class="cp-platform-tabs" role="tablist" aria-label="Select eligible platform for contest performance">
                                    ${contestPlatforms.map((id) => `
                                        <button type="button" role="tab"
                                            class="cp-tab-btn cp-contest-tab-btn ${id === activeChartPlatform ? 'is-active' : ''}"
                                            aria-selected="${id === activeChartPlatform ? 'true' : 'false'}"
                                            data-platform="${id}">
                                            ${escapeHtml(platforms[id].name)}
                                        </button>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                        <div id="cp-contest-chart-container">
                            ${activeChartPlatform ? renderContestChart(platforms[activeChartPlatform]) : '<p class="cp-analytics-empty">No platforms with contest rating progression history are currently available.</p>'}
                        </div>
                    </div>
                </div>
            </section>
        `;

        const refreshBtn = document.getElementById('cp-refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', async () => {
                refreshBtn.classList.add('is-spinning');
                await loadDashboard(true);
            });
        }

        // Overall & platform-specific heatmap tabs & year selector
        const hmTabs = root.querySelectorAll('.cp-hm-tab-btn');
        const hmBody = document.getElementById('cp-heatmap-panel-body');
        const bindYearSelector = () => {
            const yrSel = document.getElementById('cp-heatmap-year-select');
            if (!yrSel || !hmBody) return;
            yrSel.addEventListener('change', () => {
                activeHeatmapYear = yrSel.value;
                hmBody.innerHTML = renderPlatformHeatmapPanel(activeHeatmapMode, platforms, activeHeatmapYear);
                bindYearSelector();
            });
        };
        bindYearSelector();

        hmTabs.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeHeatmapMode = btn.dataset.hmPlatform;
                const mapForMode = activeHeatmapMode === 'overall'
                    ? buildOverallActivityMap(platforms)
                    : (platforms[activeHeatmapMode]?.activityByDate || {});
                activeHeatmapYear = getAvailableYears(mapForMode)[0] || '';
                hmTabs.forEach((t) => {
                    const active = t === btn;
                    t.classList.toggle('is-active', active);
                    t.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                if (hmBody) {
                    hmBody.innerHTML = renderPlatformHeatmapPanel(activeHeatmapMode, platforms, activeHeatmapYear);
                    bindYearSelector();
                }
            });
        });

        // Problem-Solving Analytics tabs (All Platforms + 7 platforms)
        const psTabs = root.querySelectorAll('.cp-ps-tab-btn');
        const psBody = document.getElementById('cp-ps-panel-body');
        psTabs.forEach((btn) => {
            btn.addEventListener('click', () => {
                activePsPlatform = btn.dataset.psPlatform;
                psTabs.forEach((t) => {
                    const active = t === btn;
                    t.classList.toggle('is-active', active);
                    t.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                if (psBody) {
                    psBody.innerHTML = renderPlatformDifficultyPanel(activePsPlatform, platforms[activePsPlatform], platforms);
                }
            });
        });

        // Contest Performance tabs (eligible platforms only)
        const contestTabs = root.querySelectorAll('.cp-contest-tab-btn');
        const chartContainer = document.getElementById('cp-contest-chart-container');
        const bindChartReadout = () => {
            const readout = document.getElementById('cp-chart-readout');
            if (!readout || !chartContainer) return;
            chartContainer.querySelectorAll('.cp-chart-point').forEach((pt) => {
                pt.addEventListener('mouseenter', () => {
                    const rankStr = pt.dataset.rank ? ` · Rank #${pt.dataset.rank}` : '';
                    readout.textContent = `${pt.dataset.contest} (${pt.dataset.date}) — Rating: ${pt.dataset.rating}${rankStr}`;
                });
            });
        };
        bindChartReadout();

        contestTabs.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeChartPlatform = btn.dataset.platform;
                contestTabs.forEach((t) => {
                    const active = t === btn;
                    t.classList.toggle('is-active', active);
                    t.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                if (chartContainer) {
                    chartContainer.innerHTML = renderContestChart(platforms[activeChartPlatform]);
                    bindChartReadout();
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', () => loadDashboard(false));
})();
