// Reusable Featured Academic Research Renderer for /research/
(function () {
    const root = document.getElementById('research-root');
    if (!root || !window.PORTFOLIO_RESEARCH) return;

    const meta = window.PORTFOLIO_RESEARCH_META || {};
    const papers = window.PORTFOLIO_RESEARCH;

    function renderArchitectureSvg() {
        return `
            <div class="research-arch-diagram" aria-label="ConG-MoE v2 soft-gating architecture diagram">
                <svg viewBox="0 0 860 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                    <defs>
                        <linearGradient id="resGateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#14b8a6"/>
                            <stop offset="100%" stop-color="#8b5cf6"/>
                        </linearGradient>
                    </defs>
                    <!-- Input -->
                    <rect x="16" y="74" width="150" height="72" rx="14" fill="#111822" stroke="#14b8a6" stroke-width="1.8"/>
                    <text x="91" y="105" text-anchor="middle" fill="#f3f5f9" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Tanglish Input</text>
                    <text x="91" y="125" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Demojized + TF-IDF</text>

                    <!-- Connectors from Input to 3 Heads -->
                    <path d="M166 110 L235 42" stroke="#14b8a6" stroke-opacity="0.6" stroke-width="2"/>
                    <path d="M166 110 L235 110" stroke="#3b82f6" stroke-opacity="0.6" stroke-width="2"/>
                    <path d="M166 110 L235 178" stroke="#8b5cf6" stroke-opacity="0.6" stroke-width="2"/>

                    <!-- Head 1 -->
                    <rect x="235" y="14" width="225" height="54" rx="12" fill="#111822" stroke="#14b8a6" stroke-width="1.6"/>
                    <text x="347" y="37" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">Head 1: Statistical Base</text>
                    <text x="347" y="54" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">Class-Weighted Logistic Reg.</text>

                    <!-- Head 2 -->
                    <rect x="235" y="83" width="225" height="54" rx="12" fill="#111822" stroke="#3b82f6" stroke-width="1.6"/>
                    <text x="347" y="106" text-anchor="middle" fill="#60a5fa" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">Head 2: Conjunction Monitor</text>
                    <text x="347" y="123" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">aana / aanal / but reversals</text>

                    <!-- Head 3 -->
                    <rect x="235" y="152" width="225" height="54" rx="12" fill="#111822" stroke="#8b5cf6" stroke-width="1.6"/>
                    <text x="347" y="175" text-anchor="middle" fill="#c084fc" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">Head 3: Emoji-Conflict</text>
                    <text x="347" y="192" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">Text vs. Emoji Polarity Check</text>

                    <!-- Connectors to Soft Gating -->
                    <path d="M460 42 L535 110" stroke="#14b8a6" stroke-opacity="0.6" stroke-width="2"/>
                    <path d="M460 110 L535 110" stroke="#3b82f6" stroke-opacity="0.6" stroke-width="2"/>
                    <path d="M460 178 L535 110" stroke="#8b5cf6" stroke-opacity="0.6" stroke-width="2"/>

                    <!-- Soft Gating -->
                    <rect x="535" y="72" width="145" height="76" rx="14" fill="#111822" stroke="url(#resGateGrad)" stroke-width="2"/>
                    <text x="607" y="104" text-anchor="middle" fill="#f3f5f9" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">Soft Gating</text>
                    <text x="607" y="124" text-anchor="middle" fill="#a78bfa" font-family="JetBrains Mono, monospace" font-size="10">Low-Confidence Boost</text>

                    <!-- Output -->
                    <path d="M680 110 L725 110" stroke="url(#resGateGrad)" stroke-width="2.2"/>
                    <rect x="725" y="76" width="120" height="68" rx="14" fill="#111822" stroke="#10b981" stroke-width="1.8"/>
                    <text x="785" y="106" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">Sentiment</text>
                    <text x="785" y="124" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">Prediction</text>
                </svg>
            </div>
        `;
    }

    function renderComparisonChart(models) {
        return `
            <div class="research-chart-card">
                <div class="research-chart-header">
                    <div>
                        <h4 class="case-card-subtitle">5-Model Held-Out Benchmark Comparison (N = 5,000)</h4>
                        <p class="research-chart-sub">Comparing Accuracy, Macro-F1 (×100), and Minority-Class Recall across all five evaluated models.</p>
                    </div>
                    <div class="research-chart-legend">
                        <span class="legend-item"><i class="legend-dot dot-acc"></i> Accuracy</span>
                        <span class="legend-item"><i class="legend-dot dot-f1"></i> Macro-F1</span>
                        <span class="legend-item"><i class="legend-dot dot-mix"></i> Mixed Recall</span>
                        <span class="legend-item"><i class="legend-dot dot-unk"></i> Unknown Recall</span>
                    </div>
                </div>
                <div class="research-bars-list">
                    ${models.map(m => `
                        <div class="research-model-row ${m.isProposed ? 'is-proposed' : ''}">
                            <div class="research-model-meta">
                                <strong>${m.name}</strong>
                                <span class="research-model-tag">${m.tag}</span>
                            </div>
                            <div class="research-model-bars">
                                <div class="res-bar-track" title="Accuracy: ${m.accuracy.toFixed(2)}%">
                                    <div class="res-bar-fill fill-acc" style="width: ${m.accuracy}%"></div>
                                    <span class="res-bar-val">${m.accuracy.toFixed(2)}%</span>
                                </div>
                                <div class="res-bar-track" title="Macro-F1: ${m.macroF1Raw}">
                                    <div class="res-bar-fill fill-f1" style="width: ${m.macroF1}%"></div>
                                    <span class="res-bar-val">${m.macroF1Raw}</span>
                                </div>
                                <div class="res-bar-track" title="Mixed-Feelings Recall: ${m.mixedRecall.toFixed(2)}%">
                                    <div class="res-bar-fill fill-mix" style="width: ${m.mixedRecall}%"></div>
                                    <span class="res-bar-val">${m.mixedRecall.toFixed(2)}%</span>
                                </div>
                                <div class="res-bar-track" title="Unknown-State Recall: ${m.unknownRecall.toFixed(2)}%">
                                    <div class="res-bar-fill fill-unk" style="width: ${m.unknownRecall}%"></div>
                                    <span class="res-bar-val">${m.unknownRecall.toFixed(2)}%</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    root.innerHTML = `
        <div class="container research-container">
            <header class="research-intro-header">
                <span class="research-eyebrow">${meta.eyebrow || 'RESEARCH & INNOVATION'}</span>
                <h1 class="research-main-heading">${meta.heading || 'Exploring Ideas. Advancing Technology.'}</h1>
                <p class="research-main-desc">${meta.description || ''}</p>
            </header>

            ${papers.map(paper => `
                <article class="research-paper" id="${paper.id}">
                    <!-- Featured Research Header -->
                    <div class="research-hero-card">
                        <div class="research-status-row">
                            <span class="research-status-badge"><i class="fas fa-flask"></i> ${paper.status}</span>
                            <span class="research-collab-badge"><i class="fas fa-users"></i> Collaborative Research</span>
                        </div>
                        <h2 class="research-paper-title">${paper.shortTitle}</h2>
                        <p class="research-paper-full">${paper.fullTitle}</p>
                        <p class="research-paper-focus"><strong>Research Focus:</strong> ${paper.focus}</p>
                        <p class="research-paper-desc">${paper.description}</p>
                        <div class="research-resource-actions">
                            <a href="${paper.resources.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small">
                                <i class="fab fa-github"></i>
                                <span>View Research Repository</span>
                            </a>
                            <a href="${paper.resources.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-outline">
                                <i class="fas fa-play-circle"></i>
                                <span>Try Interactive Demo</span>
                            </a>
                            <a href="${paper.resources.presentationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-outline">
                                <i class="fas fa-file-powerpoint"></i>
                                <span>View Research Presentation</span>
                            </a>
                        </div>
                    </div>

                    <!-- Research Problem -->
                    <section class="case-section" aria-labelledby="res-problem-${paper.id}">
                        <h3 id="res-problem-${paper.id}" class="case-section-heading">Research <span>Problem</span></h3>
                        <p class="research-lead-text">${paper.problem.summary}</p>
                        <div class="research-challenges-grid">
                            ${paper.problem.challenges.map(c => `
                                <div class="case-study-card research-mini-card">
                                    <div class="case-feature-icon"><i class="${c.icon}"></i></div>
                                    <h4 class="case-card-subtitle">${c.title}</h4>
                                    <p class="case-body-text">${c.detail}</p>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Proposed Methodology -->
                    <section class="case-section" aria-labelledby="res-method-${paper.id}">
                        <h3 id="res-method-${paper.id}" class="case-section-heading">Proposed <span>Methodology</span></h3>
                        <div class="research-pipeline-strip">
                            <span class="research-pipeline-label">Preprocessing &amp; Features:</span>
                            <div class="research-pipeline-pills">
                                ${paper.methodology.preprocessing.map((step, i) => `
                                    <span class="tech-pill">${step}</span>${i < paper.methodology.preprocessing.length - 1 ? '<i class="fas fa-arrow-right pipeline-arrow" aria-hidden="true"></i>' : ''}
                                `).join('')}
                            </div>
                        </div>

                        ${renderArchitectureSvg()}

                        <div class="research-heads-grid">
                            ${paper.methodology.heads.map(h => `
                                <div class="case-study-card research-head-card" data-head-accent="${h.accent}">
                                    <span class="research-head-tag">${h.label}</span>
                                    <h4 class="case-card-subtitle">${h.title}</h4>
                                    <p class="case-body-text">${h.description}</p>
                                </div>
                            `).join('')}
                        </div>

                        <div class="case-study-card research-gating-box">
                            <h4 class="case-card-subtitle"><i class="fas fa-sliders-h"></i> Soft Gating Mechanism</h4>
                            <p class="case-body-text">${paper.methodology.softGating}</p>
                        </div>
                    </section>

                    <!-- Experimental Evaluation -->
                    <section class="case-section" aria-labelledby="res-eval-${paper.id}">
                        <div class="research-eval-head">
                            <h3 id="res-eval-${paper.id}" class="case-section-heading">Experimental <span>Evaluation</span></h3>
                            <span class="research-source-tag">${paper.evaluation.sourceNote}</span>
                        </div>

                        <div class="research-dataset-grid">
                            <div class="case-study-card research-stat-card">
                                <strong>${paper.evaluation.dataset.total}</strong>
                                <span>${paper.evaluation.dataset.totalLabel}</span>
                            </div>
                            <div class="case-study-card research-stat-card">
                                <strong>${paper.evaluation.dataset.train}</strong>
                                <span>${paper.evaluation.dataset.trainLabel}</span>
                            </div>
                            <div class="case-study-card research-stat-card">
                                <strong>${paper.evaluation.dataset.test}</strong>
                                <span>${paper.evaluation.dataset.testLabel}</span>
                            </div>
                            <div class="case-study-card research-stat-card">
                                <strong>${paper.evaluation.dataset.modelsCount}</strong>
                                <span>${paper.evaluation.dataset.modelsLabel}</span>
                            </div>
                        </div>

                        <div class="research-metrics-grid">
                            ${paper.evaluation.congMoeMetrics.map(m => `
                                <div class="case-study-card research-metric-card">
                                    <span class="research-metric-label">${m.label}</span>
                                    <strong class="research-metric-val">${m.value}</strong>
                                    <span class="research-metric-base">${m.baseline}</span>
                                </div>
                            `).join('')}
                        </div>

                        ${renderComparisonChart(paper.evaluation.models)}

                        <div class="research-table-wrap">
                            <table class="research-table">
                                <thead>
                                    <tr>
                                        <th>Model</th>
                                        <th>Accuracy</th>
                                        <th>Macro-F1</th>
                                        <th>Mixed Recall</th>
                                        <th>Unknown Recall</th>
                                        <th>Mixed→Pos Collapse</th>
                                        <th>CPU Latency</th>
                                        <th>Train Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${paper.evaluation.models.map(m => `
                                        <tr class="${m.isProposed ? 'row-proposed' : ''}">
                                            <td><strong>${m.name}</strong></td>
                                            <td>${m.accuracy.toFixed(2)}%</td>
                                            <td>${m.macroF1Raw}</td>
                                            <td>${m.mixedRecall.toFixed(2)}%</td>
                                            <td>${m.unknownRecall.toFixed(2)}%</td>
                                            <td>${m.collapse}</td>
                                            <td>${m.latency}</td>
                                            <td>${m.trainTime}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>

                        <div class="research-important-note">
                            <i class="fas fa-info-circle"></i>
                            <p>${paper.evaluation.importantNote}</p>
                        </div>
                    </section>

                    <!-- Research Contributions -->
                    <section class="case-section" aria-labelledby="res-contrib-${paper.id}">
                        <h3 id="res-contrib-${paper.id}" class="case-section-heading">Research <span>Contributions</span></h3>
                        <div class="case-features-grid">
                            ${paper.contributions.map(item => `
                                <div class="case-study-card">
                                    <div class="case-feature-icon"><i class="${item.icon}"></i></div>
                                    <h4 class="case-card-subtitle">${item.title}</h4>
                                    <p class="case-body-text">${item.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Limitations & Future Work -->
                    <section class="case-section" aria-labelledby="res-limit-${paper.id}">
                        <h3 id="res-limit-${paper.id}" class="case-section-heading">Limitations &amp; <span>Future Work</span></h3>
                        <div class="case-adv-grid">
                            <div class="case-study-card">
                                <h4 class="case-card-subtitle">Current Limitations</h4>
                                <ul class="case-bullet-list">
                                    ${paper.limitations.map(l => `<li>${l}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="case-study-card">
                                <h4 class="case-card-subtitle">Future Direction</h4>
                                <p class="case-body-text">${paper.futureWork}</p>
                            </div>
                        </div>
                    </section>

                    <!-- Research Team & Mentorship -->
                    <section class="case-section" aria-labelledby="res-team-${paper.id}">
                        <h3 id="res-team-${paper.id}" class="case-section-heading">Research Team &amp; <span>Mentorship</span></h3>
                        <div class="case-info-grid">
                            <div class="case-study-card case-info-item">
                                <span class="case-info-label">Authors (Collaborative Research)</span>
                                <strong class="case-info-value">${paper.team.authors.join(' · ')}</strong>
                            </div>
                            <div class="case-study-card case-info-item">
                                <span class="case-info-label">Research Mentor</span>
                                <strong class="case-info-value">${paper.team.mentor}</strong>
                            </div>
                            <div class="case-study-card case-info-item">
                                <span class="case-info-label">Institution</span>
                                <strong class="case-info-value">${paper.team.institution}</strong>
                            </div>
                        </div>
                    </section>
                </article>
            `).join('')}
        </div>
    `;
})();
