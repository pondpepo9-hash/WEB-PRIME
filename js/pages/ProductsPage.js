import { api } from '../services/api.js';
import { navigateTo } from '../router.js';

export const ProductsPage = async () => {
    return `
        <div class="glass-card flex-column gap-lg">
            <div>
                <h2 style="font-size: 1.8rem; font-weight: 700;">ส่งแบบร่างและสั่งงานเขียนแบบใหม่</h2>
                <p style="color: var(--text-secondary); margin-top: 4px;">กรุณากรอกข้อมูลระบบไฟฟ้าและสถานที่ติดตั้งโซล่าเซลล์ให้ครบถ้วนเพื่อให้ทีมออกแบบเขียนแบบได้อย่างถูกต้อง</p>
            </div>
            
            <form id="new-request-form" class="flex-column gap-md">
                <!-- Project info section -->
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label" for="projectName">ชื่อโครงการติดตั้งโซล่า</label>
                        <input type="text" id="projectName" class="form-control" placeholder="เช่น โซล่าเซลล์โรงสีไฟประยูรการเกษตร" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label" for="clientName">ชื่อลูกค้า (บริษัท/บุคคล)</label>
                        <input type="text" id="clientName" class="form-control" placeholder="เช่น บจก. เจริญโภคภัณฑ์การค้า" required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label" for="capacity">ขนาดกำลังการผลิตของระบบ (kWp)</label>
                        <input type="number" id="capacity" class="form-control" min="1" max="100000" placeholder="ระบุตัวเลข เช่น 120" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label" for="dueDate">กำหนดส่งแบบ (Due Date)</label>
                        <input type="date" id="dueDate" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label" for="doclistCount">จำนวนรายการแบบ (Doclist Count)</label>
                        <input type="number" id="doclistCount" class="form-control" min="1" placeholder="เช่น 15" required>
                    </div>
                </div>
                
                <!-- Solar Type Radio Grid -->
                <div class="form-group">
                    <label class="form-label">ประเภทพื้นที่ติดตั้ง (Installation Type)</label>
                    <div class="options-selector">
                        <label class="option-card selected" id="opt-rooftop">
                            <input type="radio" name="solarType" value="rooftop" checked>
                            <span class="option-title">Solar Rooftop</span>
                            <span class="option-desc">ติดตั้งบนหลังคาอาคาร บ้านพัก หรือโรงงานเมทัลชีท/ซีแพค</span>
                        </label>
                        
                        <label class="option-card" id="opt-ground">
                            <input type="radio" name="solarType" value="ground">
                            <span class="option-title">Solar Ground Mount</span>
                            <span class="option-desc">ติดตั้งบนพื้นดิน โครงสร้างเหล็กปักลงดินหรือฐานรากคอนกรีต</span>
                        </label>
                        
                        <label class="option-card" id="opt-carport">
                            <input type="radio" name="solarType" value="carport">
                            <span class="option-title">Solar Carport</span>
                            <span class="option-desc">ติดตั้งบนหลังคาโรงจอดรถยนต์ โครงสร้างทางรถเข้าหรือตึกจอดรถ</span>
                        </label>
                    </div>
                </div>
                
                <!-- Detailed Instructions -->
                <div class="form-group">
                    <label class="form-label" for="description">รายละเอียดงานเขียนแบบและข้อกำหนดทางเทคนิค</label>
                    <textarea id="description" class="form-control" placeholder="ระบุยี่ห้อแผงโซล่าเซลล์, ขนาดแผง, รุ่นอินเวอร์เตอร์ที่ใช้, ตู้กระจายไฟ (MDB) ติดตั้งตำแหน่งใด หรือข้อกำหนดด้านความลาดเอียงและทิศทางลม" required></textarea>
                </div>
                
                <!-- Custom Drag & Drop File Upload mock -->
                <div class="form-group">
                    <label class="form-label">ไฟล์แนบประกอบแบบสำรวจ (Site Survey Files)</label>
                    <div class="upload-zone" id="drag-drop-zone">
                        <div class="upload-icon">📁</div>
                        <div class="upload-text">คลิกเพื่อเลือกไฟล์ หรือ ลากไฟล์วางที่นี่</div>
                        <div class="upload-hint">ยอมรับไฟล์ภาพ .JPG, .PNG และไฟล์เอกสาร .PDF, .CAD, .ZIP (สูงสุด 20MB)</div>
                    </div>
                    <!-- Uploaded file visual indicator list -->
                    <div class="file-list" id="uploaded-files-container" style="display: none;">
                        <h4 style="font-size: 0.85rem; font-weight:600; margin-top:10px;">ไฟล์ที่เลือกส่งเขียนแบบ:</h4>
                        <div id="file-items-wrapper" class="flex-column gap-sm" style="margin-top: 5px;"></div>
                    </div>
                </div>
                
                <!-- Action buttons -->
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="btn-cancel-request">ยกเลิกรายการ</button>
                    <button type="submit" class="btn btn-primary">ส่งคำขอเขียนแบบ</button>
                </div>
            </form>
        </div>
    `;
};

