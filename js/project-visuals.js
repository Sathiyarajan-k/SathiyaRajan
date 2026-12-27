// Shared technology-themed SVG visuals for projects without repository screenshots
window.renderProjectVisual = function (project) {
    const theme = project.visualTheme;
    if (theme === 'foodbridge') {
        return `
            <div class="project-visual-banner visual-emerald" aria-label="${project.title} technology illustration">
                <svg viewBox="0 0 600 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                    <defs>
                        <radialGradient id="fbGlow" cx="50%" cy="50%" r="55%">
                            <stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/>
                            <stop offset="100%" stop-color="#0b0d12" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="fbLine" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#10b981"/>
                            <stop offset="100%" stop-color="#14b8a6"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="260" fill="url(#fbGlow)"/>
                    <path d="M120 130 C200 70, 240 70, 300 130 C360 190, 400 190, 480 130" stroke="url(#fbLine)" stroke-width="2.5" stroke-dasharray="6 6"/>
                    <path d="M120 130 C200 190, 240 190, 300 130 C360 70, 400 70, 480 130" stroke="#14b8a6" stroke-opacity="0.45" stroke-width="2"/>
                    <circle cx="120" cy="130" r="34" fill="#111822" stroke="#10b981" stroke-width="2"/>
                    <circle cx="300" cy="130" r="40" fill="#111822" stroke="#14b8a6" stroke-width="2.5"/>
                    <circle cx="480" cy="130" r="34" fill="#111822" stroke="#10b981" stroke-width="2"/>
                    <text x="120" y="135" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">DONOR</text>
                    <text x="300" y="126" text-anchor="middle" fill="#f3f5f9" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MATCH</text>
                    <text x="300" y="143" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="10">GEO + QR</text>
                    <text x="480" y="135" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">NGO</text>
                </svg>
            </div>
        `;
    }

    if (theme === 'traffic-flow') {
        return `
            <div class="project-visual-banner visual-blue" aria-label="${project.title} graph routing illustration">
                <svg viewBox="0 0 600 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                    <defs>
                        <radialGradient id="tfGlow" cx="50%" cy="50%" r="55%">
                            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.26"/>
                            <stop offset="100%" stop-color="#0b0d12" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="tfRoute" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#14b8a6"/>
                            <stop offset="100%" stop-color="#3b82f6"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="260" fill="url(#tfGlow)"/>
                    <line x1="110" y1="185" x2="220" y2="85" stroke="#334155" stroke-width="2"/>
                    <line x1="220" y1="85" x2="365" y2="175" stroke="#334155" stroke-width="2"/>
                    <line x1="220" y1="85" x2="375" y2="75" stroke="#334155" stroke-width="2"/>
                    <line x1="110" y1="185" x2="255" y2="185" stroke="#334155" stroke-width="2"/>
                    <line x1="255" y1="185" x2="365" y2="175" stroke="#334155" stroke-width="2"/>
                    <path d="M110 185 L220 85 L375 75 L490 125" stroke="url(#tfRoute)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="110" cy="185" r="14" fill="#111822" stroke="#14b8a6" stroke-width="2.5"/>
                    <circle cx="220" cy="85" r="14" fill="#111822" stroke="#2dd4bf" stroke-width="2.5"/>
                    <circle cx="375" cy="75" r="14" fill="#111822" stroke="#60a5fa" stroke-width="2.5"/>
                    <circle cx="490" cy="125" r="14" fill="#111822" stroke="#3b82f6" stroke-width="2.5"/>
                    <circle cx="255" cy="185" r="10" fill="#111822" stroke="#475569" stroke-width="2"/>
                    <circle cx="365" cy="175" r="10" fill="#111822" stroke="#475569" stroke-width="2"/>
                    <text x="300" y="226" text-anchor="middle" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">DIJKSTRA · A* HEURISTIC · OSRM</text>
                </svg>
            </div>
        `;
    }

    if (theme === 'lifi') {
        return `
            <div class="project-visual-banner visual-violet" aria-label="${project.title} optical communication illustration">
                <svg viewBox="0 0 600 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                    <defs>
                        <radialGradient id="lfGlow" cx="50%" cy="50%" r="55%">
                            <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.28"/>
                            <stop offset="100%" stop-color="#0b0d12" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="lfBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#8b5cf6"/>
                            <stop offset="50%" stop-color="#06b6d4"/>
                            <stop offset="100%" stop-color="#22d3ee"/>
                        </linearGradient>
                    </defs>
                    <rect width="600" height="260" fill="url(#lfGlow)"/>
                    <path d="M165 130 L205 130 L205 95 L235 95 L235 165 L265 165 L265 95 L295 95 L295 165 L325 165 L325 95 L355 95 L355 130 L435 130" stroke="url(#lfBeam)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <rect x="85" y="96" width="80" height="68" rx="12" fill="#111822" stroke="#8b5cf6" stroke-width="2"/>
                    <rect x="435" y="96" width="80" height="68" rx="12" fill="#111822" stroke="#06b6d4" stroke-width="2"/>
                    <text x="125" y="135" text-anchor="middle" fill="#ddd6fe" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">LED TX</text>
                    <text x="475" y="135" text-anchor="middle" fill="#a5f3fc" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">LDR RX</text>
                    <text x="300" y="218" text-anchor="middle" fill="#c4b5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">8-BIT OPTICAL PULSE MODULATION</text>
                </svg>
            </div>
        `;
    }

    return `<img src="${project.previewImage}" alt="${project.previewAlt || project.title}">`;
};
