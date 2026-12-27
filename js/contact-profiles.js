// Configurable Profile Hub data & renderer for /contact/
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

    const PROFILE_GROUPS = [
        {
            id: 'professional',
            title: 'Professional Profiles',
            accent: 'teal',
            items: [
                {
                    name: 'LinkedIn',
                    url: 'https://www.linkedin.com/in/sathiyarajan-k/',
                    iconHtml: '<i class="fab fa-linkedin-in" aria-hidden="true"></i>'
                },
                {
                    name: 'GitHub',
                    url: 'https://github.com/Sathiyarajan-k',
                    iconHtml: '<i class="fab fa-github" aria-hidden="true"></i>'
                },
                {
                    name: 'Personal Portfolio',
                    url: BASE_PATH,
                    iconHtml: '<i class="fas fa-globe" aria-hidden="true"></i>'
                },
                {
                    name: 'Codolio',
                    url: 'https://codolio.com/profile/Sathiyarajan',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="17" r="4" stroke="currentColor" stroke-width="2"/></svg>'
                }
            ]
        },
        {
            id: 'competitive',
            title: 'Competitive Programming',
            accent: 'emerald',
            items: [
                {
                    name: 'LeetCode',
                    url: 'https://leetcode.com/u/Sathiya_19/',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.5 4.5L6.5 11.5C5.1 12.9 5.1 15.1 6.5 16.5L8.5 18.5C9.9 19.9 12.1 19.9 13.5 18.5L16.5 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M11 14H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
                },
                {
                    name: 'CodeChef',
                    url: 'https://www.codechef.com/users/sathiya_19',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 10C7.5 8.1 9.5 7 12 7C14.5 7 16.5 8.1 16.5 10C16.5 11.1 15.7 11.9 14.5 12.3V16H9.5V12.3C8.3 11.9 7.5 11.1 7.5 10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 19H15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
                },
                {
                    name: 'Codeforces',
                    url: 'https://codeforces.com/profile/sathiya_19',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="4" height="9" rx="1" fill="currentColor" fill-opacity="0.75"/><rect x="10" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="16" y="12" width="4" height="7" rx="1" fill="currentColor" fill-opacity="0.6"/></svg>'
                },
                {
                    name: 'GeeksforGeeks',
                    url: 'https://www.geeksforgeeks.org/profile/sathiya19',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 8.5C9.4 7.5 7.5 7.7 6.5 9C5.5 10.3 5.5 13.7 6.5 15C7.5 16.3 9.4 16.5 10.5 15.5V12.2H8.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 8.5C14.6 7.5 16.5 7.7 17.5 9C18.5 10.3 18.5 13.7 17.5 15C16.5 16.3 14.6 16.5 13.5 15.5V12.2H15.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                },
                {
                    name: 'Code360',
                    url: 'https://www.naukri.com/code360/profile/Sathiyarajan',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.5 10L7.5 12L9.5 14M14.5 10L16.5 12L14.5 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                },
                {
                    name: 'HackerRank',
                    url: 'https://www.hackerrank.com/profile/sathiya19',
                    iconHtml: '<i class="fab fa-hackerrank" aria-hidden="true"></i>'
                },
                {
                    name: 'AtCoder',
                    url: 'https://atcoder.jp/users/Sathiya_19',
                    iconHtml: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4L19 19H15.6L14 15.3H10L8.4 19H5L12 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.7 12.6H13.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
                }
            ]
        },
        {
            id: 'social',
            title: 'Social Media',
            accent: 'violet',
            items: [
                {
                    name: 'Instagram',
                    url: 'https://www.instagram.com/sathiya_.19_/',
                    iconHtml: '<i class="fab fa-instagram" aria-hidden="true"></i>'
                },
                {
                    name: 'X',
                    url: null, // Configurable: add your X profile URL here when ready
                    iconHtml: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
                }
            ]
        }
    ];

    window.PORTFOLIO_CONTACT_PROFILES = PROFILE_GROUPS;

    function escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderProfileHub() {
        const root = document.getElementById('contact-profile-hub');
        if (!root) return;

        root.innerHTML = `
            <div class="contact-hub">
                <div class="contact-hub-head">
                    <span class="contact-hub-eyebrow">PROFILE HUB</span>
                    <h3 class="contact-hub-title">Find Me Online</h3>
                </div>
                <div class="contact-hub-groups">
                    ${PROFILE_GROUPS.map((group) => `
                        <div class="contact-hub-group accent-${escapeHtml(group.accent)}">
                            <h4 class="contact-hub-group-title">${escapeHtml(group.title)}</h4>
                            <div class="contact-hub-grid">
                                ${group.items.map((item) => {
                                    if (!item.url) {
                                        return `
                                            <span class="contact-hub-card is-unlinked" aria-disabled="true" title="URL not configured yet">
                                                <span class="contact-hub-icon">${item.iconHtml}</span>
                                                <span class="contact-hub-name">${escapeHtml(item.name)}</span>
                                                <span class="contact-hub-pending">Soon</span>
                                            </span>
                                        `;
                                    }
                                    return `
                                        <a href="${escapeHtml(item.url)}"
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           class="contact-hub-card"
                                           aria-label="${escapeHtml(item.name)} (opens in a new tab)">
                                            <span class="contact-hub-icon">${item.iconHtml}</span>
                                            <span class="contact-hub-name">${escapeHtml(item.name)}</span>
                                            <i class="fas fa-external-link-alt contact-hub-ext" aria-hidden="true"></i>
                                        </a>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    document.addEventListener('DOMContentLoaded', renderProfileHub);
})();
