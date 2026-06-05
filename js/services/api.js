// Mock API Service for local storage data management

const MOCK_STORAGE_KEY = 'solardraft_orders';
const DB_VERSION_KEY = 'solardraft_version_5'; // Force clear for new branch schema

const currentDate = new Date('2026-06-04T00:00:00');
const CURRENT_DATE_STR = '2026-06-04';

// Branches & Design Types Mapping
// Branch 1: 'Prime Power Engineering Pro' -> types: 'แบบ Proposal', 'แบบ ก่อสร้าง'
// Branch 2: 'PRIME POWER CONSTRUCTION' -> types: 'แบบ ก่อสร้าง', 'แบบ ขออนุญาต'

const DEFAULT_ORDERS = [
    {
        id: 'SD-2026-001',
        projectName: 'โซล่ารูฟท็อป โรงงานแช่แข็ง A',
        clientName: 'สหการฟู้ดส์ จำกัด',
        capacity: 250,
        type: 'rooftop',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ก่อสร้าง',
        status: 'in_progress', // Changed to in_progress to show in workload
        requestedBy: 'สมศักดิ์ โซล่า',
        assignedDesigner: 'มนัส เขียนแบบ',
        createdDate: '2026-05-01',
        dueDate: '2026-06-04', // DUE TODAY
        doclistCount: 20,
        doclistCompleted: 15,
        description: 'งานด่วน ส่งวันนี้',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-002',
        projectName: 'โซล่าฟาร์ม ขนาดเล็ก',
        clientName: 'สหกรณ์สุพรรณบุรี',
        capacity: 80,
        type: 'ground',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ขออนุญาต',
        status: 'reviewing',
        requestedBy: 'ชลธิชา สุขใจ',
        assignedDesigner: 'ศิริชัย ออกแบบ',
        createdDate: '2026-05-20',
        dueDate: '2026-06-10', // ON TIME
        doclistCount: 15,
        doclistCompleted: 15,
        description: 'รอตรวจ',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-003',
        projectName: 'โซล่าคาร์พอร์ต สนง.ใหญ่',
        clientName: 'กทม. โซล่า',
        capacity: 120,
        type: 'carport',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ก่อสร้าง',
        status: 'in_progress',
        requestedBy: 'วิชัย รุ่งเรือง',
        assignedDesigner: 'มนัส เขียนแบบ',
        createdDate: '2026-05-10',
        dueDate: '2026-05-25', // OVERDUE
        doclistCount: 18,
        doclistCompleted: 12,
        description: 'ล่าช้ามาก',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-004',
        projectName: 'บ้านพักตากอากาศ พัทยา',
        clientName: 'คุณอรรถพล',
        capacity: 10,
        type: 'rooftop',
        branch: 'Prime Power Engineering Pro',
        designType: 'แบบ ก่อสร้าง',
        status: 'in_progress',
        requestedBy: 'สมศักดิ์ โซล่า',
        assignedDesigner: 'กิตติศักดิ์ วิศวกรรม',
        createdDate: '2026-06-01',
        dueDate: '2026-06-04', // DUE TODAY
        doclistCount: 15,
        doclistCompleted: 10,
        description: 'งานส่งวันนี้',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-005',
        projectName: 'โรงงานรีไซเคิล กาญจนบุรี',
        clientName: 'รีไซเคิลกรุ๊ป',
        capacity: 500,
        type: 'rooftop',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ขออนุญาต',
        status: 'in_progress',
        requestedBy: 'วิชัย รุ่งเรือง',
        assignedDesigner: 'กิตติศักดิ์ วิศวกรรม',
        createdDate: '2026-05-01',
        dueDate: '2026-05-20', // OVERDUE
        doclistCount: 45,
        doclistCompleted: 40,
        description: 'ล่าช้า',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-006',
        projectName: 'คลินิกทันตกรรม',
        clientName: 'นพ. สมชาย',
        capacity: 5,
        type: 'rooftop',
        branch: 'Prime Power Engineering Pro',
        designType: 'แบบ Proposal',
        status: 'in_progress',
        requestedBy: 'ชลธิชา สุขใจ',
        assignedDesigner: 'นพดล ไฟฟ้า',
        createdDate: '2026-06-02',
        dueDate: '2026-06-08', // ON TIME
        doclistCount: 8,
        doclistCompleted: 4,
        description: 'ปกติ',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-007',
        projectName: 'โกดังสินค้าส่งออก',
        clientName: 'บจก. โลจิสติกส์',
        capacity: 350,
        type: 'rooftop',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ก่อสร้าง',
        status: 'in_progress',
        requestedBy: 'วิชัย รุ่งเรือง',
        assignedDesigner: 'วิภาวี แบบแปลน',
        createdDate: '2026-05-25',
        dueDate: '2026-06-02', // OVERDUE
        doclistCount: 30,
        doclistCompleted: 20,
        description: 'ล่าช้าเล็กน้อย',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-008',
        projectName: 'หมู่บ้านจัดสรร กรีนวิลล์',
        clientName: 'อสังหา พัฒนา',
        capacity: 100,
        type: 'rooftop',
        branch: 'Prime Power Engineering Pro',
        designType: 'แบบ Proposal',
        status: 'in_progress',
        requestedBy: 'สมศักดิ์ โซล่า',
        assignedDesigner: 'นพดล ไฟฟ้า',
        createdDate: '2026-06-03',
        dueDate: '2026-06-04', // DUE TODAY
        doclistCount: 20,
        doclistCompleted: 5,
        description: 'ส่งวันนี้',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-009',
        projectName: 'โชว์รูมรถยนต์',
        clientName: 'คาร์เซ็นเตอร์',
        capacity: 50,
        type: 'rooftop',
        branch: 'Prime Power Engineering Pro',
        designType: 'แบบ ขออนุญาต',
        status: 'in_progress',
        requestedBy: 'วิชัย รุ่งเรือง',
        assignedDesigner: 'ศิริชัย ออกแบบ',
        createdDate: '2026-06-04',
        dueDate: '2026-06-20', // ON TIME
        doclistCount: 12,
        doclistCompleted: 0,
        description: 'ปกติ',
        attachments: [],
        comments: []
    },
    {
        id: 'SD-2026-010',
        projectName: 'ศูนย์การค้าเดอะพาร์ค',
        clientName: 'เดอะพาร์ค',
        capacity: 1200,
        type: 'rooftop',
        branch: 'PRIME POWER CONSTRUCTION',
        designType: 'แบบ ก่อสร้าง',
        status: 'in_progress',
        requestedBy: 'ชลธิชา สุขใจ',
        assignedDesigner: 'มนัส เขียนแบบ',
        createdDate: '2026-05-15',
        dueDate: '2026-06-04', // DUE TODAY
        doclistCount: 60,
        doclistCompleted: 45,
        description: 'งานใหญ่ส่งวันนี้',
        attachments: [],
        comments: []
    }
];

