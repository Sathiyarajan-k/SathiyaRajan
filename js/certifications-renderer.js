// Certifications Provider Collection Gallery & Preview Modals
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
    const collections = window.PORTFOLIO_CERT_COLLECTIONS || [];
    const categories = window.PORTFOLIO_CERT_CATEGORIES || [];

    function escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function encodePath(url) {
        if (!url || /^([a-z]+:)?\/\//i.test(url)) return encodeURI(url || '');
        return encodeURI(BASE_PATH + url.replace(/^\/+/, ''));
    }

    function renderCollectionCard(col) {
        const count = col.certificates.length;
        const countLabel = `${count} ${count === 1 ? 'Certificate' : 'Certificates'}`;
        return `
            <article class="cert-collection-card accent-${escapeHtml(col.accent)}"
                role="button"
                tabindex="0"
                data-collection-id="${escapeHtml(col.id)}"
                aria-label="Open ${escapeHtml(col.name)} collection (${countLabel})">
                <div class="cert-stack-layer layer-back" aria-hidden="true"></div>
                <div class="cert-stack-layer layer-mid" aria-hidden="true"></div>
                <div class="cert-collection-surface">
                    <div class="cert-collection-top">
                        <div class="cert-provider-logo" aria-hidden="true">${col.logoSvg}</div>
                        <span class="cert-count-badge">${escapeHtml(countLabel)}</span>
                    </div>
                    <h4 class="cert-collection-name">${escapeHtml(col.name)}</h4>
                    <p class="cert-collection-desc">${escapeHtml(col.description)}</p>
                    <div class="cert-collection-cta">
                        <span>Explore Collection</span>
                        <i class="fas fa-arrow-right" aria-hidden="true"></i>
                    </div>
                </div>
            </article>
        `;
    }

    function initGallery() {
        const root = document.getElementById('certifications-gallery-root');
        if (!root) return;

        const byId = Object.fromEntries(collections.map((c) => [c.id, c]));
        const competitionCollections = collections.filter((c) => c.section === 'competitions-recognition');

        root.innerHTML = `
            <div class="cert-gallery-head">
                <div class="section-intro-head">
                    <span class="case-section-eyebrow">VERIFIED CREDENTIALS</span>
                    <h2 class="ach-main-heading">My <span>Certifications</span></h2>
                    <p class="ach-main-desc">Professional learning, technical expertise, and continuous growth.</p>
                </div>
            </div>

            <div class="cert-categories-stack">
                ${categories.map((cat) => {
                    const catCols = (cat.collectionIds || []).map((id) => byId[id]).filter(Boolean);
                    if (!catCols.length) return '';
                    return `
                        <div class="cert-category-block" aria-labelledby="cert-cat-${escapeHtml(cat.id)}">
                            <h3 id="cert-cat-${escapeHtml(cat.id)}" class="cert-category-heading">
                                <span class="cert-category-code">${escapeHtml(cat.code)}</span>
                                <span class="cert-category-sep" aria-hidden="true">&ndash;</span>
                                <span>${escapeHtml(cat.title)}</span>
                            </h3>
                            <div class="cert-collections-grid">
                                ${catCols.map(renderCollectionCard).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            ${competitionCollections.length ? `
                <div class="cert-competitions-section" aria-labelledby="cert-comp-heading">
                    <div class="cert-competitions-head">
                        <span class="case-section-eyebrow">HACKATHONS &amp; MERIT</span>
                        <h3 id="cert-comp-heading" class="case-section-heading">Competitions &amp; <span>Recognition</span></h3>
                    </div>
                    <div class="cert-collections-grid">
                        ${competitionCollections.map(renderCollectionCard).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Collection Drawer / Modal -->
            <div class="cert-modal-backdrop" id="cert-collection-modal" hidden role="dialog" aria-modal="true" aria-labelledby="cert-col-modal-title">
                <div class="cert-modal-dialog cert-collection-dialog">
                    <div class="cert-modal-header">
                        <div class="cert-modal-provider">
                            <div class="cert-provider-logo" id="cert-col-modal-logo" aria-hidden="true"></div>
                            <div>
                                <h3 id="cert-col-modal-title" class="cert-modal-title"></h3>
                                <span id="cert-col-modal-count" class="cert-modal-subtitle"></span>
                            </div>
                        </div>
                        <button type="button" class="cert-modal-close" id="cert-col-close-btn" aria-label="Close collection">
                            <i class="fas fa-times" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="cert-modal-body">
                        <div class="cert-docs-grid" id="cert-col-docs-grid"></div>
                    </div>
                </div>
            </div>

            <!-- Certificate Preview Modal -->
            <div class="cert-modal-backdrop cert-preview-backdrop" id="cert-preview-modal" hidden role="dialog" aria-modal="true" aria-labelledby="cert-prev-title">
                <div class="cert-modal-dialog cert-preview-dialog">
                    <div class="cert-modal-header">
                        <div class="cert-prev-heading-group">
                            <button type="button" class="cert-back-btn" id="cert-prev-back-btn" aria-label="Back to collection">
                                <i class="fas fa-arrow-left" aria-hidden="true"></i>
                                <span>Back</span>
                            </button>
                            <div>
                                <h3 id="cert-prev-title" class="cert-modal-title"></h3>
                                <span id="cert-prev-meta" class="cert-modal-subtitle"></span>
                            </div>
                        </div>
                        <div class="cert-prev-actions">
                            <a id="cert-prev-download-btn" href="#" download class="cert-download-btn">
                                <i class="fas fa-download" aria-hidden="true"></i>
                                <span>Download Certificate</span>
                            </a>
                            <button type="button" class="cert-modal-close" id="cert-prev-close-btn" aria-label="Close preview">
                                <i class="fas fa-times" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                    <div class="cert-preview-stage" id="cert-preview-stage"></div>
                </div>
            </div>
        `;

        const colModal = document.getElementById('cert-collection-modal');
        const colLogo = document.getElementById('cert-col-modal-logo');
        const colTitle = document.getElementById('cert-col-modal-title');
        const colCount = document.getElementById('cert-col-modal-count');
        const colDocsGrid = document.getElementById('cert-col-docs-grid');
        const colCloseBtn = document.getElementById('cert-col-close-btn');

        const prevModal = document.getElementById('cert-preview-modal');
        const prevTitle = document.getElementById('cert-prev-title');
        const prevMeta = document.getElementById('cert-prev-meta');
        const prevDownload = document.getElementById('cert-prev-download-btn');
        const prevStage = document.getElementById('cert-preview-stage');
        const prevBackBtn = document.getElementById('cert-prev-back-btn');
        const prevCloseBtn = document.getElementById('cert-prev-close-btn');

        let activeCollection = null;
        let lastTriggerEl = null;

        function syncBodyLock() {
            const anyOpen = !colModal.hidden || !prevModal.hidden;
            document.body.style.overflow = anyOpen ? 'hidden' : '';
        }

        function openCollection(colId, triggerEl) {
            const col = collections.find((c) => c.id === colId);
            if (!col) return;
            activeCollection = col;
            lastTriggerEl = triggerEl || null;

            colLogo.innerHTML = col.logoSvg;
            colTitle.textContent = col.name;
            colCount.textContent = `${col.certificates.length} Verified ${col.certificates.length === 1 ? 'Certificate' : 'Certificates'}`;

            colDocsGrid.innerHTML = col.certificates.map((cert, idx) => {
                const encodedUrl = encodePath(cert.fileUrl);
                const docIcon = cert.fileType === 'image' ? 'far fa-image' : 'far fa-file-pdf';
                return `
                    <article class="cert-doc-card">
                        <div class="cert-doc-head">
                            <span class="cert-doc-icon" aria-hidden="true"><i class="${docIcon}"></i></span>
                            <div class="cert-doc-info">
                                <h4 class="cert-doc-title">${escapeHtml(cert.title)}</h4>
                                <p class="cert-doc-issuer">${escapeHtml(cert.issuer)}</p>
                            </div>
                        </div>
                        <div class="cert-doc-meta">
                            ${cert.date ? `<span><i class="far fa-calendar" aria-hidden="true"></i> ${escapeHtml(cert.date)}</span>` : ''}
                            ${cert.details ? `<span class="cert-doc-details">${escapeHtml(cert.details)}</span>` : ''}
                        </div>
                        <div class="cert-doc-actions">
                            <button type="button" class="cert-view-btn" data-cert-idx="${idx}">
                                <i class="far fa-eye" aria-hidden="true"></i>
                                <span>View Details</span>
                            </button>
                            <a href="${encodedUrl}" download class="cert-doc-dl-btn" aria-label="Download ${escapeHtml(cert.title)}" title="Download original certificate">
                                <i class="fas fa-download" aria-hidden="true"></i>
                                <span>Download</span>
                            </a>
                        </div>
                    </article>
                `;
            }).join('');

            colDocsGrid.querySelectorAll('.cert-view-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.dataset.certIdx);
                    const cert = activeCollection.certificates[idx];
                    if (cert) openPreview(cert);
                });
            });

            colModal.hidden = false;
            syncBodyLock();
            colCloseBtn.focus();
        }

        function closeCollection() {
            colModal.hidden = true;
            syncBodyLock();
            if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
                lastTriggerEl.focus();
            }
        }

        function openPreview(cert) {
            const encodedUrl = encodePath(cert.fileUrl);
            prevTitle.textContent = cert.title;
            prevMeta.textContent = [cert.issuer, cert.date, cert.details].filter(Boolean).join(' · ');
            prevDownload.setAttribute('href', encodedUrl);
            const filename = cert.fileUrl.split('/').pop() || 'certificate';
            prevDownload.setAttribute('download', filename);

            if (cert.fileType === 'image') {
                prevStage.innerHTML = `<img src="${encodedUrl}" alt="${escapeHtml(cert.title)}" class="cert-preview-img">`;
            } else {
                prevStage.innerHTML = `
                    <iframe src="${encodedUrl}#view=FitH" title="${escapeHtml(cert.title)}" class="cert-preview-frame"></iframe>
                `;
            }

            prevModal.hidden = false;
            syncBodyLock();
            prevCloseBtn.focus();
        }

        function closePreview(returnToCollection = true) {
            prevModal.hidden = true;
            prevStage.innerHTML = '';
            syncBodyLock();
            if (returnToCollection && !colModal.hidden) {
                colCloseBtn.focus();
            }
        }

        root.querySelectorAll('.cert-collection-card').forEach((card) => {
            card.addEventListener('click', () => openCollection(card.dataset.collectionId, card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCollection(card.dataset.collectionId, card);
                }
            });
        });

        colCloseBtn.addEventListener('click', closeCollection);
        colModal.addEventListener('click', (e) => {
            if (e.target === colModal) closeCollection();
        });

        prevBackBtn.addEventListener('click', () => closePreview(true));
        prevCloseBtn.addEventListener('click', () => {
            closePreview(false);
            closeCollection();
        });
        prevModal.addEventListener('click', (e) => {
            if (e.target === prevModal) closePreview(true);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (!prevModal.hidden) {
                closePreview(true);
            } else if (!colModal.hidden) {
                closeCollection();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', initGallery);
})();
