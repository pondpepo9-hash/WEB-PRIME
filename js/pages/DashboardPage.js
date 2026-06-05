import { api } from '../services/api.js';

// Helper to generate mock yearly data (Jan-Dec) for the area chart
const generateChartData = (filter = 'year') => {
    if (filter === 'week') {
        const days = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสฯ', 'ศุกร์', 'เสาร์', 'อาทิตย์'];
        return days.map(label => ({
            label,
            pro: Math.floor(Math.random() * 5) + 1,
            construction: Math.floor(Math.random() * 3)
        }));
    } else if (filter === 'month') {
        const weeks = ['สัปดาห์ที่ 1', 'สัปดาห์ที่ 2', 'สัปดาห์ที่ 3', 'สัปดาห์ที่ 4'];
        return weeks.map(label => ({
            label,
            pro: Math.floor(Math.random() * 15) + 5,
            construction: Math.floor(Math.random() * 8) + 2
        }));
    } else {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months.map(label => ({
            label,
            pro: Math.floor(Math.random() * 10) + 2,
            construction: Math.floor(Math.random() * 5) + 1
        }));
    }
};

const renderTopWorkersList = (workers) => {
    return workers.map((worker, index) => {
        let rankColor = 'var(--text-secondary)';
        let rankBg = '#f4f7fe';
        if (index === 0) { rankColor = '#ffffff'; rankBg = 'linear-gradient(135deg, #ffce20, #d97706)'; }
        else if (index === 1) { rankColor = '#ffffff'; rankBg = 'linear-gradient(135deg, #cbd5e1, #94a3b8)'; }
        else if (index === 2) { rankColor = '#ffffff'; rankBg = 'linear-gradient(135deg, #ee5d50, #c53030)'; }
        
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-radius:12px; background:#ffffff; margin-bottom:10px; border:1px solid rgba(163, 174, 209, 0.2);">
                <div class="flex-row gap-sm" style="align-items: center;">
                    <div style="width:28px; height:28px; border-radius:50%; background:${rankBg}; color:${rankColor}; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.85rem;">${index + 1}</div>
                    <div style="width: 32px; height: 32px; font-size: 0.75rem; border-radius:50%; background:#f4f7fe; display:flex; align-items:center; justify-content:center; font-weight:700; color:#4318ff;">${worker.avatar}</div>
                    <div class="flex-column" style="gap:2px;">
                        <span style="font-weight: 700; font-size: 0.9rem; color:#2b3674;">${worker.name}</span>
                        <span style="font-size: 0.7rem; color: #a3aed1;">${worker.role}</span>
                    </div>
                </div>
                <div class="flex-column" style="align-items: flex-end; gap:2px;">
                    <span style="font-weight: 800; color: #4318ff; font-size: 1rem;">${worker.totalCompletedDoclists} <span style="font-size:0.7rem; font-weight:600; color:#a3aed1;">Doclists</span></span>
                </div>
            </div>
        `;
    }).join('');
};

export const DashboardPage = async () => {
    const orders = await api.getRequests();
    const activeProjects = await api.getActiveProjects();
    const topWorkers = await api.getTopWorkers(5); 
    const delayedProjects = await api.getTopDelayedProjects(5); 
    const workloads = await api.getDesignerWorkloads();
        
        // --- Calculate Daily Indicators (ตัวชี้วัดรายวัน) ---
        const CURRENT_DATE_STR = '2026-06-04'; // Mock current date
        const currentDateObj = new Date(CURRENT_DATE_STR);
        
        const newTodayCount = orders.filter(o => o.createdDate === CURRENT_DATE_STR).length;
        const dueTodayCount = orders.filter(o => o.dueDate === CURRENT_DATE_STR && o.status !== 'completed').length;
        const overdueCount = orders.filter(o => o.dueDate && new Date(o.dueDate) < currentDateObj && o.status !== 'completed').length;
        const pendingActionCount = orders.filter(o => o.status === 'requested').length;
    
    // Calculate total kW for the current year
    const currentYear = currentDateObj.getFullYear().toString();
    const thisYearOrders = orders.filter(o => o.createdDate && o.createdDate.startsWith(currentYear));
    const totalProKw = thisYearOrders
        .filter(o => o.branch === 'Prime Power Engineering Pro')
        .reduce((sum, o) => sum + (o.capacity || 0), 0);
    const totalConKw = thisYearOrders
        .filter(o => o.branch === 'PRIME POWER CONSTRUCTION')
        .reduce((sum, o) => sum + (o.capacity || 0), 0);
    
    // --- Panel: Top Workers Leaderboard ---
    const topWorkersHTML = renderTopWorkersList(topWorkers);

    // --- Panel: Top 5 Delayed Projects ---
    const delayedProjectsHTML = delayedProjects.length > 0 
        ? delayedProjects.map(order => `
            <div style="padding:12px; border-radius:12px; background:rgba(238, 93, 80, 0.05); margin-bottom:10px; border: 1px solid rgba(238, 93, 80, 0.2);">
                <div class="flex-between">
                    <span style="font-weight: 700; color: #2b3674; font-size: 0.85rem;">${order.projectName}</span>
                    <span style="color: #ee5d50; font-weight:800; font-size:0.85rem;">ล่าช้า ${order.daysLate} วัน</span>
                </div>
                <div class="flex-between" style="margin-top: 8px;">
                    <span style="font-size: 0.75rem; color: #a3aed1;">ผู้รับผิดชอบ: <b style="color:#2b3674">${order.assignedDesigner}</b></span>
                    <button class="btn-view-detail" data-id="${order.id}" style="padding: 4px 10px; font-size: 0.7rem; background: #ee5d50; color: white; border:none; border-radius:6px; cursor:pointer;">ดูข้อมูล</button>
                </div>
            </div>
        `).join('')
        : `<div style="text-align:center; padding: 20px; color: #05cd99; font-weight:700;">✨ ไม่มีโครงการล่าช้า</div>`;

    // --- Panel: Recent Orders (Top 5 newly created) ---
    const recentOrders = orders.slice(0, 5); // They are usually sorted newest first because of unshift
    const recentOrdersHTML = recentOrders.map(order => {
        let statusBadge = '';
        if (order.status === 'requested') statusBadge = '<span style="background:rgba(238, 93, 80, 0.1); color:#ee5d50; padding:4px 8px; border-radius:6px; font-size:0.75rem; font-weight:700;">รอจ่ายงาน</span>';
        else if (order.status === 'in_progress') statusBadge = '<span style="background:rgba(67, 24, 255, 0.1); color:#4318ff; padding:4px 8px; border-radius:6px; font-size:0.75rem; font-weight:700;">กำลังรัน</span>';
        else if (order.status === 'reviewing') statusBadge = '<span style="background:rgba(255, 206, 32, 0.1); color:#d97706; padding:4px 8px; border-radius:6px; font-size:0.75rem; font-weight:700;">กำลังตรวจ</span>';
        else statusBadge = '<span style="background:rgba(5, 205, 153, 0.1); color:#05cd99; padding:4px 8px; border-radius:6px; font-size:0.75rem; font-weight:700;">สำเร็จ</span>';

        return `
            <tr style="border-bottom: 1px solid rgba(163, 174, 209, 0.1); transition: background 0.2s;">
                <td style="padding: 12px 8px; font-size: 0.85rem; font-weight: 700; color: #2b3674;">${order.id}</td>
                <td style="padding: 12px 8px; font-size: 0.85rem; color: #2b3674; font-weight: 600;">${order.projectName}</td>
                <td style="padding: 12px 8px;">
                    <div class="flex-column" style="gap:2px;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: #4318ff;">${order.branch || '-'}</span>
                        <span style="font-size: 0.7rem; color: #a3aed1;">${order.designType || '-'}</span>
                    </div>
                </td>
                <td style="padding: 12px 8px; font-size: 0.8rem; color: #a3aed1;">${order.requestedBy}</td>
                <td style="padding: 12px 8px; font-size: 0.8rem; color: #a3aed1;">${order.createdDate}</td>
                <td style="padding: 12px 8px; text-align:right;">${statusBadge}</td>
            </tr>
        `;
    }).join('');

    const topDoclistWorker = [...workloads].sort((a,b) => b.activeDoclists - a.activeDoclists)[0];
    const topLateWorker = [...workloads].sort((a,b) => b.lateCount - a.lateCount)[0];
    const leastWorkWorker = [...workloads].sort((a,b) => a.activeDoclists - b.activeDoclists)[0];
    
    // Mock rejected requester based on order counts (picking 2nd most active for variety)
    const requesterCounts = {};
    orders.forEach(o => { requesterCounts[o.requestedBy] = (requesterCounts[o.requestedBy] || 0) + 1; });
    const requesters = Object.keys(requesterCounts).sort((a,b) => requesterCounts[b] - requesterCounts[a]);
    const topRejectedRequester = requesters.length > 1 ? requesters[1] : (requesters[0] || 'สมศักดิ์ โซล่า');

    const hallOfFameHTML = `
        <div class="bento-card col-span-12" style="margin-bottom: 20px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 15px;">
                <div class="flex-column">
                    <h3 class="panel-title">🌟 ทำเนียบฉายา (Hall of Fame)</h3>
                    <p class="panel-subtitle">สุดยอดทีมงานประจำสัปดาห์ (ประมวลผลอัตโนมัติจากสถิติ)</p>
                </div>
                <div style="background:rgba(238, 93, 80, 0.1); color:#ee5d50; padding: 5px 15px; border-radius: 20px; font-weight: 700; font-size: 0.8rem;">Live 🔴</div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                <div style="background: rgba(67, 24, 255, 0.03); border-radius: 12px; padding: 15px; display:flex; align-items:center; gap: 10px; border: 1px solid rgba(67, 24, 255, 0.1);">
                    <div style="font-size: 2.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.1);">👑</div>
                    <div class="flex-column">
                        <span style="font-size:0.75rem; font-weight:600; color:#a3aed1;">Top Requester</span>
                        <span style="font-size:1rem; font-weight:800; color:#2b3674;">สมศักดิ์ โซล่า</span>
                        <span style="font-size:0.7rem; color:#d97706; font-weight:600;">ผู้สั่งงานอันดับ 1</span>
                    </div>
                </div>

                <div style="background: rgba(67, 24, 255, 0.03); border-radius: 12px; padding: 15px; display:flex; align-items:center; gap: 10px; border: 1px solid rgba(67, 24, 255, 0.1);">
                    <div style="font-size: 2.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.1);">🏆</div>
                    <div class="flex-column">
                        <span style="font-size:0.75rem; font-weight:600; color:#a3aed1;">The Carry (เดอะแบก)</span>
                        <span style="font-size:1rem; font-weight:800; color:#2b3674;">${topDoclistWorker ? topDoclistWorker.name.split(' ')[0] : '-'}</span>
                        <span style="font-size:0.7rem; color:#4318ff; font-weight:600;">รับงานเยอะสุด (${topDoclistWorker ? topDoclistWorker.activeDoclists : 0} งาน)</span>
                    </div>
                </div>

                <div style="background: rgba(67, 24, 255, 0.03); border-radius: 12px; padding: 15px; display:flex; align-items:center; gap: 10px; border: 1px solid rgba(67, 24, 255, 0.1);">
                    <div style="font-size: 2.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.1);">🐢</div>
                    <div class="flex-column">
                        <span style="font-size:0.75rem; font-weight:600; color:#a3aed1;">เจ้าพ่อดองงาน</span>
                        <span style="font-size:1rem; font-weight:800; color:#2b3674;">${topLateWorker ? topLateWorker.name.split(' ')[0] : '-'}</span>
                        <span style="font-size:0.7rem; color:#ee5d50; font-weight:600;">งานล่าช้า (${topLateWorker ? topLateWorker.lateCount : 0} งาน)</span>
                    </div>
                </div>

                <div style="background: rgba(67, 24, 255, 0.03); border-radius: 12px; padding: 15px; display:flex; align-items:center; gap: 10px; border: 1px solid rgba(67, 24, 255, 0.1);">
                    <div style="font-size: 2.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.1);">💔</div>
                    <div class="flex-column">
                        <span style="font-size:0.75rem; font-weight:600; color:#a3aed1;">งานโดนตีกลับ</span>
                        <span style="font-size:1rem; font-weight:800; color:#2b3674;">${topRejectedRequester.split(' ')[0]}</span>
                        <span style="font-size:0.7rem; color:#ee5d50; font-weight:600;">บรีฟต้องแก้บ่อยสุด</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    const workloadStatsHTML = `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; border-top: 1px solid rgba(163, 174, 209, 0.2); padding-top: 20px;">
            <div style="display:flex; align-items:center; gap:15px; padding:15px; background:rgba(67, 24, 255, 0.05); border-radius:12px; border: 1px solid rgba(67, 24, 255, 0.1);">
                <div style="width:40px; height:40px; border-radius:50%; background:#4318ff; color:white; display:flex; align-items:center; justify-content:center; font-weight:700;">${topDoclistWorker ? topDoclistWorker.avatar : '-'}</div>
                <div class="flex-column" style="flex-grow:1;">
                    <span style="font-size:0.75rem; color:#a3aed1; font-weight:600;">รับงานเยอะสุดตอนนี้</span>
                    <span style="font-size:0.9rem; font-weight:700; color:#2b3674;">${topDoclistWorker ? topDoclistWorker.name : '-'}</span>
                </div>
                <div class="flex-column" style="align-items:flex-end;">
                    <span style="font-size:1.5rem; font-weight:800; color:#4318ff;">${topDoclistWorker ? topDoclistWorker.activeDoclists : 0}</span>
                    <span style="font-size:0.7rem; color:#a3aed1;">Doclists</span>
                </div>
            </div>
            <div style="display:flex; align-items:center; gap:15px; padding:15px; background:rgba(238, 93, 80, 0.05); border-radius:12px; border: 1px solid rgba(238, 93, 80, 0.1);">
                <div style="width:40px; height:40px; border-radius:50%; background:#ee5d50; color:white; display:flex; align-items:center; justify-content:center; font-weight:700;">${topLateWorker && topLateWorker.lateCount > 0 ? topLateWorker.avatar : '-'}</div>
                <div class="flex-column" style="flex-grow:1;">
                    <span style="font-size:0.75rem; color:#ee5d50; font-weight:600;">งานค้างเยอะสุดตอนนี้</span>
                    <span style="font-size:0.9rem; font-weight:700; color:#2b3674;">${topLateWorker && topLateWorker.lateCount > 0 ? topLateWorker.name : 'ไม่มี'}</span>
                </div>
                <div class="flex-column" style="align-items:flex-end;">
                    <span style="font-size:1.5rem; font-weight:800; color:#ee5d50;">${topLateWorker ? topLateWorker.lateCount : 0}</span>
                    <span style="font-size:0.7rem; color:#a3aed1;">Doclists</span>
                </div>
            </div>
            <div style="display:flex; align-items:center; gap:15px; padding:15px; background:rgba(5, 205, 153, 0.05); border-radius:12px; border: 1px solid rgba(5, 205, 153, 0.1);">
                <div style="width:40px; height:40px; border-radius:50%; background:#05cd99; color:white; display:flex; align-items:center; justify-content:center; font-weight:700;">${leastWorkWorker ? leastWorkWorker.avatar : '-'}</div>
                <div class="flex-column" style="flex-grow:1;">
                    <span style="font-size:0.75rem; color:#05cd99; font-weight:600;">คนว่างงาน / งานน้อยสุด</span>
                    <span style="font-size:0.9rem; font-weight:700; color:#2b3674;">${leastWorkWorker ? leastWorkWorker.name : '-'}</span>
                </div>
                <div class="flex-column" style="align-items:flex-end;">
                    <span style="font-size:1.5rem; font-weight:800; color:#05cd99;">${leastWorkWorker ? leastWorkWorker.activeDoclists : 0}</span>
                    <span style="font-size:0.7rem; color:#a3aed1;">Doclists</span>
                </div>
            </div>
        </div>
    `;

    return `
        <div class="flex-column gap-lg pb-xl">
            <!-- ROW 0: Hall of Fame (Replaced Header) -->
            ${hallOfFameHTML}

            <!-- ROW 1: 4 Summary Stats (Daily Indicators) -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
                <div class="bento-card" style="padding:20px; flex-direction:row; justify-content:space-between; align-items:center;">
                    <div class="flex-column">
                        <span style="color:#a3aed1; font-size:0.8rem; font-weight:600;">งานเข้าใหม่วันนี้</span>
                        <span style="font-size:1.8rem; font-weight:800; color:#2b3674;">${newTodayCount}</span>
                    </div>
                    <div style="width:48px; height:48px; border-radius:12px; background:rgba(67, 24, 255, 0.1); color:#4318ff; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">📥</div>
                </div>
                <div class="bento-card" style="padding:20px; flex-direction:row; justify-content:space-between; align-items:center;">
                    <div class="flex-column">
                        <span style="color:#a3aed1; font-size:0.8rem; font-weight:600;">ต้องส่งวันนี้</span>
                        <span style="font-size:1.8rem; font-weight:800; color:#2b3674;">${dueTodayCount}</span>
                    </div>
                    <div style="width:48px; height:48px; border-radius:12px; background:rgba(255, 206, 32, 0.1); color:#d97706; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">🎯</div>
                </div>
                <div class="bento-card" style="padding:20px; flex-direction:row; justify-content:space-between; align-items:center;">
                    <div class="flex-column">
                        <span style="color:#ee5d50; font-size:0.8rem; font-weight:700;">งานล่าช้า (ค้างส่ง)</span>
                        <span style="font-size:1.8rem; font-weight:800; color:#ee5d50;">${overdueCount}</span>
                    </div>
                    <div style="width:48px; height:48px; border-radius:12px; background:rgba(238, 93, 80, 0.1); color:#ee5d50; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">⚠️</div>
                </div>
                <div class="bento-card" style="padding:20px; flex-direction:row; justify-content:space-between; align-items:center;">
                    <div class="flex-column">
                        <span style="color:#a3aed1; font-size:0.8rem; font-weight:600;">รอจ่ายงาน (ด่วน)</span>
                        <span style="font-size:1.8rem; font-weight:800; color:#2b3674;">${pendingActionCount}</span>
                    </div>
                    <div style="width:48px; height:48px; border-radius:12px; background:rgba(5, 205, 153, 0.1); color:#05cd99; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">⏳</div>
                </div>
            </div>

            <div class="dashboard-bento">
                
                <!-- ROW 2: Left Col 8 (Area Chart) | Right Col 4 (Leaderboard) -->
                <div class="bento-card col-span-8">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div class="flex-row gap-sm" style="align-items:flex-start;">
                            <div class="flex-column">
                                <h3 class="panel-title">📈 สถิติปริมาณงานย้อนหลัง</h3>
                                <p class="panel-subtitle">เปรียบเทียบภาระงานตามจำนวน Doclist ของ 2 สาขา</p>
                            </div>
                            <select id="trendFilter" style="padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(163, 174, 209, 0.3); color: #2b3674; font-size: 0.75rem; font-weight:600; background: #fff; cursor: pointer; outline:none; margin-left: 10px;">
                                <option value="year">รายปี</option>
                                <option value="month">รายเดือน</option>
                                <option value="week">รายสัปดาห์</option>
                            </select>
                        </div>
                        <div class="flex-column" style="gap:4px; align-items:flex-end;">
                            <span style="font-size:0.75rem; color:#a3aed1; font-weight:600;">สรุปยอดรวมปีนี้ (ไม่รวมโครงการเก่า)</span>
                            <div class="flex-row gap-sm">
                                <span style="background:rgba(255, 206, 32, 0.1); color:#d97706; padding:4px 8px; border-radius:6px; font-size:0.8rem; font-weight:800;">
                                    Engineering Pro: ${totalProKw} kWp
                                </span>
                                <span style="background:rgba(67, 24, 255, 0.1); color:#4318ff; padding:4px 8px; border-radius:6px; font-size:0.8rem; font-weight:800;">
                                    CONSTRUCTION: ${totalConKw} kWp
                                </span>
                            </div>
                        </div>
                    </div>
                    <div style="height: 300px; width: 100%; margin-top: 15px;">
                        <canvas id="yearlyChart"></canvas>
                    </div>
                </div>

                <div class="bento-card col-span-4" style="min-height:380px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div class="flex-column">
                            <h3 class="panel-title">🏆 Top Workers</h3>
                            <p class="panel-subtitle" style="margin-bottom: 15px;">อันดับคนที่ทำงานรวมเยอะที่สุด</p>
                        </div>
                        <select id="topWorkersFilter" style="padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(163, 174, 209, 0.3); color: #2b3674; font-size: 0.75rem; font-weight:600; background: #fff; cursor: pointer; outline:none;">
                            <option value="all">ทั้งหมด</option>
                            <option value="year">รายปี</option>
                            <option value="month">รายเดือน</option>
                            <option value="week">รายสัปดาห์</option>
                        </select>
                    </div>
                    <div class="custom-scroll" id="topWorkersContainer" style="flex-grow:1; max-height:280px;">
                        ${topWorkersHTML}
                    </div>
                </div>

                <!-- ROW 3: Left Col 8 (Individual Workloads) | Right Col 4 (Delayed Projects) -->
                <div class="bento-card col-span-8 flex-column" style="gap: 10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div class="flex-column">
                            <h3 class="panel-title">📊 สรุปภาระงานรายบุคคล</h3>
                            <p class="panel-subtitle">กราฟแสดงภาระงาน แยกตามสถานะความเร่งด่วน</p>
                        </div>
                        <div class="flex-row gap-sm" style="font-size:0.75rem; font-weight: 700;">
                            <span style="color:#ee5d50;">● เกินกำหนด</span>
                            <span style="color:#ffce20;">● ส่งวันนี้</span>
                            <span style="color:#05cd99;">● ปกติ</span>
                        </div>
                    </div>
                    <div style="height: 180px; width: 100%;">
                        <canvas id="workloadChart"></canvas>
                    </div>
                    ${workloadStatsHTML}
                </div>

                <div class="bento-card col-span-4" style="min-height:380px;">
                    <h3 class="panel-title">🔥 Delayed Projects</h3>
                    <p class="panel-subtitle" style="margin-bottom: 15px;">5 อันดับ โครงการที่ล่าช้าที่สุด</p>
                    <div class="custom-scroll" style="flex-grow:1; max-height:280px;">
                        ${delayedProjectsHTML}
                    </div>
                </div>

                <!-- ROW 4: Full Col 12 (Recent Orders Table) -->
                <div class="bento-card col-span-12">
                    <h3 class="panel-title">🕒 งานที่ส่งเข้ามาล่าสุด</h3>
                    <p class="panel-subtitle">โครงการที่มีการยื่นคำขอหรือสั่งงานเข้ามาใหม่</p>
                    <div style="margin-top: 15px; overflow-x:auto;">
                        <table style="width:100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 2px solid rgba(163, 174, 209, 0.2); color: #a3aed1; font-size: 0.85rem;">
                                    <th style="padding: 12px 8px;">รหัส</th>
                                    <th style="padding: 12px 8px;">ชื่อโครงการ</th>
                                    <th style="padding: 12px 8px;">สาขา / ประเภทแบบ</th>
                                    <th style="padding: 12px 8px;">ผู้สั่งงาน</th>
                                    <th style="padding: 12px 8px;">วันที่สั่ง</th>
                                    <th style="padding: 12px 8px; text-align:right;">สถานะ</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${recentOrdersHTML}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    `;
};

DashboardPage.afterRender = async () => {
    // Event listeners
    document.querySelectorAll('.btn-view-detail').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            location.hash = `/request/${id}`;
        });
    });

    // Top workers filter
    const topWorkersFilter = document.getElementById('topWorkersFilter');
    if (topWorkersFilter) {
        topWorkersFilter.addEventListener('change', async (e) => {
            const filter = e.target.value;
            const container = document.getElementById('topWorkersContainer');
            if (container) {
                container.innerHTML = '<div style="text-align:center; padding: 20px; color: #a3aed1; font-weight:600; font-size:0.8rem;">กำลังโหลดข้อมูล...</div>';
                const workers = await api.getTopWorkers(5, filter);
                container.innerHTML = workers.length > 0 ? renderTopWorkersList(workers) : '<div style="text-align:center; padding: 20px; color: #a3aed1; font-weight:600; font-size:0.8rem;">ไม่มีข้อมูลในช่วงเวลานี้</div>';
            }
        });
    }

    if (typeof Chart === 'undefined') return;

    Chart.defaults.font.family = 'Outfit, sans-serif';
    Chart.defaults.color = '#a3aed1';

    // --- 1. Yearly Trend Area Chart ---
    const ctxYearly = document.getElementById('yearlyChart');
    let yearlyChartInstance = null;
    if (ctxYearly) {
        const initialData = generateChartData('year');
        
        // Gradients
        const gradDoclists = ctxYearly.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradDoclists.addColorStop(0, 'rgba(67, 24, 255, 0.4)'); // Purple/Blue
        gradDoclists.addColorStop(1, 'rgba(67, 24, 255, 0.0)');
        
        const gradProjects = ctxYearly.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradProjects.addColorStop(0, 'rgba(5, 205, 153, 0.4)'); // Green/Cyan
        gradProjects.addColorStop(1, 'rgba(5, 205, 153, 0.0)');

        yearlyChartInstance = new Chart(ctxYearly, {
            type: 'line',
            data: {
                labels: initialData.map(d => d.label),
                datasets: [
                    {
                        label: 'งานบ้าน',
                        data: initialData.map(d => d.pro),
                        borderColor: '#ffce20',
                        backgroundColor: gradDoclists, // Reuse gradient for effect
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#ffffff',
                        pointBorderColor: '#ffce20',
                        pointRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'โครงการ',
                        data: initialData.map(d => d.construction),
                        borderColor: '#4318ff',
                        backgroundColor: gradProjects, // Reuse gradient
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#ffffff',
                        pointBorderColor: '#4318ff',
                        pointRadius: 4,
                        yAxisID: 'y' // Same axis is fine for comparison
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: { 
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return ' ' + context.dataset.label + ': ' + context.parsed.y + ' รายการ';
                            }
                        }
                    }
                },
                scales: {
                    x: { grid: { display: false, drawBorder: false } },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: { borderDash: [5, 5], color: 'rgba(163, 174, 209, 0.1)' }
                    }
                }
            }
        });
    }

    // Add event listener for the trend filter
    const trendFilter = document.getElementById('trendFilter');
    if (trendFilter && yearlyChartInstance) {
        trendFilter.addEventListener('change', (e) => {
            const filter = e.target.value;
            const newData = generateChartData(filter);
            yearlyChartInstance.data.labels = newData.map(d => d.label);
            yearlyChartInstance.data.datasets[0].data = newData.map(d => d.pro);
            yearlyChartInstance.data.datasets[1].data = newData.map(d => d.construction);
            yearlyChartInstance.update();
        });
    }

    // --- 2. Individual Workloads (Stacked Bar) ---
    const workloads = await api.getDesignerWorkloads();
    const ctxWorkload = document.getElementById('workloadChart');
    if (ctxWorkload) {
        new Chart(ctxWorkload, {
            type: 'bar',
            data: {
                labels: workloads.map(w => w.name.split(' ')[0]),
                datasets: [
                    { label: 'ปกติ', data: workloads.map(w => w.onTimeCount || 0), backgroundColor: '#05cd99', borderRadius: {topLeft: 0, topRight: 0, bottomLeft: 6, bottomRight: 6} },
                    { label: 'ส่งวันนี้', data: workloads.map(w => w.dueTodayCount || 0), backgroundColor: '#ffce20' },
                    { label: 'เกินกำหนด', data: workloads.map(w => w.lateCount || 0), backgroundColor: '#ee5d50', borderRadius: {topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0} }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { stacked: true, grid: { display: false, drawBorder: false } },
                    y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 }, grid: { borderDash: [5, 5], color: 'rgba(163, 174, 209, 0.1)' } }
                }
            }
        });
    }

    // --- 3. Branch Analytics (Grouped Bar Chart) ---
    const branchStats = await api.getBranchStatistics();
    const ctxBranch = document.getElementById('branchChart');
    if (ctxBranch) {
        new Chart(ctxBranch, {
            type: 'bar',
            data: {
                // The two main categories (Branches)
                labels: ['Prime Power Engineering Pro (งานบ้าน)', 'PRIME POWER CONSTRUCTION (โครงการใหญ่)'],
                datasets: [
                    {
                        label: 'แบบ Proposal',
                        data: [branchStats.pro.proposal, 0], // Only exists in Pro
                        backgroundColor: '#ffce20', // Yellow/Orange
                        borderRadius: 6
                    },
                    {
                        label: 'แบบ ก่อสร้าง',
                        data: [branchStats.pro.construction, branchStats.construction.construction], // Exists in both
                        backgroundColor: '#4318ff', // Blue
                        borderRadius: 6
                    },
                    {
                        label: 'แบบ ขออนุญาต',
                        data: [0, branchStats.construction.permit], // Only exists in Construction
                        backgroundColor: '#05cd99', // Green
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: { font: { family: 'Outfit, sans-serif' }, color: '#2b3674', usePointStyle: true }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                if (context.parsed.y === 0) return null; // Don't show tooltip for 0 values
                                return ' ' + context.dataset.label + ': ' + context.parsed.y + ' โครงการ';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { font: { family: 'Outfit, sans-serif', size: 13, weight: '600' }, color: '#2b3674' }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1, font: { family: 'Outfit, sans-serif' } },
                        grid: { borderDash: [5, 5], color: 'rgba(163, 174, 209, 0.1)' }
                    }
                }
            }
        });
    }
};