const designersList = [
    { name: 'มนัส เขียนแบบ', role: 'Senior Solar Designer', avatar: 'มบ' },
    { name: 'ศิริชัย ออกแบบ', role: 'Electrical System Engineer', avatar: 'ศช' },
    { name: 'กิตติศักดิ์ วิศวกรรม', role: 'Structural Analyst', avatar: 'กว' },
    { name: 'นพดล ไฟฟ้า', role: 'Electrical Draftsman', avatar: 'นฟ' },
    { name: 'สมพร พลังงาน', role: 'Junior Designer', avatar: 'สพ' },
    { name: 'วิภาวี แบบแปลน', role: 'Architectural Draftsman', avatar: 'วบ' },
    { name: 'ธนพล วิศวกร', role: 'Design Reviewer', avatar: 'ธว' },
    { name: 'อารยา จัดการ', role: 'Drawing Coordinator', avatar: 'อจ' }
];

// Initialize database in localStorage if not exists
const initDb = () => {
    if (!localStorage.getItem(DB_VERSION_KEY)) {
        localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(DEFAULT_ORDERS));
        localStorage.setItem(DB_VERSION_KEY, 'true');
    }
};

export const api = {
    // Read all orders
    getRequests: async () => {
        initDb();
        return JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
    },

    getRequestById: async (id) => {
        initDb();
        const orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
        return orders.find(order => order.id === id) || null;
    },

    createRequest: async (orderData) => {
        initDb();
        const orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
        
        const currentYear = new Date().getFullYear();
        const nextNum = String(orders.length + 1).padStart(3, '0');
        const newId = `SD-${currentYear}-${nextNum}`;
        
        // Auto-assign branch logic based on capacity (mock logic)
        let branch = 'Prime Power Engineering Pro';
        let designType = 'แบบ Proposal';
        if (Number(orderData.capacity) > 50) {
            branch = 'PRIME POWER CONSTRUCTION';
            designType = 'แบบ ก่อสร้าง';
        }

        const newOrder = {
            id: newId,
            projectName: orderData.projectName,
            clientName: orderData.clientName,
            capacity: Number(orderData.capacity),
            type: orderData.type,
            branch: branch,
            designType: designType,
            status: 'requested',
            requestedBy: 'สมศักดิ์ โซล่า',
            assignedDesigner: 'Unassigned',
            createdDate: CURRENT_DATE_STR,
            dueDate: orderData.dueDate || CURRENT_DATE_STR,
            doclistCount: Number(orderData.doclistCount) || 0,
            doclistCompleted: 0,
            description: orderData.description,
            attachments: orderData.attachments || [],
            comments: []
        };
        
        orders.unshift(newOrder);
        localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(orders));
        return newOrder;
    },

    // --- Dashboard Analytics Functions ---

    getDesignerWorkloads: async (timeFilter = 'all') => {
        initDb();
        let orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));

        if (timeFilter !== 'all') {
             const cutoff = new Date(currentDate);
             if (timeFilter === 'week') cutoff.setDate(cutoff.getDate() - 7);
             else if (timeFilter === 'month') cutoff.setMonth(cutoff.getMonth() - 1);
             else if (timeFilter === 'year') cutoff.setFullYear(cutoff.getFullYear() - 1);
             
             orders = orders.filter(o => {
                 if (!o.createdDate) return false;
                 return new Date(o.createdDate) >= cutoff;
             });
        }

        return designersList.map(d => {
            const myOrders = orders.filter(o => o.assignedDesigner === d.name);
            const activeProjects = myOrders.filter(o => o.status === 'in_progress' || o.status === 'reviewing');
            
            const totalAssignedDoclists = myOrders.reduce((sum, o) => sum + (o.doclistCount || 0), 0);
            const totalCompletedDoclists = myOrders.reduce((sum, o) => sum + (o.doclistCompleted || 0), 0);

            const activeDoclists = activeProjects.reduce((sum, o) => sum + (o.doclistCount || 0), 0);
            const activeCompletedDoclists = activeProjects.reduce((sum, o) => sum + (o.doclistCompleted || 0), 0);
            
            let lateCount = 0;
            let dueTodayCount = 0;
            let onTimeCount = 0;

            activeProjects.forEach(o => {
                const count = o.doclistCount || 0;
                if (o.dueDate) {
                    if (o.dueDate === CURRENT_DATE_STR) {
                        dueTodayCount += count;
                    } else {
                        const due = new Date(o.dueDate);
                        if (due < currentDate) {
                            lateCount += count;
                        } else {
                            onTimeCount += count;
                        }
                    }
                } else {
                    onTimeCount += count;
                }
            });
            
            return {
                ...d,
                activeProjectsCount: activeProjects.length,
                totalProjectsCount: myOrders.length,
                totalAssignedDoclists,
                totalCompletedDoclists,
                activeDoclists,
                activeCompletedDoclists,
                lateCount,
                dueTodayCount,
                onTimeCount,
                progressPercent: activeDoclists > 0 ? Math.round((activeCompletedDoclists / activeDoclists) * 100) : 0
            };
        });
    },

    getTopWorkers: async (limit = 5, timeFilter = 'all') => {
        const workloads = await api.getDesignerWorkloads(timeFilter);
        return workloads
            .filter(w => w.totalCompletedDoclists > 0 || w.activeProjectsCount > 0)
            .sort((a, b) => b.totalCompletedDoclists - a.totalCompletedDoclists)
            .slice(0, limit);
    },

    getTopDelayedProjects: async (limit = 5) => {
        initDb();
        const orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
        const activeOrders = orders.filter(o => o.status === 'in_progress' || o.status === 'reviewing');
        
        const delayedOrders = activeOrders.map(o => {
            let daysLate = 0;
            if (o.dueDate) {
                const due = new Date(o.dueDate);
                if (due < currentDate) {
                    const diffTime = Math.abs(currentDate - due);
                    daysLate = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
                }
            }
            return { ...o, daysLate };
        }).filter(o => o.daysLate > 0);

        return delayedOrders
            .sort((a, b) => b.daysLate - a.daysLate)
            .slice(0, limit);
    },

    getActiveProjects: async () => {
        initDb();
        const orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
        
        return orders
            .filter(o => o.status === 'in_progress' || o.status === 'reviewing')
            .map(o => {
                let daysLate = 0;
                if (o.dueDate) {
                    const due = new Date(o.dueDate);
                    if (due < currentDate) {
                        daysLate = Math.ceil(Math.abs(currentDate - due) / (1000 * 60 * 60 * 24));
                    }
                }
                const progress = o.doclistCount > 0 ? Math.round((o.doclistCompleted / o.doclistCount) * 100) : 0;
                return { ...o, daysLate, progress };
            });
    },

    // NEW: Branch Analytics
    getBranchStatistics: async () => {
        initDb();
        const orders = JSON.parse(localStorage.getItem(MOCK_STORAGE_KEY));
        
        const stats = {
            pro: {
                total: 0,
                proposal: 0,
                construction: 0
            },
            construction: {
                total: 0,
                construction: 0,
                permit: 0
            }
        };

        orders.forEach(o => {
            // Count all orders regardless of status, or we can just count active. 
            // Let's count all active ones to show current workload, or total to show historical. Let's do active ones.
            if (o.status !== 'in_progress' && o.status !== 'reviewing' && o.status !== 'requested') return;

            if (o.branch === 'Prime Power Engineering Pro') {
                stats.pro.total++;
                if (o.designType === 'แบบ Proposal') stats.pro.proposal++;
                if (o.designType === 'แบบ ก่อสร้าง') stats.pro.construction++;
            } else if (o.branch === 'PRIME POWER CONSTRUCTION') {
                stats.construction.total++;
                if (o.designType === 'แบบ ก่อสร้าง') stats.construction.construction++;
                if (o.designType === 'แบบ ขออนุญาต') stats.construction.permit++;
            }
        });

        return stats;
    }
};
