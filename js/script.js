const BASE_PATH = (() => {
    const scripts = document.querySelectorAll('script[src*="js/"]');
    for (const s of scripts) {
        const src = s.getAttribute('src') || '';
        const idx = new URL(src, window.location.href).pathname.indexOf('/js/');
        if (idx !== -1) return new URL(src, window.location.href).pathname.slice(0, idx + 1);
    }
    return '/';
})();

const withBase = (p) => {
    if (!p || /^([a-z]+:)?\/\//i.test(p) || p.startsWith('mailto:') || p.startsWith('tel:') || p.startsWith('#')) {
        return p;
    }
    return BASE_PATH + p.replace(/^\/+/, '');
};

// Hero Role Rotator (Fade + Vertical Slide)
const heroRoles = document.querySelectorAll('.hero-role');
if (heroRoles.length > 1) {
    let activeRoleIndex = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setInterval(() => {
        const currentRole = heroRoles[activeRoleIndex];
        const nextIndex = (activeRoleIndex + 1) % heroRoles.length;
        const nextRole = heroRoles[nextIndex];

        if (!prefersReducedMotion) {
            currentRole.classList.add('is-exiting');
            setTimeout(() => {
                currentRole.classList.remove('is-exiting');
            }, 750);
        }

        currentRole.classList.remove('is-active');
        nextRole.classList.remove('is-exiting');
        nextRole.classList.add('is-active');
        activeRoleIndex = nextIndex;
    }, 4200);
}

// Certifications "View All" Toggle
const viewAllCertsBtn = document.getElementById('viewAllCertsBtn');
const extraCertsDrawer = document.getElementById('extraCertsDrawer');
if (viewAllCertsBtn && extraCertsDrawer) {
    viewAllCertsBtn.addEventListener('click', () => {
        const isExpanded = viewAllCertsBtn.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;
        viewAllCertsBtn.setAttribute('aria-expanded', nextState ? 'true' : 'false');
        extraCertsDrawer.hidden = !nextState;
        const label = viewAllCertsBtn.querySelector('span');
        if (label) {
            label.textContent = nextState ? 'Show Less' : 'View All';
        }
    });
}

// Theme Toggle (Dark / Light)
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
        themeIcon.classList.remove('fa-sun', 'fa-moon');
        themeIcon.classList.add(theme === 'light' ? 'fa-moon' : 'fa-sun');
    }
}

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
    });
}

// Active Nav Link by Route & Sliding Pill Indicator
const navList = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const brandCapsule = document.querySelector('.brand-capsule');
const normalizePath = (p) => {
    let clean = p || '';
    try {
        if (/^https?:/i.test(clean) || clean.startsWith('.')) {
            clean = new URL(clean, window.location.href).pathname;
        }
    } catch {
        // Keep raw string
    }
    if (BASE_PATH !== '/' && clean.startsWith(BASE_PATH)) {
        clean = '/' + clean.slice(BASE_PATH.length);
    }
    return clean.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
};

let navIndicator = null;
if (navList) {
    navIndicator = document.createElement('span');
    navIndicator.className = 'nav-indicator';
    navIndicator.setAttribute('aria-hidden', 'true');
    navList.prepend(navIndicator);
}

function positionIndicator(targetEl) {
    if (!navIndicator) return;
    if (!targetEl || window.innerWidth <= 1160) {
        navIndicator.style.opacity = '0';
        return;
    }
    navIndicator.style.width = `${targetEl.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${targetEl.offsetLeft}px)`;
    navIndicator.style.opacity = '1';
}

let activeNavEl = null;
function updateActiveNav() {
    const currentPath = normalizePath(window.location.pathname);
    activeNavEl = null;

    if (brandCapsule) {
        if (currentPath === '/') {
            brandCapsule.classList.add('active');
        } else {
            brandCapsule.classList.remove('active');
        }
    }

    navItems.forEach(item => {
        const itemPath = normalizePath(item.getAttribute('href') || '');
        const isProjectSubroute = itemPath === '/projects' && currentPath.startsWith('/projects/');
        if (itemPath === currentPath || isProjectSubroute) {
            item.classList.add('active');
            activeNavEl = item;
        } else {
            item.classList.remove('active');
        }
    });

    positionIndicator(activeNavEl);
}

