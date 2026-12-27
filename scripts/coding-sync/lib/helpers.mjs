export async function fetchJson(url, options = {}, timeoutMs = 12000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, {
            ...options,
            signal: controller.signal,
            headers: {
                'User-Agent': 'Sathiyarajan-Portfolio-Sync/1.0 (+https://github.com/Sathiyarajan-k/SathiyaRajan)',
                'Accept': 'application/json',
                ...(options.headers || {})
            }
        });
        if (!res.ok) {
            throw new Error(`HTTP ${res.status} ${res.statusText}`);
        }
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

export function hasNonNullValues(obj) {
    if (!obj || typeof obj !== 'object') return false;
    if (Array.isArray(obj)) return obj.length > 0;
    return Object.values(obj).some((val) => {
        if (val === null || val === undefined || val === '') return false;
        if (typeof val === 'object') return hasNonNullValues(val);
        return true;
    });
}

export function toIsoDateFromUnix(seconds) {
    return new Date(Number(seconds) * 1000).toISOString().slice(0, 10);
}
