/* ================================================
   BRIGHTMIND CORE LOGIC
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Core UI Navigation
    initNavigation();

    // 2. Visual Effects
    initScrollEffect();
    initDynamicGreeting();

    // 3. Theme & Interactions
    initThemeSwitcher();
    initModal();

    // 4. Forms
    initFormHandlers();
});

/* --- 1. Navigation: Sidebar & Overlay --- */
function initNavigation() {
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    if (!menuBtn || !sidebar || !overlay) return;

    const toggleNav = (isActive) => {
        sidebar.classList.toggle("active", isActive);
        overlay.classList.toggle("active", isActive);
    };

    menuBtn.addEventListener("click", () => toggleNav(true));
    overlay.addEventListener("click", () => toggleNav(false));

    // Close sidebar on link click (useful for one-page sections)
    sidebar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleNav(false));
    });
}

/* --- 2. Scroll & Visual Effects --- */
function initScrollEffect() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

function initDynamicGreeting() {
    const heroContent = document.querySelector('.hero-content');
    const h1 = document.querySelector('.hero h1');
    if (!heroContent || !h1) return;

    const hour = new Date().getHours();
    let greeting = hour < 12 ? "Good Morning!" : hour < 18 ? "Good Afternoon!" : "Good Evening!";

    const badge = document.createElement('div');
    badge.className = 'greeting-badge'; // Added a class for cleaner CSS control
    badge.style.cssText = `
        display: inline-block;
        padding: 0.4rem 1rem;
        background: white;
        color: var(--primary);
        border-radius: 20px;
        font-weight: bold;
        margin-bottom: 1rem;
        box-shadow: var(--shadow-sm);
        animation: fadeInUp 0.5s ease;
    `;
    badge.innerText = greeting;

    h1.parentNode.insertBefore(badge, h1);
}

/* --- 3. Theme Switcher (Color Psychology Logic) --- */
function initThemeSwitcher() {
    const cards = document.querySelectorAll('.card');
    const body = document.body;
    const root = document.documentElement;

    const themes = {
        blue:   { bg: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', primary: '#4facfe' },
        green:  { bg: 'linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)', primary: '#43e97b' },
        yellow: { bg: 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)', primary: '#fddb92' },
        purple: { bg: 'linear-gradient(135deg, #cd9cf2 0%, #f6f3ff 100%)', primary: '#a18cd1' }
    };

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const themeKey = Object.keys(themes).find(k => card.classList.contains(k));
            if (themeKey) {
                const theme = themes[themeKey];
                body.style.background = theme.bg;
                body.style.backgroundSize = '400% 400%';
                root.style.setProperty('--primary', theme.primary);

                // Quick feedback animation
                card.style.transform = 'scale(0.95)';
                setTimeout(() => card.style.transform = '', 150);
            }
        });
    });
}

/* --- 4. Modals & Forms --- */
function initModal() {
    const trigger = document.querySelector('#start-btn');
    const modalOverlay = document.querySelector('.modal-overlay');
    const closeBtn = document.querySelector('.close-modal');

    if (!modalOverlay) return;

    const toggleModal = (isActive) => {
        modalOverlay.classList.toggle('active', isActive);
    };

    if (trigger) trigger.addEventListener('click', () => toggleModal(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleModal(false));
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) toggleModal(false);
    });
}

function initFormHandlers() {
    const forms = [
        { id: '#help-form', msg: 'Thank you! We have received your request. Stay colorful!' },
        { id: '#contact-form', msg: 'Your message has been received. We will get back to you within 24 hours.' }
    ];

    forms.forEach(f => {
        const formEl = document.querySelector(f.id);
        if (formEl) {
            formEl.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = new FormData(formEl).get('name') || '';
                alert(`Hello ${name}! ${f.msg}`);
                formEl.reset();
                
                // Close modal if form was inside one
                const modal = formEl.closest('.modal-overlay');
                if (modal) modal.classList.remove('active');
            });
        }
    });
}