navItems.forEach(item => {
    item.addEventListener('mouseenter', () => positionIndicator(item));
});

if (navList) {
    navList.addEventListener('mouseleave', () => positionIndicator(activeNavEl));
}
window.addEventListener('load', updateActiveNav);
window.addEventListener('resize', () => positionIndicator(activeNavEl));
updateActiveNav();

// Quick Search Shortcut Modal (Ctrl+K / Cmd+K)
const searchBtn = document.getElementById('nav-search-btn');
const searchPages = [
    { label: 'Home', path: withBase('/'), hint: '/' },
    { label: 'About Me', path: withBase('/about/'), hint: '/about' },
    { label: 'Skills', path: withBase('/skills/'), hint: '/skills' },
    { label: 'Coding Profile', path: withBase('/coding-profile/'), hint: '/coding-profile' },
    { label: 'Projects', path: withBase('/projects/'), hint: '/projects' },
    { label: 'Research', path: withBase('/research/'), hint: '/research' },
    { label: 'Experience', path: withBase('/experience/'), hint: '/experience' },
    { label: 'Achievements', path: withBase('/achievements/'), hint: '/achievements' },
    { label: 'Certifications', path: withBase('/certifications/'), hint: '/certifications' },
    { label: 'Contact Me', path: withBase('/contact/'), hint: '/contact' }
];

const searchModal = document.createElement('div');
searchModal.className = 'search-modal';
searchModal.setAttribute('role', 'dialog');
searchModal.setAttribute('aria-modal', 'true');
searchModal.setAttribute('aria-label', 'Quick page search');
searchModal.innerHTML = `
    <div class="search-dialog">
        <div class="search-input-wrap">
            <i class="fas fa-search"></i>
            <input type="text" id="nav-search-input" placeholder="Jump to page..." autocomplete="off">
        </div>
        <ul class="search-results" id="nav-search-results"></ul>
    </div>
`;
document.body.appendChild(searchModal);

const searchInput = document.getElementById('nav-search-input');
const searchResults = document.getElementById('nav-search-results');

function renderSearchResults(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const filtered = searchPages.filter(p => p.label.toLowerCase().includes(q) || p.hint.includes(q));
    searchResults.innerHTML = filtered
        .map(p => `<li><a href="${p.path}">${p.label}<span>${p.hint}</span></a></li>`)
        .join('');
}

function openSearchModal() {
    searchModal.classList.add('open');
    renderSearchResults('');
    if (searchInput) {
        searchInput.value = '';
        setTimeout(() => searchInput.focus(), 20);
    }
}

function closeSearchModal() {
    searchModal.classList.remove('open');
}

if (searchBtn) {
    searchBtn.addEventListener('click', openSearchModal);
}
if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
}
if (searchResults) {
    searchResults.addEventListener('click', (e) => {
        if (e.target.closest('a')) closeSearchModal();
    });
}
searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearchModal();
});
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchModal.classList.contains('open') ? closeSearchModal() : openSearchModal();
    } else if (e.key === 'Escape' && searchModal.classList.contains('open')) {
        closeSearchModal();
    }
});

// Modal Logic
const modal = document.getElementById("certModal");
const modalImg = document.getElementById("modalImg");

function openModal(imgSrc) {
    if (!modal || !modalImg) return;
    modal.style.display = "block";
    modalImg.src = imgSrc;
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!modal) return;
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

window.onclick = function(event) {
    if (modal && event.target == modal) {
        closeModal();
    }
}

