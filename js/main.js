import { Sidebar } from './components/Sidebar.js';
import { Header } from './components/Header.js';
import { router } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Load active theme from localStorage
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('solar-theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    
    // 2. Render static layout containers
    document.getElementById('sidebar').innerHTML = Sidebar.render();
    document.getElementById('header').innerHTML = Header.render();
    
    // Bind header events (theme toggling, mobile drawer)
    Header.afterRender();
    
    // Update theme toggle icon on startup if saved theme is dark
    if (savedTheme === 'dark') {
        const iconSvg = document.getElementById('theme-toggle-icon');
        if (iconSvg) {
            iconSvg.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
        }
    }
    
    // 3. Listen to page navigation
    window.addEventListener('hashchange', router);
    
    // Run the router on initial page load
    router();
});
