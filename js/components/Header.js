export const Header = {
    render: () => {
        return `
            <!-- Left is empty since Sidebar took it, but we can have mobile menu toggle -->
            <div>
                <button class="mobile-menu-toggle" style="background:none; border:none; cursor:pointer;">
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>

            <!-- Center Nav removed per user request -->

            <!-- Right Profile -->
            <div class="header-actions">
                <!-- Avatar removed per user request -->
            </div>
        `;
    },

    afterRender: () => {
        const toggleBtn = document.querySelector('.mobile-menu-toggle');
        const sidebar = document.getElementById('sidebar');

        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }
    }
};
