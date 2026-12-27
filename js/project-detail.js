// Reusable Technical Case-Study Project Detail Renderer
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

    const root = document.getElementById('project-detail-root');
    if (!root || !window.PORTFOLIO_PROJECTS) return;

    const slug = root.getAttribute('data-project-slug');
    const project = window.PORTFOLIO_PROJECTS[slug];

    if (!project) {
        root.innerHTML = `
            <div class="container case-study-container">
                <a href="${withBase('/projects/')}" class="back-projects-link">
                    <i class="fas fa-arrow-left"></i>
                    <span>Back to Projects</span>
                </a>
                <div class="case-study-card">
                    <h2 class="case-section-heading">Project Not Found</h2>
                </div>
            </div>
        `;
        return;
    }

    document.title = `${project.title} - Sathiyarajan K`;
    if (project.accent) {
        root.setAttribute('data-project-accent', project.accent);
    }

    function renderTechStack(stack) {
        if (!stack || Object.keys(stack).length === 0) return '';
        return `
            <div class="case-stack-groups">
                ${Object.entries(stack).map(([category, items]) => `
                    <div class="case-study-card case-stack-card">
                        <h3 class="case-card-subtitle">${category}</h3>
                        <div class="case-tech-items">
                            ${items.map(tech => {
                                const isObj = typeof tech === 'object' && tech !== null;
                                const name = isObj ? tech.name : tech;
                                const detail = isObj ? tech.detail : '';
                                const iconHtml = isObj && tech.icon ? `<i class="${tech.icon}" aria-hidden="true"></i>` : '';
                                return `
                                    <div class="case-tech-entry">
                                        <span class="tech-pill case-tech-pill">${iconHtml}<span>${name}</span></span>
                                        ${detail ? `<p class="case-tech-detail">${detail}</p>` : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function renderWorkflow(proj) {
        const parts = [];
        if (proj.workflowDescription) {
            parts.push(`<p class="case-body-text">${proj.workflowDescription}</p>`);
        }
        if (proj.workflowSteps && proj.workflowSteps.length > 0) {
            parts.push(`
                <div class="case-workflow-steps">
                    ${proj.workflowSteps.map((step, idx) => `
                        <div class="case-study-card case-workflow-step">
                            <span class="case-step-num">${String(idx + 1).padStart(2, '0')}</span>
                            <div>
                                <h3 class="case-card-subtitle">${step.title}</h3>
                                ${step.description ? `<p class="case-body-text">${step.description}</p>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `);
        }
        if (proj.architectureDiagram) {
            parts.push(`
                <div class="case-architecture-wrap">
                    <img src="${proj.architectureDiagram}" alt="${proj.title} architecture diagram">
                </div>
            `);
        }
        return parts.join('');
    }

    function renderFeatures(features) {
        if (!features || features.length === 0) return '';
        return `
            <div class="case-features-grid">
                ${features.map(f => {
                    const isObj = typeof f === 'object' && f !== null;
                    const title = isObj ? f.title : f;
                    const desc = isObj ? (f.description || '') : '';
                    const icon = isObj && f.icon ? f.icon : 'fas fa-check-circle';
                    return `
                        <article class="case-study-card case-feature-card">
                            <div class="case-feature-icon"><i class="${icon}"></i></div>
                            <h3 class="case-card-subtitle">${title}</h3>
                            ${desc ? `<p class="case-body-text">${desc}</p>` : ''}
                        </article>
                    `;
                }).join('')}
            </div>
        `;
    }

    function renderApplications(apps) {
        if (!apps || apps.length === 0) return '';
        return `
            <div class="case-applications-grid">
                ${apps.map(app => {
                    const isObj = typeof app === 'object' && app !== null;
                    const title = isObj ? app.title : app;
                    const desc = isObj ? (app.description || '') : '';
                    const audience = isObj ? (app.audience || '') : '';
                    const icon = isObj && app.icon ? app.icon : 'fas fa-layer-group';
                    return `
                        <article class="case-study-card case-application-card">
                            <div class="case-feature-icon case-icon-purple"><i class="${icon}"></i></div>
                            <h3 class="case-card-subtitle">${title}</h3>
                            ${audience ? `<span class="case-audience-tag">${audience}</span>` : ''}
                            ${desc ? `<p class="case-body-text">${desc}</p>` : ''}
                        </article>
                    `;
                }).join('')}
            </div>
        `;
    }

    function renderAdvantagesLimitations(advLim) {
        if (!advLim) return '';
        return `
            <div class="case-adv-grid">
                ${advLim.advantages ? `
                    <article class="case-study-card">
                        <h3 class="case-card-subtitle">Advantages</h3>
                        <ul class="case-bullet-list">
                            ${advLim.advantages.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </article>
                ` : ''}
                ${advLim.limitations ? `
                    <article class="case-study-card">
                        <h3 class="case-card-subtitle">Limitations</h3>
                        <ul class="case-bullet-list">
                            ${advLim.limitations.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </article>
                ` : ''}
            </div>
        `;
    }

    function renderProjectInfo(infoList) {
        if (!infoList || infoList.length === 0) return '';
        return `
            <div class="case-info-grid">
                ${infoList.map(item => `
                    <div class="case-study-card case-info-item">
                        <span class="case-info-label">${item.label}</span>
                        <strong class="case-info-value">${item.value}</strong>
                    </div>
                `).join('')}
            </div>
        `;
    }

    const headerDesc = project.overviewDescription || project.shortDescription || '';

    const heroActions = [];
    if (project.githubUrl) {
        heroActions.push(
            `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small"><i class="fab fa-github"></i><span>GitHub Repository</span></a>`
        );
    }
    if (project.demoUrl) {
        heroActions.push(
            `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-outline"><i class="fas fa-external-link-alt"></i><span>Live Demo</span></a>`
        );
    }

    const statusIcon = project.status && project.status.toLowerCase().includes('completed')
        ? 'fas fa-check-circle'
        : 'fas fa-spinner fa-spin';

    const bannerHtml = project.visualTheme && window.renderProjectVisual
        ? window.renderProjectVisual(project)
        : (project.previewImage ? `<img src="${withBase(project.previewImage)}" alt="${project.previewAlt || project.title}" class="${project.previewContain ? 'project-logo-img' : ''}">` : '');

    root.innerHTML = `
        <div class="container case-study-container">
            <a href="${withBase('/projects/')}" class="back-projects-link">
                <i class="fas fa-arrow-left"></i>
                <span>Back to Projects</span>
            </a>

            <header class="case-study-hero">
                ${project.status ? `<div class="case-hero-meta"><span class="project-status"><i class="${statusIcon}"></i> ${project.status}</span></div>` : ''}
                <h1 class="case-title">${project.title}</h1>
                ${project.subtitle ? `<p class="case-subtitle">${project.subtitle}</p>` : ''}
                ${headerDesc ? `<p class="case-hero-desc">${headerDesc}</p>` : ''}
                ${heroActions.length > 0 ? `<div class="case-hero-actions">${heroActions.join('')}</div>` : ''}
            </header>

            ${bannerHtml ? `<div class="case-banner-wrap">${bannerHtml}</div>` : ''}

            <div class="case-sections-flow">
                <section class="case-section" aria-labelledby="case-tech-heading">
                    <h2 id="case-tech-heading" class="case-section-heading">Technology <span>Stack</span></h2>
                    ${renderTechStack(project.techStack)}
                </section>

                <section class="case-section" aria-labelledby="case-workflow-heading">
                    <h2 id="case-workflow-heading" class="case-section-heading">Workflow &amp; <span>Implementation</span></h2>
                    ${renderWorkflow(project)}
                </section>

                <section class="case-section" aria-labelledby="case-features-heading">
                    <h2 id="case-features-heading" class="case-section-heading">Key <span>Features</span></h2>
                    ${renderFeatures(project.keyFeatures)}
                </section>

                <section class="case-section" aria-labelledby="case-apps-heading">
                    <h2 id="case-apps-heading" class="case-section-heading">Applications &amp; <span>Uses</span></h2>
                    ${renderApplications(project.applications)}
                    ${renderAdvantagesLimitations(project.advantagesLimitations)}
                    ${renderProjectInfo(project.projectInfo)}
                </section>
            </div>
        </div>
    `;
})();