ProductsPage.afterRender = () => {
    const form = document.getElementById('new-request-form');
    const radioOptions = document.querySelectorAll('input[name="solarType"]');
    const cancelBtn = document.getElementById('btn-cancel-request');
    const dragZone = document.getElementById('drag-drop-zone');
    const fileContainer = document.getElementById('uploaded-files-container');
    const fileWrapper = document.getElementById('file-items-wrapper');
    
    // Store selected attachments name
    let attachmentsList = [];
    
    // 1. Radio Cards interactive highlight toggle
    radioOptions.forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.option-card').forEach(card => card.classList.remove('selected'));
            const selectedCard = document.getElementById(`opt-${radio.value}`);
            if (selectedCard) selectedCard.classList.add('selected');
        });
    });
    
    // 2. Drag & Drop site survey file simulation
    dragZone.addEventListener('click', () => {
        // Mock selecting files
        const mockFileNames = [
            'survey_coordinates_draft.pdf', 
            'roof_dimensions_sketch.jpg',
            'cable_routing_schema.dwg',
            'solar_inverter_datasheet.pdf'
        ];
        // Select random mock file
        const randomFile = mockFileNames[Math.floor(Math.random() * mockFileNames.length)];
        
        if (!attachmentsList.includes(randomFile)) {
            attachmentsList.push(randomFile);
            renderFiles();
        }
    });
    
    const renderFiles = () => {
        if (attachmentsList.length > 0) {
            fileContainer.style.display = 'block';
            fileWrapper.innerHTML = attachmentsList.map((file, idx) => `
                <div class="file-item">
                    <div class="file-name">📄 ${file}</div>
                    <span class="file-remove" data-idx="${idx}">ลบไฟล์</span>
                </div>
            `).join('');
            
            // Re-bind file removal links
            document.querySelectorAll('.file-remove').forEach(link => {
                link.addEventListener('click', (e) => {
                    const idx = Number(link.getAttribute('data-idx'));
                    attachmentsList.splice(idx, 1);
                    renderFiles();
                });
            });
        } else {
            fileContainer.style.display = 'none';
        }
    };
    
    // 3. Cancel Form Redirect
    cancelBtn.addEventListener('click', () => {
        navigateTo('/');
    });
    
    // 4. Form submission & API trigger
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const projectName = document.getElementById('projectName').value.trim();
        const clientName = document.getElementById('clientName').value.trim();
        const capacity = document.getElementById('capacity').value;
        const dueDate = document.getElementById('dueDate').value;
        const doclistCount = document.getElementById('doclistCount').value;
        const type = document.querySelector('input[name="solarType"]:checked').value;
        const description = document.getElementById('description').value.trim();
        
        try {
            await api.createRequest({
                projectName,
                clientName,
                capacity,
                type,
                dueDate,
                doclistCount,
                description,
                attachments: attachmentsList
            });
            
            // Success indicator popup or redirect
            alert(`สร้างคำขอเขียนแบบโครงการ "${projectName}" เรียบร้อยแล้ว!`);
            navigateTo('/');
        } catch (error) {
            console.error(error);
            alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล: ' + error.message);
        }
    });
};
