import { api } from '../services/api.js';

export const RequestDetailPage = async (params) => {
    const order = await api.getRequestById(params.id);
    
    if (!order) {
        throw new Error(`ไม่พบงานสั่งเขียนแบบรหัส "${params.id}"`);
    }

    const typeLabel = {
        rooftop: 'Solar Rooftop (ติดตั้งบนหลังคา)',
        ground: 'Solar Ground Mount (ติดตั้งบนพื้นดิน)',
        carport: 'Solar Carport (ติดตั้งบนโรงรถ)'
    };

    // Calculate timeline state width
    let progressWidth = '0%';
    let step1Class = 'completed';
    let step2Class = '';
    let step3Class = '';
    let step4Class = '';

    if (order.status === 'requested') {
        progressWidth = '0%';
        step1Class = 'active';
    } else if (order.status === 'in_progress') {
        progressWidth = '33%';
        step1Class = 'completed';
        step2Class = 'active';
    } else if (order.status === 'reviewing') {
        progressWidth = '66%';
        step1Class = 'completed';
        step2Class = 'completed';
        step3Class = 'active';
    } else if (order.status === 'completed') {
        progressWidth = '100%';
        step1Class = 'completed';
        step2Class = 'completed';
        step3Class = 'completed';
        step4Class = 'completed';
    }

    // Attachments markup
    const attachmentsMarkup = order.attachments.length > 0
        ? order.attachments.map(file => `
            <div class="file-item" style="cursor: pointer;">
                <div class="file-name">📎 ${file}</div>
                <span style="color: var(--primary); font-weight:600;">ดาวน์โหลดแบบ (Mock)</span>
            </div>
          `).join('')
        : '<p style="color: var(--text-muted); font-size: 0.9rem;">ไม่มีไฟล์แนบส่งมากับแบบร่าง</p>';

    // Comments markup
    const commentsMarkup = order.comments.length > 0
        ? order.comments.map(c => `
            <div class="comment-bubble">
                <div class="comment-author-avatar">${c.author.substring(0,2)}</div>
                <div class="comment-body">
                    <div class="comment-header">
                        <span class="comment-author">${c.author}</span>
                        <span class="comment-date">${c.date}</span>
                    </div>
                    <p class="comment-text">${c.text}</p>
                </div>
            </div>
          `).join('')
        : '<div style="text-align: center; color: var(--text-muted); padding: 20px;" id="no-comments-msg">ยังไม่มีความคิดเห็นหรือข้อเสนอแนะทางเทคนิค</div>';

    return `
        <div class="flex-column gap-lg">
            <!-- Header bar -->
            <div class="flex-between" style="flex-wrap: wrap; gap: 16px;">
                <div class="flex-row gap-md">
                    <button class="btn btn-secondary" onclick="location.hash='/'" style="padding: 8px 14px;">
                        ⬅️ กลับ
                    </button>
                    <div>
                        <h2 style="font-size: 1.6rem; font-weight: 700;">${order.projectName}</h2>
                        <div class="flex-row gap-sm" style="margin-top: 4px;">
                            <span style="color: var(--text-muted); font-weight:600;">รหัสงาน: ${order.id}</span>
                            <span style="color: var(--text-muted);">|</span>
                            <span style="color: var(--text-muted);">สร้างเมื่อ: ${order.createdDate}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <span class="badge badge-${order.status}" style="font-size: 1rem; padding: 8px 18px;">
                        ${order.status.replace('_', ' ')}
                    </span>
                </div>
            </div>

            <!-- Stepper Timeline -->
            <div class="card">
                <h3 style="font-weight: 700; margin-bottom: 20px;">สถานะการจัดทำแบบและทดสอบ (Drafting Step Timeline)</h3>
                <div class="timeline">
                    <div class="timeline-progress" style="width: ${progressWidth};"></div>
                    
                    <div class="timeline-step ${step1Class}">
                        <div class="step-node">1</div>
                        <span class="step-label">ส่งคำสั่งร่างแบบ</span>
                    </div>
                    
                    <div class="timeline-step ${step2Class}">
                        <div class="step-node">2</div>
                        <span class="step-label">กำลังวาดแบบ (CAD)</span>
                    </div>
                    
                    <div class="timeline-step ${step3Class}">
                        <div class="step-node">3</div>
                        <span class="step-label">กำลังรีวิวทางวิศวกรรม</span>
                    </div>
                    
                    <div class="timeline-step ${step4Class}">
                        <div class="step-node">4</div>
                        <span class="step-label">ส่งมอบแบบสำเร็จ</span>
                    </div>
                </div>
            </div>

            <!-- Main Panels: 2 Columns layout -->
            <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 24px;" class="detail-grid">
                <!-- Left: Specifications Details & Attachments -->
                <div class="flex-column gap-md">
                    <!-- Project Details Card -->
                    <div class="card flex-column gap-md">
                        <h3 style="font-weight: 700; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">รายละเอียดแบบระบบโซล่า</h3>
                        
                        <div class="detail-grid">
                            <div class="detail-item">
                                <span class="label">ชื่อลูกค้า</span>
                                <span class="val">${order.clientName}</span>
                            </div>
                            <div class="detail-item">
                                <span class="label">กำลังการผลิตติดตั้ง</span>
                                <span class="val" style="color: var(--solar-gold); font-weight:700;">${order.capacity} kWp</span>
                            </div>
                            <div class="detail-item">
                                <span class="label">ประเภทจุดติดตั้ง</span>
                                <span class="val">${typeLabel[order.type]}</span>
                            </div>
                            <div class="detail-item">
                                <span class="label">กำหนดส่งแบบ</span>
                                ${order.dueDate && new Date(order.dueDate) < new Date('2026-06-04') 
                                    ? `<span class="val" style="color: #ef4444; font-weight:700;">${order.dueDate} (ล่าช้า)</span>`
                                    : `<span class="val" style="color: #10b981; font-weight:700;">${order.dueDate || 'ไม่ระบุ'}</span>`
                                }
                            </div>
                            <div class="detail-item">
                                <span class="label">จำนวนรายการ (Doclist)</span>
                                <span class="val">${order.doclistCount || 0} แผ่น</span>
                            </div>
                            <div class="detail-item">
                                <span class="label">ผู้ขอแบบร่าง</span>
                                <span class="val">${order.requestedBy}</span>
                            </div>
                            <div class="detail-item" style="grid-column: 1 / -1;">
                                <span class="label">วิศวกรผู้เขียนแบบ</span>
                                ${order.assignedDesigner === 'Unassigned' ? `
                                    <div class="flex-row gap-sm" style="margin-top: 4px;">
                                        <select id="assign-designer-select" class="form-control" style="padding: 6px 12px; font-size: 0.85rem; width: auto; height: auto;">
                                            <option value="มนัส เขียนแบบ">มนัส เขียนแบบ</option>
                                            <option value="ศิริชัย ออกแบบ">ศิริชัย ออกแบบ</option>
                                            <option value="กิตติศักดิ์ วิศวกรรม">กิตติศักดิ์ วิศวกรรม</option>
                                            <option value="นพดล ไฟฟ้า">นพดล ไฟฟ้า</option>
                                            <option value="สมพร พลังงาน">สมพร พลังงาน</option>
                                            <option value="วิภาวี แบบแปลน">วิภาวี แบบแปลน</option>
                                            <option value="ธนพล วิศวกร">ธนพล วิศวกร</option>
                                            <option value="อารยา จัดการ">อารยา จัดการ</option>
                                        </select>
                                        <button class="btn btn-primary" id="btn-assign-designer" style="padding: 6px 12px; font-size: 0.85rem; white-space: nowrap;">
                                            มอบหมายงาน
                                        </button>
                                    </div>
                                ` : `
                                    <span class="val" style="font-weight: 600; color: var(--primary);">${order.assignedDesigner}</span>
                                `}
                            </div>
                        </div>
                        
                        <div class="detail-item" style="margin-top: 10px;">
                            <span class="label">คำอธิบายทางเทคนิค/บันทึกขอบเขตงาน</span>
                            <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); background-color: var(--bg-primary); padding: 14px; border-radius: var(--border-radius-sm); border: 1px solid var(--border-color);">
                                ${order.description}
                            </p>
                        </div>
                    </div>
                    
                    <!-- File Attachments Card -->
                    <div class="card flex-column gap-sm">
                        <h3 style="font-weight: 700;">เอกสารและไฟล์เขียนแบบ (Attached Documents)</h3>
                        <div class="file-list" style="margin-top: 8px;">
                            ${attachmentsMarkup}
                        </div>
                        
                        <!-- Simulated Designer Upload for review -->
                        ${order.status === 'in_progress' ? `
                            <div style="border-top: 1px dashed var(--border-color); padding-top: 15px; margin-top: 10px;" class="flex-between">
                                <span style="font-size:0.85rem; color:var(--text-secondary);">ส่งมอบแบบร่าง CAD/PDF ให้ลูกค้าตรวจ:</span>
                                <button class="btn btn-success" id="btn-designer-upload" style="padding: 6px 12px; font-size: 0.85rem;">
                                    📁 อัปโหลดแบบร่างที่เขียนเสร็จ
                                </button>
                            </div>
                        `: ''}
                    </div>

                    <!-- Sandbox Admin controls for showing dynamic flow shifts -->
                    <div class="card" style="background-color: rgba(37, 99, 235, 0.05); border-color: var(--primary-glow);">
                        <h4 style="color: var(--primary); font-weight:700; margin-bottom:10px;">⚙️ แผงจำลองการทดสอบสถานะแบบร่าง (สำหรับรีวิว UX/UI)</h4>
                        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom: 12px;">คุณสามารถคลิกปุ่มด้านล่างเพื่อสลับเปลี่ยนสถานะการทำงานเพื่อดูการอัปเดตของแถบ Timeline ด้านบนได้ทันที</p>
                        <div class="flex-row gap-sm" style="flex-wrap: wrap;">
                            <button class="btn btn-secondary sim-status-btn" data-status="requested" style="padding: 6px 12px; font-size: 0.8rem;">1. ขอแบบ</button>
                            <button class="btn btn-secondary sim-status-btn" data-status="in_progress" style="padding: 6px 12px; font-size: 0.8rem;">2. กำลังเขียน</button>
                            <button class="btn btn-secondary sim-status-btn" data-status="reviewing" style="padding: 6px 12px; font-size: 0.8rem;">3. วิศวกรตรวจ</button>
                            <button class="btn btn-secondary sim-status-btn" data-status="completed" style="padding: 6px 12px; font-size: 0.8rem;">4. เสร็จสมบูรณ์</button>
                        </div>
                    </div>
                </div>

                <!-- Right: Message board & feedback between Requester & Designer -->
                <div class="card flex-column" style="height: auto; max-height: 600px; display: flex; flex-direction: column;">
                    <h3 style="font-weight: 700; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 16px;">บอร์ดพูดคุยเพื่อสั่งแก้แบบ (Feedback & Revisions)</h3>
                    
                    <!-- Messages scrollable area -->
                    <div class="comments-section" id="comments-container" style="flex-grow: 1; overflow-y: auto; padding-right: 5px; max-height: 380px;">
                        ${commentsMarkup}
                    </div>
                    
                    <!-- Write Comment form -->
                    <div style="margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
                        <div class="flex-column gap-sm">
                            <textarea id="comment-input" class="form-control" placeholder="พิมพ์ข้อความส่งข้อเสนอแนะ สั่งแก้ไขระยะแผง หรือบอกรายละเอียดให้ช่างเขียนแบบ..." style="min-height: 60px; font-size:0.9rem;"></textarea>
                            <button class="btn btn-primary" id="btn-submit-comment" style="align-self: flex-end; padding: 8px 16px; font-size:0.9rem;">
                                ส่งข้อความ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
};

RequestDetailPage.afterRender = (params) => {
    const commentInput = document.getElementById('comment-input');
    const assignBtn = document.getElementById('btn-assign-designer');
    
    // 4. Assign Designer button trigger
    if (assignBtn) {
        assignBtn.addEventListener('click', async () => {
            const select = document.getElementById('assign-designer-select');
            const selectedDesignerName = select.value;
            try {
                await api.assignDesigner(params.id, selectedDesignerName);
                await api.addComment(params.id, `👤 มอบหมายงานให้ช่างเขียนแบบ: "${selectedDesignerName}"`, 'สมศักดิ์ โซล่า');
                const { router } = await import('../router.js');
                router();
            } catch (error) {
                alert(error.message);
            }
        });
    }
    const submitBtn = document.getElementById('btn-submit-comment');
    const commentsContainer = document.getElementById('comments-container');
    const noCommentsMsg = document.getElementById('no-comments-msg');
    
    // 1. Submit feedback comment
    submitBtn.addEventListener('click', async () => {
        const text = commentInput.value.trim();
        if (!text) return;
        
        try {
            const updatedOrder = await api.addComment(params.id, text);
            commentInput.value = '';
            
            // Re-render comments list dynamically
            if (noCommentsMsg) noCommentsMsg.remove();
            
            commentsContainer.innerHTML = updatedOrder.comments.map(c => `
                <div class="comment-bubble" style="animation: fadeInUp 0.3s ease;">
                    <div class="comment-author-avatar">${c.author.substring(0,2)}</div>
                    <div class="comment-body">
                        <div class="comment-header">
                            <span class="comment-author">${c.author}</span>
                            <span class="comment-date">${c.date}</span>
                        </div>
                        <p class="comment-text">${c.text}</p>
                    </div>
                </div>
            `).join('');
            
            // Scroll comments to bottom
            commentsContainer.scrollTop = commentsContainer.scrollHeight;
        } catch (error) {
            alert('เกิดข้อผิดพลาดในการส่งข้อความ: ' + error.message);
        }
    });

    // 2. Demo State Changer (Allows clicking steps to see layout shifts reactively)
    document.querySelectorAll('.sim-status-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const newStatus = btn.getAttribute('data-status');
            try {
                await api.updateStatus(params.id, newStatus);
                // Reload this page dynamically to show new status details and timeline immediately
                const { router } = await import('../router.js');
                router();
            } catch (error) {
                alert('เกิดข้อผิดพลาดในการปรับสถานะจำลอง: ' + error.message);
            }
        });
    });

    // 3. Upload drawing proposal mock
    const uploadBtn = document.getElementById('btn-designer-upload');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', async () => {
            try {
                // Add drawing files
                const order = await api.getRequestById(params.id);
                const nextFile = `solar_layout_drawing_final_v1.pdf`;
                if (!order.attachments.includes(nextFile)) {
                    order.attachments.push(nextFile);
                    // Save and comment
                    await api.addComment(params.id, `📤 ได้ทำการอัปโหลดไฟล์แบบเขียนสำเร็จเพิ่มเติม: "${nextFile}"`, 'มนัส เขียนแบบ');
                    await api.updateStatus(params.id, 'reviewing');
                    
                    const { router } = await import('../router.js');
                    router();
                } else {
                    alert('ไฟล์นี้ได้อัปโหลดเข้าระบบแล้ว');
                }
            } catch (error) {
                alert(error.message);
            }
        });
    }

    // Scroll comment container to bottom on load
    commentsContainer.scrollTop = commentsContainer.scrollHeight;
};
