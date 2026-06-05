import { DashboardPage } from './pages/DashboardPage.js';
import { ProductsPage } from './pages/ProductsPage.js';
import { SettingsPage } from './pages/SettingsPage.js';

// Setup routes
const routes = {
    '/': { title: 'แดชบอร์ด - SolarDraft', render: DashboardPage },
    '/new-request': { title: 'สร้างคำสั่งงานเขียนแบบใหม่ - SolarDraft', render: ProductsPage },
    '/settings': { title: 'ตั้งค่าระบบ - SolarDraft', render: SettingsPage }
};

// Route matching including dynamic paths (e.g. /request/123)
const parseLocation = () => location.hash.slice(1).toLowerCase() || '/';

export const navigateTo = (path) => {
    location.hash = path;
};

export const router = async () => {
    const path = parseLocation();
    
    // Check for dynamic request detail path e.g. #/request/5
    let matchedRoute = routes[path];
    let pageParams = {};
    
    if (!matchedRoute && path.startsWith('/request/')) {
        const id = path.split('/')[2];
        pageParams = { id };
        // We import the RequestDetailPage dynamically to avoid circular dependencies and load cleanly
        const { RequestDetailPage } = await import('./pages/RequestDetailPage.js');
        matchedRoute = {
            title: `รายละเอียดคำขอ #${id} - SolarDraft`,
            render: (params) => RequestDetailPage(params)
        };
    }
    
    // Fallback if not found
    if (!matchedRoute) {
        matchedRoute = {
            title: '404 - Not Found',
            render: () => `<div class="card text-center"><h2>ไม่พบหน้านี้</h2><p>ขออภัย ไม่พบหน้าที่คุณต้องการ</p><button class="btn btn-primary" onclick="location.hash='/'">กลับหน้าแรก</button></div>`
        };
    }
    
    document.title = matchedRoute.title;
    const viewContainer = document.getElementById('router-view');
    
    // Highlight Active Link in Sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${path}`) {
            link.classList.add('active');
        }
    });
    
    // RENDER SKELETON LOADER FOR SMOOTH transition
    viewContainer.innerHTML = `
        <div class="page-container flex-column gap-lg">
            <div class="skeleton" style="height: 120px; width: 100%;"></div>
            <div class="stats-grid">
                <div class="skeleton" style="height: 100px;"></div>
                <div class="skeleton" style="height: 100px;"></div>
                <div class="skeleton" style="height: 100px;"></div>
            </div>
            <div class="skeleton" style="height: 300px; width: 100%;"></div>
        </div>
    `;
    
    // Simulate real web latency for professional feeling (800ms loading skeleton)
    setTimeout(async () => {
        try {
            const htmlContent = await matchedRoute.render(pageParams);
            viewContainer.innerHTML = `<div class="page-container">${htmlContent}</div>`;
            
            // Post-render lifecycle hooks (e.g. attaching event listeners)
            if (matchedRoute.render.afterRender) {
                matchedRoute.render.afterRender(pageParams);
            }
        } catch (error) {
            console.error("Rendering error:", error);
            viewContainer.innerHTML = `<div class="card"><h2>เกิดข้อผิดพลาดในการโหลดหน้าเว็บ</h2><p>${error.message}</p></div>`;
        }
    }, 450);
};
