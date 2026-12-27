# Coding Profiles Synchronization Architecture

## 1. Platform Integration Matrix

| Platform | Adapter | Integration Mode | Notes |
| --- | --- | --- | --- |
| **LeetCode** | `scripts/coding-sync/adapters/leetcode.mjs` | **Automated** (Public GraphQL) | Fetches solved counts (Easy/Medium/Hard/Total), contest rating, ranking, streak, active days, contest rating history, and daily submission calendar. |
| **Codeforces** | `scripts/coding-sync/adapters/codeforces.mjs` | **Automated** (Official Public REST API) | Uses `user.info`, `user.rating`, and `user.status` once a handle is configured. |
| **AtCoder** | `scripts/coding-sync/adapters/atcoder.mjs` | **Automated** (Public JSON + AtCoder Problems API) | Uses `atcoder.jp/users/{handle}/history/json` and `kenkoooo.com` AC rank API once a handle is configured. |
| **HackerRank** | `scripts/coding-sync/adapters/hackerrank.mjs` | **Automated with Manual Fallback** | Queries public HackerRank profile/badges REST endpoints when accessible; falls back to `data/coding-profiles.manual.json`. |
| **CodeChef** | `scripts/coding-sync/adapters/codechef.mjs` | **Automated (`unofficial-api`)** with Manual Fallback | Uses `codechef-stats.tashif.codes` (`/{handle}`, `/profile/{handle}`, `/rating/{handle}`, `/heatmap/{handle}`), with 12s timeout, stale-cache retention, and fallback to `data/coding-profiles.manual.json`. |
| **GeeksforGeeks** | `scripts/coding-sync/adapters/geeksforgeeks.mjs` | **Automated (`unofficial-api`)** with Manual Fallback | Uses `gfg-stats.tashif.codes` (`/{username}` + optional `/heatmap`), with 12s timeout, stale-cache retention, and fallback to `data/coding-profiles.manual.json`. |
| **Code360** | `scripts/coding-sync/adapters/code360.mjs` | **Automated (`public-api`)** with Manual Fallback | Uses Code360's unauthenticated `public_section` JSON endpoints (`user_details`, `contributions`, `user_rating_data`, `fetch_curr_and_long_streak`), with 12s timeout, stale-cache retention, and fallback to `data/coding-profiles.manual.json`. |

## 2. How 24-Hour Scheduled Synchronization Works

- **Workflow**: `.github/workflows/sync-coding-profiles.yml`
- **Schedule**: `cron: '0 0 * * *'` (runs daily at 00:00 UTC) plus `workflow_dispatch` for manual runs.
- **Resilience**: Each adapter runs inside an isolated `try/catch` in `scripts/coding-sync/sync.mjs`. If one platform fails or times out, its previously cached statistics from `data/coding-profiles.json` are retained with `syncStatus: "stale"` while all other platforms continue syncing.
- **Frontend Behavior**: `/coding-profile/` fetches `/data/coding-profiles.json` (static cached snapshot) rather than hitting third-party APIs from visitors' browsers.

## 3. Data & Snapshot Storage

- `data/coding-profiles.config.json`: Platform handles, URLs, and sync interval (`24` hours).
- `data/coding-profiles.manual.json`: Verified manual statistics for platforms without public APIs.
- `data/coding-profiles.json`: Latest normalized dashboard payload consumed by `js/coding-profiles-renderer.js`.
- `data/coding-profiles.history.json`: Daily historical snapshots (up to 365 days) keyed by `YYYY-MM-DD`.

## 4. Deployment Secrets & Repository Variables

- **Optional Repository Variables (`vars`)**: `HANDLE_LEETCODE`, `HANDLE_CODECHEF`, `HANDLE_CODEFORCES`, `HANDLE_GEEKSFORGEEKS`, `HANDLE_CODE360`, `HANDLE_HACKERRANK`, `HANDLE_ATCODER`
- **Optional Repository Secrets (`secrets`)**: `CODECHEF_API_URL`, `GFG_API_URL`, `CODE360_API_URL` (only needed if you connect a private serverless proxy; never commit credentials to the repo).

## 5. Verifying the Scheduled Workflow

1. Locally: run `node scripts/coding-sync/sync.mjs` and inspect `data/coding-profiles.json`.
2. On GitHub: open **Actions → Sync Coding Profiles → Run workflow**, confirm exit code `0`, and check whether `chore(sync): update coding profiles snapshot` commits updated JSON files.
