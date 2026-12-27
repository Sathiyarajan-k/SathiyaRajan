// Reusable Project Cards Renderer for /projects/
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
    const withBase = (p) => (!p || /^([a-z]+:)?\/\//i.test(p)) ? p : BASE_PATH + p.replace(/^\/+/, '');

    const grid = document.getElementById('projects-grid');
    if (!grid || !window.PORTFOLIO_PROJECTS) return;

    const projects = Object.values(window.PORTFOLIO_PROJECTS);

    function getPrimaryTechs(project) {
        if (Array.isArray(project.primaryTech) && project.primaryTech.length > 0) {
            return project.primaryTech.slice(0, 5);
        }
        if (project.techStack && typeof project.techStack === 'object') {
            return Object.values(project.techStack).flat().map(t => (typeof t === 'object' ? t.name : t)).slice(0, 5);
        }
        return [];
    }

    grid.innerHTML = projects.map(project => {
        const detailUrl = withBase(`/projects/${project.slug}/`);
        const accentAttr = project.accent ? ` data-project-accent="${project.accent}"` : '';
        const previewHtml = project.visualTheme && window.renderProjectVisual
            ? window.renderProjectVisual(project)
            : `<img src="${withBase(project.previewImage)}" alt="${project.previewAlt || project.title}" class="${project.previewContain ? 'project-logo-img' : ''}">`;

        const statusIcon = project.status && project.status.toLowerCase().includes('completed')
            ? 'fas fa-check-circle'
            : 'fas fa-spinner fa-spin';

        const statusHtml = project.status
            ? `<div class="project-card-status-wrap"><span class="project-status"><i class="${statusIcon}"></i> ${project.status}</span></div>`
            : '';

        const techs = getPrimaryTechs(project);
        const techHtml = techs.length > 0
            ? `
                <div class="project-tech-block">
                    <span class="project-tech-heading">Technology Stack</span>
                    <div class="project-card-tech">${techs.map(t => `<span class="tech-pill">${t}</span>`).join('')}</div>
                </div>
            `
            : '';

        const secondaryButtons = [];
        if (project.githubUrl) {
            secondaryButtons.push(
                `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-outline project-sec-btn" onclick="event.stopPropagation()"><i class="fab fa-github"></i><span>GitHub</span></a>`
            );
        }
        if (project.demoUrl) {
            secondaryButtons.push(
                `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-outline project-sec-btn" onclick="event.stopPropagation()"><i class="fas fa-external-link-alt"></i><span>Live Demo</span></a>`
            );
        }

        const secondaryHtml = secondaryButtons.length > 0
            ? `<div class="project-secondary-actions">${secondaryButtons.join('')}</div>`
            : '';

        return `
            <article class="project-card project-card-link"${accentAttr} onclick="window.location.href='${detailUrl}'">
                ${previewHtml}
                <div class="project-info">
                    <h4>${project.title}</h4>
                    <p class="project-desc">${project.shortDescription}</p>
                    ${statusHtml}
                    ${techHtml}
                    <div class="project-card-actions">
                        <a href="${detailUrl}" class="btn btn-small project-view-btn" onclick="event.stopPropagation()">
                            <span>View Details</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                        ${secondaryHtml}
                    </div>
                </div>
            </article>
        `;
    }).join('');
})();
