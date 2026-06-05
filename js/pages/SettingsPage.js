import { api } from '../services/api.js';

export const SettingsPage = async () => {
    // Dynamic design team workloads
    const workloads = await api.getDesignerWorkloads();

    const teamList = workloads.map(t => `
        <div class="flex-between" style="padding: 12px 0; border-bottom: 1px solid var(--border-color);">
            <div class="flex-row gap-md">
                <div class="user-avatar" style="border-color: var(--primary); font-size:0.85rem; width:36px; height:36px;">
                    ${t.avatar}
                </div>
                <div class="flex-column">
                    <span style="font-weight:600; font-size: 0.95rem;">${t.name}</span>
                    <span style="font-size:0.8rem; color:var(--text-secondary);">${t.role}</span>
                </div>
            </div>
            <div class="flex-row gap-md">
                <span class="badge" style="background-color: var(--success-bg); color: var(--success); font-size:0.75rem;">
                    Active
                </span>
                <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight:500;">
                    งานในมือ: ${t.activeCount} งาน (${t.activeCapacity} kWp)
                </span>
            </div>
        </div>
    `).join('');

    return `
        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px;" class="detail-grid">
            <!-- Left: Settings & Database management -->
            <div class="flex-column gap-md">
                <div class="card flex-column gap-md">
                    <h3 style="font-weight: 700; border-bottom:1px solid var(--border-color); padding-bottom:10px;">การตั้งค่าระบบและธีม (System & Theme)</h3>
                    
                    <div class="form-group">
                        <label class="form-label">โหมดการแสดงผลสี (Theme Toggle)</label>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px;">เปลี่ยนโทนสีของแอปพลิเคชันเป็นโทนสว่างหรือมืดตามที่คุณคุ้นเคย</p>
                        <button class="btn btn-secondary" id="btn-toggle-theme-page" style="width: fit-content;">
                            🌓 สลับโหมด ธีมมืด / ธีมสว่าง
                        </button>
                    </div>
                </div>

                <div class="card flex-column gap-md" style="border-color: rgba(239,68,68,0.3);">
                    <h3 style="font-weight: 700; color: var(--danger); border-bottom:1px solid var(--border-color); padding-bottom:10px;">ระบบจัดการข้อมูลตัวอย่าง (Developer Options)</h3>
                    <p style="font-size: 0.9rem; color: var(--text-secondary); line-height:1.5;">
                        หากคุณเพิ่มข้อมูลทดสอบ ลบข้อมูล หรือต้องการรีเซ็ตฐานข้อมูลจำลอง (LocalStorage) ทั้งหมดให้กลับมาเป็นค่าเริ่มต้นของโปรเจกต์นี้ คุณสามารถคลิกปุ่มด้านล่าง
                    </p>
                    <button class="btn btn-secondary" id="btn-reset-db" style="color: var(--danger); border-color: var(--danger); width: fit-content; margin-top: 10px;">
                        ⚠️ รีเซ็ตข้อมูลจำลองทั้งหมด
                    </button>
                </div>
            </div>

            <!-- Right: Design Team Workload & Directory -->
            <div class="card flex-column gap-md">
                <h3 style="font-weight: 700; border-bottom:1px solid var(--border-color); padding-bottom:10px;">รายชื่อทีมออกแบบเขียนแบบ (Solar Design Team)</h3>
                <p style="font-size:0.85rem; color:var(--text-secondary);">รายชื่อวิศวกรผู้ได้รับสิทธิ์เข้าวาดแบบในบริษัทโซล่า เพื่อกระจายและตรวจสอบสถานะการทำงาน</p>
                
                <div class="flex-column" style="margin-top: 10px;">
                    ${teamList}
                </div>
            </div>
        </div>
    `;
};

SettingsPage.afterRender = () => {
    // 1. Theme Toggle button from settings page
    const themeBtn = document.getElementById('btn-toggle-theme-page');
    themeBtn.addEventListener('click', () => {
        // Trigger click event on header's theme toggle to sync logic
        const headerToggle = document.getElementById('dark-mode-toggle');
        if (headerToggle) headerToggle.click();
    });

    // 2. Clear Database LocalStorage mock data
    const resetBtn = document.getElementById('btn-reset-db');
    resetBtn.addEventListener('click', () => {
        if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลทดสอบสั่งเขียนแบบทั้งหมด เพื่อให้กลับเป็นค่าเริ่มต้นจากโรงงาน?')) {
            localStorage.removeItem('solardraft_orders');
            alert('ล้างฐานข้อมูลตัวอย่างเรียบร้อยแล้ว แอปจะอัปเดตข้อมูลใหม่ทันที');
            location.hash = '/';
            // Reload page to re-initialize defaults
            location.reload();
        }
    });
};
