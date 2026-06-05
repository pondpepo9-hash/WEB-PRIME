export const Sidebar = {
    render: () => {
        return `
            <!-- Top Profile Area (New Minimal Style) -->
            <div class="sidebar-profile">
                <div class="user-avatar">
                    <img src="https://ui-avatars.com/api/?name=Somsak+Solar&background=f4f7fe&color=4318ff&rounded=true" alt="User" style="width:100%; height:100%; border-radius:50%;">
                </div>
                <div class="user-info">
                    <span class="user-name">สมศักดิ์ โซล่า</span>
                    <span class="user-role">วิศวกรโครงการ</span>
                    <div style="margin-top: 6px; display: inline-flex; align-items: center; gap: 4px; background: rgba(255, 206, 32, 0.15); color: #d97706; padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 800; border: 1px solid rgba(255, 206, 32, 0.3);">
                        👑 Top Requester #1
                    </div>
                </div>
                <div class="profile-stats">
                    <div class="stat-item">
                        <span>5</span>
                        <span>รอจ่ายงาน</span>
                    </div>
                    <div class="stat-item">
                        <span>5</span>
                        <span>กำลังเขียนแบบ</span>
                    </div>
                    <div class="stat-item">
                        <span>2</span>
                        <span>รอตรวจ/แก้ไข</span>
                    </div>
                </div>
            </div>

            <div class="sidebar-nav">
                <span style="font-size: 0.8rem; font-weight:700; color:var(--text-primary); margin-top:20px; margin-bottom:10px; padding-left:18px;">เมนูหลัก</span>
                
                <a href="#/" class="nav-link active" id="nav-dashboard">
                    <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    หน้าหลัก (Dashboard)
                </a>
                
                <a href="#/new-request" class="nav-link" id="nav-products">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                    ส่งคำร้องใหม่ (New Request)
                </a>
                
                <a href="#/" class="nav-link" id="nav-settings">
                    <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    ติดตามสถานะงาน (My Requests)
                </a>
                
                <div class="nav-link" style="margin-top: 20px; cursor:default;">
                    <svg viewBox="0 0 24 24" style="stroke: var(--text-muted);"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                    Light Mode
                    <div style="margin-left:auto; width: 34px; height: 18px; background-color: var(--bg-primary); border-radius: 20px; position:relative;">
                        <div style="position:absolute; right:2px; top:2px; width:14px; height:14px; background:var(--primary); border-radius:50%;"></div>
                    </div>
                </div>
            </div>

            <div class="sidebar-bottom">
                <span style="font-size: 0.75rem; color:var(--text-secondary); display:block; margin-bottom:10px; font-weight:600;">PDF Report<br><span style="font-weight:400;">Download monthly report</span></span>
                <button class="btn-download-mock">
                    Download 📥
                </button>
            </div>
        `;
    }
};