function initProfessionalFooter() {
    const footer = document.querySelector('footer.footer');
    if (!footer) return;

    const currentYear = new Date().getFullYear();
    const resumeUrl = withBase('/docs/Sathiyarajan_K_Resume.pdf');

    footer.innerHTML = `
        <div class="footer-container">
            <div class="footer-grid">
                <div class="footer-col footer-brand-col">
                    <h3 class="footer-brand-title">Sathiyarajan K.</h3>
                    <p class="footer-brand-role">Software Developer | Competitive Programmer</p>
                    <p class="footer-brand-desc">Building practical solutions through code, curiosity and continuous learning.</p>
                    <a href="https://codolio.com/profile/Sathiyarajan" target="_blank" rel="noopener noreferrer" class="footer-brand-link">
                        <span>Codolio Profile</span>
                        <i class="fas fa-external-link-alt" aria-hidden="true"></i>
                    </a>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">Navigation</h4>
                    <ul class="footer-links-list">
                        <li><a href="${withBase('/')}">Home</a></li>
                        <li><a href="${withBase('/about/')}">About Me</a></li>
                        <li><a href="${withBase('/skills/')}">Skills</a></li>
                        <li><a href="${withBase('/coding-profile/')}">Coding Profile</a></li>
                        <li><a href="${withBase('/projects/')}">Projects</a></li>
                        <li><a href="${withBase('/research/')}">Research</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">Explore</h4>
                    <ul class="footer-links-list">
                        <li><a href="${withBase('/experience/')}">Experience</a></li>
                        <li><a href="${withBase('/achievements/')}">Achievements</a></li>
                        <li><a href="${withBase('/certifications/')}">Certifications</a></li>
                        <li><a href="${resumeUrl}" target="_blank" rel="noopener noreferrer">View Resume</a></li>
                        <li><a href="${resumeUrl}" download="Sathiyarajan_K_Resume.pdf">Download Resume</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">Contact &amp; Connect</h4>
                    <ul class="footer-contact-list">
                        <li>
                            <i class="fas fa-envelope" aria-hidden="true"></i>
                            <a href="mailto:sathiyaraj1845@gmail.com">sathiyaraj1845@gmail.com</a>
                        </li>
                        <li>
                            <i class="fas fa-phone" aria-hidden="true"></i>
                            <a href="tel:+917604927107">+91 76049 27107</a>
                        </li>
                        <li>
                            <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                            <span>Thanjavur, Tamil Nadu, India</span>
                        </li>
                    </ul>
                    <div class="footer-social-row" aria-label="Social Profiles">
                        <a href="https://www.linkedin.com/in/sathiyarajan-k/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://github.com/Sathiyarajan-k" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><i class="fab fa-github"></i></a>
                        <a href="https://www.instagram.com/sathiya_.19_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
            </div>

            <div class="footer-bottom-bar">
                <p class="footer-copy">&copy; ${currentYear} <span>Sathiyarajan K.</span> All rights reserved.</p>
                <div class="footer-bottom-right">
                    <span class="footer-built-note">Designed &amp; Built with care.</span>
                    <button type="button" class="footer-back-top" aria-label="Back to top">
                        <span>Back to Top</span>
                        <i class="fas fa-arrow-up" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    const backTopBtn = footer.querySelector('.footer-back-top');
    if (backTopBtn) {
        backTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function initMobileNavMenu() {
    const navbar = document.querySelector('header .navbar');
    const navLinks = navbar?.querySelector('.nav-links');
    const actionCapsule = navbar?.querySelector('.action-capsule');
    if (!navbar || !navLinks || !actionCapsule) return;

    if (!navLinks.querySelector('.nav-mobile-contact-item')) {
        const contactLi = document.createElement('li');
        contactLi.className = 'nav-mobile-contact-item';
        contactLi.innerHTML = `<a href="${withBase('/contact/')}">Contact Me</a>`;
        navLinks.appendChild(contactLi);
    }

    let menuBtn = actionCapsule.querySelector('.nav-menu-toggle');
    if (!menuBtn) {
        menuBtn = document.createElement('button');
        menuBtn.type = 'button';
        menuBtn.className = 'nav-menu-toggle';
        menuBtn.setAttribute('aria-label', 'Toggle navigation menu');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        actionCapsule.appendChild(menuBtn);
    }

    const setMenuOpen = (open) => {
        navbar.classList.toggle('is-menu-open', open);
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.className = open ? 'fas fa-times' : 'fas fa-bars';
        }
    };

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!navbar.classList.contains('is-menu-open'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (e) => {
        if (navbar.classList.contains('is-menu-open') && !navbar.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navbar.classList.contains('is-menu-open')) {
            setMenuOpen(false);
            menuBtn.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && navbar.classList.contains('is-menu-open')) {
            setMenuOpen(false);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initProfessionalFooter();
    initMobileNavMenu();
});
