// Reusable Hybrid Showcase Renderer for /achievements/
(function () {
    const root = document.getElementById('achievements-root');
    const data = window.PORTFOLIO_ACHIEVEMENTS;
    if (!root || !data) return;

    root.innerHTML = `
        <div class="container ach-container">
            <!-- A. Section Introduction -->
            <header class="ach-intro ach-reveal">
                <span class="research-eyebrow">${data.intro.eyebrow}</span>
                <h1 class="ach-main-heading">${data.intro.heading}</h1>
                <p class="ach-main-desc">${data.intro.description}</p>
            </header>

            <!-- B. Featured Achievement -->
            <article class="ach-featured-card ach-reveal" aria-label="Featured Achievement">
                <div class="ach-featured-left">
                    <span class="ach-featured-badge"><i class="fas fa-award"></i> ${data.featured.badge}</span>
                    <h2 class="ach-featured-title">${data.featured.title}</h2>
                    <p class="ach-featured-desc">${data.featured.description}</p>
                    <span class="ach-featured-pill"><i class="fas fa-check-circle"></i> ${data.featured.detail}</span>
                </div>
                <div class="ach-featured-right">
                    <span class="ach-featured-rank">${data.featured.highlight}</span>
                    <span class="ach-featured-sub">Standing</span>
                </div>
            </article>

            <!-- C. Competitive Programming Highlights -->
            <section class="ach-subsection ach-reveal" aria-labelledby="ach-cp-heading">
                <h3 id="ach-cp-heading" class="case-section-heading">Competitive Programming <span>Highlights</span></h3>
                <div class="ach-stats-strip">
                    ${data.competitiveStats.map(stat => `
                        <div class="ach-stat-item">
                            <span class="ach-stat-icon"><i class="${stat.icon}"></i></span>
                            <strong class="ach-stat-value">${stat.value}</strong>
                            <span class="ach-stat-label">${stat.label}</span>
                        </div>
                    `).join('')}
                </div>
                ${data.codolioCta ? `
                    <div class="ach-codolio-cta">
                        <div class="ach-codolio-copy">
                            <h4 class="ach-codolio-heading">${data.codolioCta.heading}</h4>
                            <p class="ach-codolio-desc">${data.codolioCta.description}</p>
                        </div>
                        <a href="${data.codolioCta.url}" target="_blank" rel="noopener noreferrer" class="ach-codolio-link">
                            <span>${data.codolioCta.linkText}</span>
                            <i class="fas fa-external-link-alt" aria-hidden="true"></i>
                        </a>
                    </div>
                ` : ''}
            </section>

            <!-- D. Hackathons & Technical Participation -->
            <section class="ach-subsection ach-reveal" aria-labelledby="ach-hack-heading">
                <h3 id="ach-hack-heading" class="case-section-heading">Hackathons &amp; <span>Technical Participation</span></h3>
                <div class="ach-timeline">
                    ${data.hackathons.map(item => `
                        <article class="ach-timeline-item">
                            <span class="ach-timeline-marker" aria-hidden="true"><i class="${item.icon}"></i></span>
                            <div class="ach-timeline-card">
                                <div class="ach-timeline-head">
                                    <h4>${item.title}</h4>
                                    ${item.meta ? `<span class="ach-timeline-meta">${item.meta}</span>` : ''}
                                </div>
                                <ul class="ach-timeline-points">
                                    ${item.points.map(pt => `<li>${pt}</li>`).join('')}
                                </ul>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>
        </div>
    `;

    // Subtle scroll-triggered entrance animation (respecting prefers-reduced-motion)
    const revealEls = root.querySelectorAll('.ach-reveal');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));
    }
})();
