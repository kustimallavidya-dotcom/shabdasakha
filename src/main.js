import { UI } from './modules/ui.js';

document.addEventListener('DOMContentLoaded', () => {
    // Splash Screen Logic
    const splash = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');

    setTimeout(() => {
        splash.classList.add('fade-out');
        mainContent.style.display = 'flex'; // Enable flex layout
        setTimeout(() => {
            splash.style.display = 'none';
        }, 500);
    }, 2000); // 2 seconds splash

    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked
            e.currentTarget.classList.add('active');

            const target = e.currentTarget.dataset.target;
            handleNavigation(target);
        });
    });

    function handleNavigation(target, params = {}) {
        console.log(`Navigating to: ${target}`, params);
        const container = document.getElementById('view-container');

        switch (target) {
            case 'home':
                UI.mountHome(container);
                updateActiveNav('home');
                break;
            case 'write':
                UI.mountWrite(container, params.id);
                updateActiveNav('write');
                break;
            case 'codex':
                UI.mountCodex(container);
                updateActiveNav('codex');
                break;
            case 'profile':
                UI.mountProfile(container);
                updateActiveNav('profile');
                break;
            default:
                UI.mountHome(container);
                updateActiveNav('home');
        }
    }

    function updateActiveNav(target) {
        document.querySelectorAll('.nav-item').forEach(nav => {
            if (nav.dataset.target === target) nav.classList.add('active');
            else nav.classList.remove('active');
        });
    }

    // Custom Navigation Event Listener
    document.addEventListener('navigate', (e) => {
        handleNavigation(e.detail.target, e.detail.params);
    });

    // Initial Render
    handleNavigation('home');
});
