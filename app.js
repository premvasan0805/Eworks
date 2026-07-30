// eWorks TN Mobile App Prototype - State & Interactivity



// Core State Data

let projects = [

    {

        id: 1,

        name: "Tambaram Highway Flyover Construction",

        code: "TN-HW-TAM-02",

        status: "delayed", // on-track, delayed

        progress: 69,

        budget: "₹92,37,120.24", // Match screenshot active contract value

        contractor: "Sri Vigneshwara Infra",

        division: "Tambaram Section",

        execEngineer: "PWD Division 1",

        completion: "Dec 2026"

    },

    {

        id: 2,

        name: "Chennai Outer Ring Road Widening",

        code: "TN-HW-COR-09",

        status: "on-track",

        progress: 95,

        budget: "₹24.50 Cr",

        contractor: "L&T Infrastructure",

        division: "Chennai District",

        execEngineer: "PWD Division 3",

        completion: "Oct 2026"

    },

    {

        id: 3,

        name: "Madurai Bypass Road Widening & Repair",

        code: "TN-HW-MDU-14",

        status: "on-track",

        progress: 84,

        budget: "₹12.80 Cr",

        contractor: "RPP Infra Projects",

        division: "Madurai District",

        execEngineer: "PWD Division 2",

        completion: "Jan 2027"

    },

    {

        id: 4,

        name: "Tambaram Section Smart Road & Utilities",

        code: "TN-HW-TS-08",

        status: "on-track",

        progress: 15,

        budget: "₹8.40 Cr",

        contractor: "Sri Vigneshwara Infra",

        division: "Tambaram Section",

        execEngineer: "PWD Division 1",

        completion: "Jun 2027"

    },

    {

        id: 5,

        name: "Bridge Rehabilitation over Adyar River",

        code: "TN-HW-ADY-09",

        status: "on-track",

        progress: 85,

        budget: "₹4.80 Cr",

        contractor: "Sri Vigneshwara Infra",

        division: "Tambaram Section",

        execEngineer: "PWD Division 1",

        completion: "Dec 2026"

    }

];



let tickets = [

    {

        id: 1,

        category: "Material Defect",

        desc: "Sub-grade steel rod dimensions failed initial diameter specs at pile cap 14.",

        priority: "High",

        status: "open",

        project: "Tambaram Highway Flyover",

        date: "Today, 10:15"

    },

    {

        id: 2,

        category: "Utility Block",

        desc: "TNEB transformer relocation delay at chainage 8+200 blocking storm drain laying.",

        priority: "Medium",

        status: "open",

        project: "Tambaram Section Smart Road",

        date: "Yesterday, 14:30"

    }

];



let notifications = [

    {
        id: 1,
        title: "Running Bill #7 Paid",
        body: "Running bill #7 for Tambaram Section road widening cleared by PWD accounts office.",
        time: "3 mins ago",
        read: false,
        icon: "verified",
        type: "finance"
    },
    {
        id: 2,
        title: "Contract Allocation Signed",
        body: "Contract deed allocation finalized for Tambaram Section Smart Road.",
        time: "2 hours ago",
        read: false,
        icon: "assignment",
        type: "works"
    },
    {
        id: 3,
        title: "M-Book Entry Pending Approval",
        body: "MB/2026-27/45C Culvert Base Concreting awaits AE verification.",
        time: "Yesterday",
        read: false,
        icon: "menu_book",
        type: "mbook"
    },
    {
        id: 4,
        title: "Quality Lab Result Uploaded",
        body: "Cube test for M30 concrete on Approach Road Oragadam marked Passed.",
        time: "Yesterday",
        read: true,
        icon: "science",
        type: "quality"
    },
    {
        id: 5,
        title: "Division Alert — Delayed Work",
        body: "Tambaram Highway Flyover progress slipped below target this week.",
        time: "2 days ago",
        read: true,
        icon: "warning",
        type: "alert"
    },
    {
        id: 6,
        title: "New Contractor Empanelled",
        body: "Anvastech was added to the Town Panchayat contractor directory.",
        time: "3 days ago",
        read: true,
        icon: "engineering",
        type: "contractors"
    }

];

var notificationsFilter = 'all';

function openNotifications() {
    notificationsFilter = 'all';
    setNotificationsFilter('all');
    document.getElementById('notifications-view').classList.add('active');
}

function closeNotifications() {
    var view = document.getElementById('notifications-view');
    if (view) view.classList.remove('active');
}

function setNotificationsFilter(filter) {
    notificationsFilter = filter;
    var allBtn = document.getElementById('notif-filter-all');
    var unreadBtn = document.getElementById('notif-filter-unread');
    if (allBtn) allBtn.classList.toggle('active', filter === 'all');
    if (unreadBtn) unreadBtn.classList.toggle('active', filter === 'unread');
    renderNotifications();
}

function getUnreadNotificationCount() {
    return notifications.filter(function (n) { return !n.read; }).length;
}

function updateNotificationBadge() {
    var badge = document.getElementById('notify-badge');
    var btn = document.getElementById('notify-btn');
    var count = getUnreadNotificationCount();
    if (badge) {
        badge.style.display = count > 0 ? '' : 'none';
        badge.textContent = count > 9 ? '9+' : (count > 0 ? String(count) : '');
    }
    if (btn) {
        var icon = btn.querySelector('.material-symbols-rounded');
        if (icon) icon.textContent = count > 0 ? 'notifications_active' : 'notifications_none';
    }
    var sub = document.getElementById('notifications-sub');
    if (sub) sub.textContent = count ? (count + ' unread') : 'All caught up';
}

function renderNotifications() {
    var list = document.getElementById('notifications-list');
    if (!list) return;
    var items = notifications.filter(function (n) {
        return notificationsFilter === 'all' || !n.read;
    });
    updateNotificationBadge();

    if (!items.length) {
        list.innerHTML = '<div class="notifications-empty">' +
            '<span class="material-symbols-rounded">notifications_off</span>' +
            '<p>No notifications here</p>' +
            '</div>';
        return;
    }

    list.innerHTML = items.map(function (n) {
        return '<button type="button" class="notif-card' + (n.read ? '' : ' unread') + '" onclick="openNotificationItem(' + n.id + ')">' +
            '<div class="notif-icon"><span class="material-symbols-rounded">' + n.icon + '</span></div>' +
            '<div class="notif-body">' +
            '<div class="notif-top"><strong>' + n.title + '</strong><span class="notif-time">' + n.time + '</span></div>' +
            '<p class="notif-text">' + n.body + '</p>' +
            '</div>' +
            (n.read ? '' : '<span class="notif-dot" aria-hidden="true"></span>') +
            '</button>';
    }).join('');
}

function openNotificationItem(id) {
    var item = notifications.find(function (n) { return n.id === id; });
    if (!item) return;
    item.read = true;
    renderNotifications();
    showToast('notif_open', item.title, 'info');
}

function markAllNotificationsRead() {
    notifications.forEach(function (n) { n.read = true; });
    renderNotifications();
    showToast('notif_all', 'All notifications marked as read', 'success');
}



let pendingApprovals = [

    {

        id: 1,

        type: "Contract Signoff",

        project: "Tambaram Highway Flyover",

        detail: "Digital Signoff for Sub-contract Deed",

        contractor: "Sri Vigneshwara Infra"

    }

];



let bills = [

    {

        id: "1",

        billNumber: "RA/BILL/CHN/1024/FY24",

        project: "Construction of Grade Separator at Tambaram Junction",

        contractor: "L&T Infrastructure Projects Ltd.",

        amount: "₹45,20,000",

        contractValue: "₹4.85 Crore",

        date: "18 Jul 2026",

        status: "Approved",

        retention: "₹2,42,500",

        securityDeposit: "₹97,000",

        otherRecoveries: "₹40,000",

        totalDeductions: "₹3,79,500",

        netPayable: "₹41,40,500",

        bankName: "State Bank of India",

        accountNum: "•••• •••• 3041",

        ifscCode: "SBIN0000800",

        utrNumber: "UTR-NPCI-20260718-992482",

        particulars: "Excavation of hard soil for structural pier foundation (Tambaram Sec), depth 4.5m with conveyance."

    },

    {

        id: "2",

        billNumber: "RA/BILL/MDU/2045/FY24",

        project: "Four Laning of East Coast Road (ECR) Stretches",

        contractor: "Anvastech Construction Pvt. Ltd.",

        amount: "₹1,24,00,000",

        contractValue: "₹12.40 Crore",

        date: "22 Jul 2026",

        status: "Pending",

        retention: "₹6,20,000",

        securityDeposit: "₹2,48,000",

        otherRecoveries: "₹1,00,000",

        totalDeductions: "₹9,68,000",

        netPayable: "₹1,14,32,000",

        bankName: "State Bank of India",

        accountNum: "•••• •••• 9902",

        ifscCode: "SBIN0000800",

        utrNumber: "Pending Settlement",

        particulars: "Compacting sub-grade layers with 8% minimum CBR (ECR Stretch), standard rolling 3 passes."

    },

    {

        id: "3",

        billNumber: "RA/BILL/CHN/0912/FY24",

        project: "Reconstruction of Damaged Bridge over Adyar River",

        contractor: "Sri Vigneshwara Infra",

        amount: "₹21,50,000",

        contractValue: "₹2.15 Crore",

        date: "20 Jul 2026",

        status: "Submitted",

        retention: "₹1,07,500",

        securityDeposit: "₹43,000",

        otherRecoveries: "₹10,000",

        totalDeductions: "₹1,60,500",

        netPayable: "₹19,89,500",

        bankName: "State Bank of India",

        accountNum: "•••• •••• 5012",

        ifscCode: "SBIN0000800",

        utrNumber: "Awaiting Clearance",

        particulars: "Concrete pouring for Pier Shafts #12 to #16 (Tambaram Sec), standard M30 concrete mixes."

    },

    {

        id: "4",

        billNumber: "RA/BILL/CBE/3041/FY24",

        project: "Widening of Vandalur-Walajabad Road Segment",

        contractor: "RPP Infra Projects Ltd.",

        amount: "₹62,00,000",

        contractValue: "₹6.20 Crore",

        date: "10 Jul 2026",

        status: "Rejected",

        retention: "₹3,10,000",

        securityDeposit: "₹1,24,000",

        otherRecoveries: "₹50,000",

        totalDeductions: "₹4,84,000",

        netPayable: "₹57,16,000",

        bankName: "State Bank of India",

        accountNum: "•••• •••• 3041",

        ifscCode: "SBIN0000800",

        utrNumber: "Disbursement Blocked",

        particulars: "Aggregate grading wet mix macadam road segment widening (Vandalur Segment)."

    }

];



// Viewport state

let currentTab = 'home'; // home, works, mbook, finance, profile

let offlineMode = false;

let selectedProject = null;

let uploadedPhotos = { before: false, during: false };

let currentWorksSubTab = 'dash';



// DOM Elements

const statusTimeEl = document.getElementById('status-time');

const globalToastEl = document.getElementById('global-toast');

const toastIconEl = document.getElementById('toast-icon');

const toastTextEl = document.getElementById('toast-text');

document.addEventListener('DOMContentLoaded', () => {

    updateTime();

    setInterval(updateTime, 60000);

    initStatCarousel();

    initTnDistrictMap();

    initAdminHierarchyFilters();

    if (typeof updateNotificationBadge === 'function') updateNotificationBadge();



    // Pass B default persona (Page 1 Home polish)

    document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Ramesh Kumar');

    const nameHeader = document.getElementById('profile-header-name');

    if (nameHeader) nameHeader.textContent = 'Ramesh Kumar';

    if (typeof updateOfficerDesignation === 'function') updateOfficerDesignation('Assistant Engineer');

    if (typeof updateOfficerDepartment === 'function') updateOfficerDepartment('Highways Department');

    const desgField = document.getElementById('field-designation');

    if (desgField) setProfileFieldValue('field-designation', 'Assistant Engineer');



    // Figma capture: control splash/login/tabs/details via query params

    if (location.hash.includes('figmacapture')) {

        const params = new URLSearchParams(location.search);
        // Also read capture-hash params (some launchers drop trailing query pairs)
        const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));
        function capParam(key) {
            return params.get(key) || hashParams.get(key);
        }

        const tab = capParam('tab');

        const detail = capParam('detail');

        const worksSub = capParam('worksSub');

        const screen = capParam('screen'); // splash | login

        const splash = document.getElementById('splash-screen');

        if (screen === 'splash') {

            if (splash) splash.style.display = 'flex';

            hideAllOtpLoginScreens();

        } else if (screen === 'login' || screen === 'mobile') {

            if (splash) splash.style.display = 'none';

            hideAllOtpLoginScreens();

            showMobileLoginScreen();

        } else if (screen === 'otp' || screen === 'otp-confirm') {

            if (splash) splash.style.display = 'none';

            hideAllOtpLoginScreens();

            showConfirmOtpScreen();

        } else {

            if (splash) splash.style.display = 'none';

            hideAllOtpLoginScreens();

        }



        setTimeout(() => {

            document.querySelectorAll('.detail-view.active').forEach(el => el.classList.remove('active'));

            if (tab && typeof switchTab === 'function') switchTab(tab);

            if (tab === 'works' && worksSub && typeof switchWorksSubTab === 'function') {

                switchWorksSubTab(worksSub);

            }

            if (detail === 'project' && typeof openProjectDetail === 'function') {

                // Always land on Works List first so back navigation feels correct
                if (typeof switchTab === 'function') switchTab('works');
                if (typeof switchWorksSubTab === 'function') switchWorksSubTab('list');

                const sub = params.get('projSub') || capParam('projSub') || 'details';
                openProjectDetail(1, sub);
                // Re-apply after paint so capture scripts / slow loads always see the correct tab
                if (typeof switchDetailSubTab === 'function') {
                    setTimeout(() => switchDetailSubTab(sub), 120);
                    setTimeout(() => switchDetailSubTab(sub), 500);
                }

            } else if (detail === 'bill' && typeof openBillDetail === 'function') {

                const billId = params.get('billId');

                const first = (typeof bills !== 'undefined' && bills[0]) ? bills[0].id : 1;

                openBillDetail(billId || first);

            } else if (detail === 'prepare' && typeof openPrepareBillForm === 'function') {

                openPrepareBillForm();

            } else if (detail === 'sor' && typeof openSorLookup === 'function') {

                openSorLookup(params.get('sorCategory') || 'all');

            } else if (detail === 'quality' && typeof openQualityReview === 'function') {

                openQualityReview();

            } else if (detail === 'hierarchy' && typeof openHierarchy === 'function') {

                openHierarchy();

            } else if (detail === 'mbook' && typeof openMBookDetail === 'function') {

                openMBookDetail(params.get('mbookCode') || '45C');

            } else if (detail === 'notifications' && typeof openNotifications === 'function') {

                openNotifications();

            } else if (detail === 'worksimport' && typeof openWorksImport === 'function') {

                openWorksImport();

            } else if (detail === 'contractors' && typeof openContractors === 'function') {

                openContractors();

            } else if (detail === 'contractor' && typeof openContractorDetail === 'function') {

                openContractorDetail(params.get('contractorId') || 1);

            } else if (detail === 'addcontractor' && typeof openAddContractor === 'function') {

                openAddContractor();

            } else if ((detail === 'reports' || (detail && detail.indexOf('reports-') === 0)) && typeof openReports === 'function') {

                const reportsNavParam = capParam('reportsNav') || 'home';
                // Prefer explicit param; also allow detail=reports-Works (survives launchers that drop extra query pairs)
                let reportsFilterParam = capParam('reportsFilter') || 'all';
                if ((!reportsFilterParam || reportsFilterParam === 'all') && detail && detail.indexOf('reports-') === 0) {
                    reportsFilterParam = decodeURIComponent(detail.slice('reports-'.length)) || 'all';
                }
                openReports(reportsNavParam, reportsFilterParam);
                // Re-apply after paint (same pattern as finance/mbook filters)
                if (reportsFilterParam && reportsFilterParam !== 'all' && typeof setReportsFilter === 'function') {
                    setTimeout(function () { setReportsFilter(reportsFilterParam); }, 80);
                }
                if (reportsNavParam && reportsNavParam !== 'home' && typeof setReportsNav === 'function') {
                    setTimeout(function () { setReportsNav(reportsNavParam); }, 100);
                }

            } else if (detail === 'createreport' && typeof openCreateReport === 'function') {

                openCreateReport();

            } else if (detail === 'reportdetail' && typeof openReportDetail === 'function') {

                openReportDetail(params.get('reportId') || 'r1');

            } else if (detail === 'help' && typeof openHelpSupport === 'function') {

                openHelpSupport();

            } else if (detail === 'faqs' && typeof openFaqs === 'function') {

                openFaqs();

            } else if (detail === 'issue' && typeof openReportIssue === 'function') {

                openReportIssue();

            } else if (detail === 'terms' && typeof openTerms === 'function') {

                openTerms();

            } else if (detail === 'privacy' && typeof openPrivacy === 'function') {

                openPrivacy();

            } else if (detail === 'org-profile' && typeof openAdminScreen === 'function') {

                openAdminScreen('org-profile');

            } else if (detail === 'hierarchylevels' && typeof openAdminScreen === 'function') {

                openAdminScreen('hierarchy');

            } else if (detail === 'org-units' && typeof openAdminScreen === 'function') {

                openAdminScreen('org-units');

            } else if (detail === 'users' && typeof openAdminScreen === 'function') {

                openAdminScreen('users');

            } else if (detail === 'roles' && typeof openAdminScreen === 'function') {

                openAdminScreen('roles');

            } else if (detail === 'userdetail' && typeof showAdminUserDetail === 'function') {

                showAdminUserDetail(params.get('username') || 'south.ae');

            } else if (detail === 'addzone' && typeof openAdminAddForm === 'function') {

                if (typeof openAdminScreen === 'function') openAdminScreen('hierarchy');
                openAdminAddForm('zone');

            } else if (detail === 'addunit' && typeof openAdminAddForm === 'function') {

                if (typeof openAdminScreen === 'function') openAdminScreen('org-units');
                openAdminAddForm('unit');

            } else if (detail === 'adduser' && typeof openAdminAddForm === 'function') {

                if (typeof openAdminScreen === 'function') openAdminScreen('users');
                openAdminAddForm('user');

            } else if (detail === 'district' && typeof openDistrictDetails === 'function') {

                const distId = params.get('districtId') || 'Tirunelveli';
                const distData = (typeof TN_DISTRICT_DATA !== 'undefined' && TN_DISTRICT_DATA[distId])
                    ? TN_DISTRICT_DATA[distId]
                    : { id: distId, name: distId, status: 'on_track', works: 8, contracts: 2, budget: '₹3.40 Cr', progress: 75 };
                openDistrictDetails(distData);

            } else if (detail === 'profileedit' && typeof openEditProfile === 'function') {

                openEditProfile();

            } else if (detail === 'mbookscan' && typeof openMBookScan === 'function') {

                if (typeof openProjectDetail === 'function') openProjectDetail(1);
                openMBookScan();

            } else if (detail === 'settingslanguage' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('language');

            } else if (detail === 'settingstheme' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('theme');

            } else if (detail === 'settingslanding' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('landing');

            } else if (detail === 'settingsidcard' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('idcard');

            } else if (detail === 'settingsdocuments' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('documents');

            } else if (detail === 'settingspassword' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('password');

            } else if (detail === 'settingslogout' && typeof openSettingsSubPage === 'function') {

                if (typeof openSettingsScreen === 'function') openSettingsScreen();
                openSettingsSubPage('logout');

            }

            if (tab === 'settings' && typeof openSettingsScreen === 'function') {

                openSettingsScreen();

            }

            if (params.get('mbookNew') === '1' && typeof toggleMBookNewForm === 'function') {

                if (typeof switchTab === 'function') switchTab('mbook');

                setTimeout(() => toggleMBookNewForm(true), 60);

            }

            const mbookFilter = params.get('mbookFilter');

            if (mbookFilter && typeof setMBookFilter === 'function') {

                if (typeof switchTab === 'function') switchTab('mbook');

                setTimeout(() => setMBookFilter(mbookFilter), 80);

            }

            const financeFilter = params.get('financeFilter');

            if (financeFilter && typeof filterFinanceBills === 'function') {

                if (typeof switchTab === 'function') switchTab('finance');

                setTimeout(() => filterFinanceBills(financeFilter), 80);

            }

            const district = params.get('district') || capParam('district');
            if (district && typeof selectTnDistrict === 'function') {
                if (typeof switchTab === 'function') switchTab('home');
                // Map SVG loads async — retry until ready
                let tries = 0;
                const pickDistrict = function () {
                    tries += 1;
                    if (typeof tnMapReady !== 'undefined' && tnMapReady) {
                        selectTnDistrict(district);
                        return;
                    }
                    if (tries < 40) setTimeout(pickDistrict, 150);
                };
                setTimeout(pickDistrict, 200);
            }

            const sheet = params.get('sheet');

            if (sheet && typeof openSheet === 'function') {

                openSheet(sheet.indexOf('sheet-') === 0 ? sheet : ('sheet-' + sheet));

            }



            // Expand device to full content height so Figma capture includes below-the-fold

            if (params.get('fullscroll') === '1') {

                setTimeout(() => {

                    const app = document.querySelector('.app-screen');

                    const body = document.querySelector('.app-body');

                    const nav = document.querySelector('.bottom-nav');

                    const activeDetail = document.querySelector('.detail-view.active');

                    if (body) {

                        body.style.overflow = 'visible';

                        body.style.flex = 'none';

                        body.style.height = 'auto';

                    }

                    if (nav) nav.style.position = 'relative';

                    if (activeDetail) {

                        activeDetail.style.position = 'relative';

                        activeDetail.style.height = 'auto';

                        activeDetail.style.minHeight = '844px';

                        activeDetail.style.overflow = 'visible';

                        const detailBody = activeDetail.querySelector('.detail-body, .app-body, .detail-content, .bill-detail-body');

                        if (detailBody) {

                            detailBody.style.overflow = 'visible';

                            detailBody.style.height = 'auto';

                        }

                    }

                    if (app) {

                        app.style.height = 'auto';

                        app.style.minHeight = '844px';

                        app.style.overflow = 'visible';

                        // Force layout then lock measured full height

                        const h = Math.max(app.scrollHeight, app.offsetHeight, 844);

                        app.style.height = h + 'px';

                    }

                }, 120);

            }

        }, 80);

    } else {

        // Fade out splash screen and reveal login screen

        setTimeout(() => {

            const splash = document.getElementById('splash-screen');

            if (splash) {

                splash.classList.add('fade-out');

            }

            showMobileLoginScreen();

        }, 2200);

    }



    // Renders

    renderWorksList();

    renderMBookProjects();

    renderFinanceBills();

    renderTicketsList();

    renderApprovalsSheet();

    updateDashboardStats();

});



// Update Status Time

function updateTime() {

    const now = new Date();

    let hours = now.getHours();

    let minutes = now.getMinutes();

    hours = hours < 10 ? '0' + hours : hours;

    minutes = minutes < 10 ? '0' + minutes : minutes;

    statusTimeEl.textContent = `${hours}:${minutes}`;

}



// Router for Tabs

function switchTab(tabName) {

    currentTab = tabName;

    

    // Hide all screens

    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));

    

    // Show active screen

    const activeScreenId = tabName === 'home' ? 'screen-home' : `screen-${tabName}`;

    const activeScreen = document.getElementById(activeScreenId);

    if (activeScreen) activeScreen.classList.add('active');

    // Leave New M Book entry page when navigating away from M-Book
    if (tabName !== 'mbook') {
        const form = document.getElementById('mbook-new-form');
        if (form && !form.hidden) toggleMBookNewForm(false);
    }

    closeProjectDetail();

    closeBillDetail();

    closePrepareBillForm();

    closeSorLookup();

    closeQualityReview();

    closeHierarchy();

    if (typeof closeNotifications === 'function') closeNotifications();

    closeAllSheets();

    syncNavActiveState();

}



// Sync Navigation active visual indicators

function syncNavActiveState() {

    // Mobile bottom nav

    document.querySelectorAll('.bottom-nav .nav-item').forEach(el => el.classList.remove('active'));

    const mobileBtnId = currentTab === 'home' ? 'nav-home' : `nav-${currentTab}`;

    const mobileBtn = document.getElementById(mobileBtnId);

    if (mobileBtn) mobileBtn.classList.add('active');

}



// Works Tab subtab toggle

function switchWorksSubTab(subTabName) {

    document.querySelectorAll('.works-tab-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById('works-sub-dash').style.display = 'none';

    document.getElementById('works-sub-list').style.display = 'none';



    if (subTabName === 'dash') {

        document.getElementById('works-tab-btn-dash').classList.add('active');

        document.getElementById('works-sub-dash').style.display = 'block';

    } else {

        document.getElementById('works-tab-btn-list').classList.add('active');

        document.getElementById('works-sub-list').style.display = 'block';

        renderWorksList();

    }

    currentWorksSubTab = subTabName;

}

function openWorksImport() {
    var view = document.getElementById('works-import-view');
    if (!view) return;
    worksImportSelectedFile = null;
    var nameEl = document.getElementById('works-import-file-name');
    var fileInput = document.getElementById('works-import-file');
    if (nameEl) {
        nameEl.hidden = true;
        nameEl.textContent = '';
    }
    if (fileInput) fileInput.value = '';
    setWorksImportStep(1);
    view.classList.add('active');
}

function closeWorksImport() {
    var view = document.getElementById('works-import-view');
    if (view) view.classList.remove('active');
    worksImportStep = 1;
    worksImportSelectedFile = null;
}

var worksImportStep = 1;
var worksImportSelectedFile = null;

var WORKS_IMPORT_FIELDS = [
    { label: 'Work name', value: 'Formation of approach road to M/s. Thamara Estate… SIPCOT Oragadam', source: 'Page 1 · Block A', status: 'ok' },
    { label: 'Agreement no.', value: 'AGR-20260721-0001', source: 'Page 1 · Cell B4', status: 'ok' },
    { label: 'Department', value: 'Town Panchayat', source: 'Page 1 · Cell B6', status: 'ok' },
    { label: 'Contractor', value: 'Sri Vigneshwara Infra', source: 'Page 1 · Cell B8', status: 'ok' },
    { label: 'Contract value', value: '₹92,37,120.24', source: 'Page 1 · Cell D12', status: 'ok' },
    { label: 'Start date', value: '21/07/2026', source: 'Page 1 · Cell B10', status: 'ok' },
    { label: 'Contract type', value: 'Works', source: 'Page 1 · Cell B11', status: 'ok' },
    { label: 'Target end', value: '—', source: 'Not found', status: 'warn' }
];

function setWorksImportStep(step) {
    worksImportStep = step;
    var titles = {
        1: 'Works — Select File',
        2: 'Works — Review Detection',
        3: 'Works — Preview'
    };
    var titleEl = document.getElementById('works-import-title');
    if (titleEl) titleEl.textContent = titles[step] || titles[1];

    for (var i = 1; i <= 3; i++) {
        var panel = document.getElementById('works-import-panel-' + i);
        if (panel) panel.hidden = i !== step;
    }

    document.querySelectorAll('#works-import-steps .works-import-step').forEach(function (el) {
        var n = Number(el.getAttribute('data-step'));
        el.classList.toggle('active', n === step);
        el.classList.toggle('done', n < step);
        var num = el.querySelector('.works-import-step-num');
        if (num) num.textContent = n < step ? '✓' : String(n);
    });
    document.querySelectorAll('#works-import-steps .works-import-step-line').forEach(function (el) {
        var n = Number(el.getAttribute('data-line'));
        el.classList.toggle('done', n < step);
    });

    var nextBtn = document.getElementById('works-import-next');
    var secondaryBtn = document.getElementById('works-import-secondary');
    if (nextBtn) {
        if (step === 1) {
            nextBtn.textContent = 'Next';
            nextBtn.disabled = !worksImportSelectedFile;
        } else if (step === 2) {
            nextBtn.textContent = 'Next';
            nextBtn.disabled = false;
        } else {
            nextBtn.textContent = 'Import';
            nextBtn.disabled = false;
        }
    }
    if (secondaryBtn) {
        secondaryBtn.textContent = step === 1 ? 'Cancel' : 'Back';
    }

    if (step === 2) renderWorksImportDetection();
}

function renderWorksImportDetection() {
    var fileName = (worksImportSelectedFile && worksImportSelectedFile.name) || 'workbook.pdf';
    var isPdf = /\.pdf$/i.test(fileName);
    var fileEl = document.getElementById('works-import-detect-file');
    var metaEl = document.getElementById('works-import-detect-meta');
    if (fileEl) fileEl.textContent = fileName;
    if (metaEl) {
        metaEl.textContent = isPdf
            ? 'Scanned PDF · OCR applied · 96% confidence'
            : 'Workbook · Sheet detection · 98% confidence';
    }

    var ok = WORKS_IMPORT_FIELDS.filter(function (f) { return f.status === 'ok'; }).length;
    var warn = WORKS_IMPORT_FIELDS.length - ok;
    var fieldsEl = document.getElementById('works-import-stat-fields');
    var okEl = document.getElementById('works-import-stat-ok');
    var warnEl = document.getElementById('works-import-stat-warn');
    if (fieldsEl) fieldsEl.textContent = String(WORKS_IMPORT_FIELDS.length);
    if (okEl) okEl.textContent = String(ok);
    if (warnEl) warnEl.textContent = String(warn);

    var list = document.getElementById('works-import-detect-list');
    if (!list) return;
    list.innerHTML = WORKS_IMPORT_FIELDS.map(function (f) {
        return '<div class="works-import-detect-row">' +
            '<div class="works-import-detect-row-label">' + f.label + '</div>' +
            '<span class="works-import-detect-status ' + f.status + '">' + (f.status === 'ok' ? 'Matched' : 'Review') + '</span>' +
            '<div class="works-import-detect-row-value">' + f.value + '</div>' +
            '<div class="works-import-detect-row-source">Source: ' + f.source + '</div>' +
            '</div>';
    }).join('');
}

function worksImportNext() {
    if (worksImportStep === 1) {
        if (!worksImportSelectedFile) {
            showToast('works_import', 'Choose a file to continue', 'error');
            return;
        }
        setWorksImportStep(2);
        return;
    }
    if (worksImportStep === 2) {
        setWorksImportStep(3);
        return;
    }
    showToast('works_import_done', 'Work imported successfully', 'success');
    closeWorksImport();
}

function worksImportBack() {
    if (worksImportStep > 1) {
        setWorksImportStep(worksImportStep - 1);
        return;
    }
    closeWorksImport();
}

function worksImportSecondary() {
    if (worksImportStep === 1) {
        closeWorksImport();
        return;
    }
    setWorksImportStep(worksImportStep - 1);
}

function chooseWorksImportFile() {
    var fileInput = document.getElementById('works-import-file');
    if (fileInput) fileInput.click();
}

function onWorksImportFileSelected(input) {
    var file = input && input.files && input.files[0];
    var nameEl = document.getElementById('works-import-file-name');
    var nextBtn = document.getElementById('works-import-next');
    worksImportSelectedFile = file || null;
    if (!file) {
        if (nameEl) {
            nameEl.hidden = true;
            nameEl.textContent = '';
        }
        if (nextBtn && worksImportStep === 1) nextBtn.disabled = true;
        return;
    }
    if (nameEl) {
        nameEl.hidden = false;
        nameEl.textContent = file.name;
    }
    if (nextBtn && worksImportStep === 1) nextBtn.disabled = false;
    showToast('works_file', 'File selected: ' + file.name, 'success');
}



// Dashboard statistics

function updateDashboardStats() {

    document.getElementById('stat-active-proj-val').textContent = projects.length;

    document.getElementById('stat-bills-val').textContent = bills.length;

    document.getElementById('pending-contracts-count').textContent = pendingApprovals.length;

    

    // Set Works KPI value

    document.getElementById('kpi-total-contracts').textContent = pendingApprovals.length + 1;

}



// Toast Notifications

function showToast(id, text, type = 'success') {

    toastTextEl.textContent = text;

    if (type === 'success') {

        toastIconEl.textContent = 'check_circle';

        globalToastEl.style.borderLeft = '4px solid var(--success)';

    } else if (type === 'info') {

        toastIconEl.textContent = 'info';

        globalToastEl.style.borderLeft = '4px solid var(--info)';

    } else if (type === 'error') {

        toastIconEl.textContent = 'error';

        globalToastEl.style.borderLeft = '4px solid var(--error)';

    }

    

    globalToastEl.classList.add('active');

    setTimeout(() => {

        globalToastEl.classList.remove('active');

    }, 3000);

}



// Render Works List

function renderWorksList(query = '') {

    const container = document.getElementById('works-list-container');

    container.innerHTML = '';



    let filtered = projects;

    if (query) {

        filtered = filtered.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.contractor.toLowerCase().includes(query.toLowerCase()));

    }



    filtered.forEach(p => {

        const card = document.createElement('div');

        card.className = 'card works-list-card';

        card.setAttribute('role', 'button');

        card.setAttribute('tabindex', '0');

        card.setAttribute('aria-label', `Open ${p.name}`);

        card.style.cursor = 'pointer';

        card.style.userSelect = 'none';

        card.onclick = (e) => {

            e.preventDefault();

            openProjectDetail(p.id);

        };

        card.onkeydown = (e) => {

            if (e.key === 'Enter' || e.key === ' ') {

                e.preventDefault();

                openProjectDetail(p.id);

            }

        };

        card.innerHTML = `

            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">

                <h3 style="font-size: 14px; font-weight: 700; color: #1E293B; line-height: 1.3; max-width: 70%;">${p.name}</h3>

                <span class="chip ${p.status === 'on-track' ? 'chip-success' : 'chip-warning'}" style="font-size: 9px; padding: 2px 6px;">${p.status === 'on-track' ? 'On Track' : 'Delayed'}</span>

            </div>

            <p style="font-size: 11px; color: var(--secondary); font-weight: 500; margin-bottom: 8px;">Code: <strong>${p.code}</strong></p>

            <div style="font-size: 12px; color: var(--secondary); margin-bottom: 12px;">

                <span>Contractor: <strong>${p.contractor}</strong></span><br>

                <span>Value: <strong>${p.budget}</strong></span>

            </div>

            <div class="progress-container">

                <div class="progress-header" style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 4px;">

                    <span>Progress</span>

                    <span>${p.progress}%</span>

                </div>

                <div class="progress-bar-bg" style="height: 6px; background: #F1F5F9; border-radius: 3px; overflow: hidden;">

                    <div class="progress-bar-fill" style="width: ${p.progress}%; height: 100%; background: var(--primary); transition: var(--transition);"></div>

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}



function filterWorksList() {

    const query = document.getElementById('works-list-search').value;

    renderWorksList(query);

}



// Populate MBook select project

function renderMBookProjects() {

    const selectPage = document.getElementById('mbook-page-project');

    const selectEvidence = document.getElementById('evidence-select-project');

    const selectBill = document.getElementById('bill-select-project');



    selectPage.innerHTML = '';

    selectEvidence.innerHTML = '';

    selectBill.innerHTML = '';



    projects.forEach(p => {

        const opt = document.createElement('option');

        opt.value = p.id;

        opt.textContent = p.name;

        

        selectPage.appendChild(opt.cloneNode(true));

        selectEvidence.appendChild(opt.cloneNode(true));

        selectBill.appendChild(opt.cloneNode(true));

    });

}



// Submit Measurement / New M Book form

function submitMBookPageEntry() {
    const projId = document.getElementById('mbook-page-project')?.value;
    const unitSel = document.getElementById('mbook-page-unit');
    const unitLabel = unitSel?.selectedOptions?.[0]?.textContent || unitSel?.value || '';
    const total = document.getElementById('mbook-total-value')?.textContent || '0';
    const slip = document.getElementById('mbook-page-slip')?.value || '';
    const p = projects.find(proj => proj.id == projId);
    if (!p) {
        showToast('error', 'Select a work name', 'error');
        return;
    }
    const missingEvidence = getMissingMBookRequiredUploads();
    if (missingEvidence.length) {
        showToast('mbook_upload_req', 'Upload required Work Evidence: ' + missingEvidence.join(', '), 'error');
        return;
    }
    showToast('mbook_entry', `Submitted ${slip}: ${total} ${unitLabel} for ${p.name}.`, 'success');
    p.progress = Math.min(p.progress + 6, 100);
    renderWorksList();
    resetAllMBookUploads();
    toggleMBookNewForm(false);
}

function onMBookUploadSelected(input) {
    const slot = input && input.closest('.mbook-upload-slot');
    if (!slot) return;
    const file = input.files && input.files[0];
    const labelEl = slot.querySelector('.mbook-upload-label');
    const fileEl = slot.querySelector('.mbook-upload-file');
    const iconEl = slot.querySelector('.material-symbols-rounded');
    const labelText = (labelEl && labelEl.textContent) || 'File';

    if (!file) {
        clearMBookUploadSlot(slot, true);
        return;
    }

    slot.classList.add('has-file');
    if (iconEl) iconEl.textContent = 'check_circle';
    if (fileEl) {
        fileEl.hidden = false;
        fileEl.textContent = file.name;
    }
    if (!slot.querySelector('.mbook-upload-clear')) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'mbook-upload-clear';
        clearBtn.setAttribute('aria-label', 'Remove file');
        clearBtn.innerHTML = '<span class="material-symbols-rounded">close</span>';
        clearBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            clearMBookUploadSlot(slot);
        });
        slot.appendChild(clearBtn);
    }
    showToast('mbook_upload', labelText + ' uploaded', 'success');
}

function clearMBookUploadSlot(slot, silent) {
    if (!slot) return;
    const input = slot.querySelector('input[type="file"]');
    const fileEl = slot.querySelector('.mbook-upload-file');
    const iconEl = slot.querySelector('.material-symbols-rounded');
    const clearBtn = slot.querySelector('.mbook-upload-clear');
    if (input) input.value = '';
    slot.classList.remove('has-file');
    if (iconEl) iconEl.textContent = 'cloud_upload';
    if (fileEl) {
        fileEl.hidden = true;
        fileEl.textContent = '';
    }
    if (clearBtn) clearBtn.remove();
    if (!silent) {
        const labelEl = slot.querySelector('.mbook-upload-label');
        showToast('mbook_upload_clear', ((labelEl && labelEl.textContent) || 'File') + ' removed', 'info');
    }
}

function resetAllMBookUploads() {
    document.querySelectorAll('.mbook-upload-slot').forEach(function (slot) {
        clearMBookUploadSlot(slot, true);
    });
}

function getMissingMBookRequiredUploads() {
    const missing = [];
    document.querySelectorAll('.mbook-upload-slot.mbook-upload-required').forEach(function (slot) {
        if (!slot.classList.contains('has-file')) {
            const labelEl = slot.querySelector('.mbook-upload-label');
            missing.push((labelEl && labelEl.textContent) || 'Required file');
        }
    });
    return missing;
}

function saveMBookDraft() {
    const total = document.getElementById('mbook-total-value')?.textContent || '0';
    const unitSel = document.getElementById('mbook-page-unit');
    const unitLabel = unitSel?.selectedOptions?.[0]?.textContent || '';
    showToast('mbook_draft', `Draft saved — Total ${total} ${unitLabel}`, 'info');
}

/* ===== Measurement Units catalog (drives M-Book New Entry unit field) ===== */

const measurementUnits = [
    { code: 'kg', label: 'Kg', status: 'active' },
    { code: 'tonne', label: 'MT', status: 'active' },
    { code: 'm', label: 'Running Meter (m)', status: 'active' },
    { code: 'nos', label: 'Nos', status: 'active' },
    { code: 'cum', label: 'm\u00b3', status: 'active' },
    { code: 'sqm', label: 'm\u00b2', status: 'active' }
];

const naturesOfWork = [
    { id: 'steel', name: 'Steel Works', unitCodes: ['kg', 'tonne', 'm', 'nos'], defaultUnit: 'kg' },
    { id: 'brick', name: 'Brick Work', unitCodes: ['nos', 'cum', 'sqm'], defaultUnit: 'cum' },
    { id: 'concrete', name: 'Concrete', unitCodes: ['cum'], defaultUnit: 'cum' },
    { id: 'road', name: 'Road Work', unitCodes: ['m', 'cum', 'sqm'], defaultUnit: 'sqm' },
    { id: 'painting', name: 'Painting', unitCodes: ['sqm'], defaultUnit: 'sqm' },
    { id: 'pipeline', name: 'Pipeline', unitCodes: ['m', 'nos'], defaultUnit: 'm' },
    { id: 'earthwork', name: 'Earth Work', unitCodes: ['cum', 'sqm'], defaultUnit: 'cum' }
];

const mbookBoqItems = [
    { id: '2.04', label: 'EARTH WORK EXCAVATION FOR CUTTING IN ALL SOILS', natureId: 'earthwork' },
    { id: '3.12', label: 'Providing and laying M30 concrete road slab', natureId: 'concrete' },
    { id: '4.02', label: 'Structural reinforcement steel bars (Fe 500D)', natureId: 'steel' },
    { id: '5.10', label: 'Brick masonry in CM 1:5 for drain walls', natureId: 'brick' },
    { id: '6.08', label: 'WBM / GSB road layer compaction', natureId: 'road' },
    { id: '7.03', label: 'Painting with two coats emulsion', natureId: 'painting' },
    { id: '8.01', label: 'DI pipeline laying and jointing', natureId: 'pipeline' }
];

let mbookMeasureRows = [];

function getUnitByCode(code) {
    return measurementUnits.find(u => u.code === code && u.status === 'active');
}

function getNatureById(id) {
    return naturesOfWork.find(n => n.id === id);
}

function populateMBookNatureSelect(selectedId) {
    const sel = document.getElementById('mbook-page-nature');
    if (!sel) return;
    sel.innerHTML = '<option value="">Unclassified \u2014 any unit</option>';
    naturesOfWork.forEach(n => {
        const opt = document.createElement('option');
        opt.value = n.id;
        opt.textContent = n.name;
        sel.appendChild(opt);
    });
    if (selectedId && naturesOfWork.some(n => n.id === selectedId)) {
        sel.value = selectedId;
    }
}

function populateMBookBoqItems() {
    const sel = document.getElementById('mbook-page-item');
    if (!sel) return;
    const current = sel.value;
    sel.innerHTML = '<option value="">Select particulars / BOQ item</option>';
    mbookBoqItems.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = item.label;
        sel.appendChild(opt);
    });
    if (current && mbookBoqItems.some(i => i.id === current)) {
        sel.value = current;
    } else if (mbookBoqItems[0]) {
        sel.value = mbookBoqItems[0].id;
    }
    populateMBookNatureSelect();
    onMBookItemChange();
    if (!mbookMeasureRows.length) {
        mbookMeasureRows = [createEmptyMeasureRow()];
        renderMBookMeasureRows();
    }
    const slip = document.getElementById('mbook-page-slip');
    if (slip && (!slip.value || slip.value === 'MB/2026-27/00')) {
        const n = String(Math.floor(Math.random() * 90) + 10);
        slip.value = `MB/2026-27/${n}`;
    }
}

function setMBookUnitOptions(nature, preferredCode) {
    const unitSel = document.getElementById('mbook-page-unit');
    const totalUnit = document.getElementById('mbook-total-unit');
    if (!unitSel) return;
    const codes = (nature && nature.unitCodes) ? nature.unitCodes : measurementUnits.map(u => u.code);
    const defaultCode = preferredCode || (nature && nature.defaultUnit) || codes[0];
    unitSel.innerHTML = '';
    codes.forEach(code => {
        const unit = getUnitByCode(code);
        if (!unit) return;
        const opt = document.createElement('option');
        opt.value = unit.code;
        opt.textContent = unit.label;
        unitSel.appendChild(opt);
    });
    if ([...unitSel.options].some(o => o.value === defaultCode)) {
        unitSel.value = defaultCode;
    } else if (unitSel.options.length) {
        unitSel.selectedIndex = 0;
    }
    if (totalUnit) {
        totalUnit.textContent = unitSel.selectedOptions?.[0]?.textContent || '';
    }
    recalcMBookRows();
}

function onMBookItemChange() {
    const itemSel = document.getElementById('mbook-page-item');
    const natureSel = document.getElementById('mbook-page-nature');
    if (!itemSel) return;
    const item = mbookBoqItems.find(i => i.id === itemSel.value);
    const nature = item ? getNatureById(item.natureId) : null;
    if (natureSel) {
        natureSel.value = nature ? nature.id : '';
    }
    setMBookUnitOptions(nature, nature ? nature.defaultUnit : null);
}

function onMBookNatureChange() {
    const natureSel = document.getElementById('mbook-page-nature');
    const nature = natureSel?.value ? getNatureById(natureSel.value) : null;
    setMBookUnitOptions(nature, nature ? nature.defaultUnit : null);
}

function createEmptyMeasureRow() {
    return { id: `r${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, n1: 1, n2: 1, n3: 1, l: 0, b: 0, d: 0 };
}

function addMBookMeasureRow() {
    mbookMeasureRows.push(createEmptyMeasureRow());
    renderMBookMeasureRows();
}

function removeMBookMeasureRow(id) {
    if (mbookMeasureRows.length <= 1) {
        mbookMeasureRows[0] = createEmptyMeasureRow();
    } else {
        mbookMeasureRows = mbookMeasureRows.filter(r => r.id !== id);
    }
    renderMBookMeasureRows();
}

function updateMBookMeasureField(id, field, value) {
    const row = mbookMeasureRows.find(r => r.id === id);
    if (!row) return;
    const num = parseFloat(value);
    row[field] = Number.isFinite(num) ? num : 0;
    recalcMBookRows();
    const contentEl = document.querySelector(`[data-row-content="${id}"]`);
    if (contentEl) contentEl.textContent = formatMBookContent(rowContent(row));
}

function rowContent(row) {
    return (row.n1 || 0) * (row.n2 || 0) * (row.n3 || 0) * (row.l || 0) * (row.b || 0) * (row.d || 0);
}

function formatMBookContent(n) {
    return (Number.isFinite(n) ? n : 0).toFixed(4);
}

function recalcMBookRows() {
    let total = 0;
    mbookMeasureRows.forEach(row => {
        total += rowContent(row);
        const contentEl = document.querySelector(`[data-row-content="${row.id}"]`);
        if (contentEl) contentEl.textContent = formatMBookContent(rowContent(row));
    });
    const totalEl = document.getElementById('mbook-total-value');
    const totalUnit = document.getElementById('mbook-total-unit');
    const unitSel = document.getElementById('mbook-page-unit');
    if (totalEl) totalEl.textContent = formatMBookContent(total);
    if (totalUnit && unitSel) {
        totalUnit.textContent = unitSel.selectedOptions?.[0]?.textContent || '';
    }
}

function renderMBookMeasureRows() {
    const host = document.getElementById('mbook-measure-rows');
    if (!host) return;
    host.innerHTML = mbookMeasureRows.map((row, idx) => `
        <div class="mbook-measure-row" data-row-id="${row.id}">
            <div class="mbook-measure-row-top">
                <span class="mbook-row-no">S. No. ${idx + 1}</span>
                <button type="button" class="mbook-row-remove" onclick="removeMBookMeasureRow('${row.id}')" aria-label="Remove row">
                    <span class="material-symbols-rounded">delete</span>
                </button>
            </div>
            <div class="mbook-row-grid">
                <label>N1<input type="number" step="any" value="${row.n1}" oninput="updateMBookMeasureField('${row.id}','n1',this.value)"></label>
                <label>N2<input type="number" step="any" value="${row.n2}" oninput="updateMBookMeasureField('${row.id}','n2',this.value)"></label>
                <label>N3<input type="number" step="any" value="${row.n3}" oninput="updateMBookMeasureField('${row.id}','n3',this.value)"></label>
                <label>L<input type="number" step="any" value="${row.l}" oninput="updateMBookMeasureField('${row.id}','l',this.value)"></label>
                <label>B<input type="number" step="any" value="${row.b}" oninput="updateMBookMeasureField('${row.id}','b',this.value)"></label>
                <label>D<input type="number" step="any" value="${row.d}" oninput="updateMBookMeasureField('${row.id}','d',this.value)"></label>
            </div>
            <div class="mbook-row-content">
                <span>Contents / Area</span>
                <strong data-row-content="${row.id}">${formatMBookContent(rowContent(row))}</strong>
            </div>
        </div>
    `).join('');
    recalcMBookRows();
}

function setMBookEntryMode(isEntry) {
    const toolbar = document.getElementById('mbook-list-toolbar');
    const filters = document.getElementById('mbook-list-filters');
    const list = document.getElementById('mbook-entries-list');
    const empty = document.getElementById('mbook-empty');

    [toolbar, filters, list, empty].forEach(el => {
        if (!el) return;
        el.classList.toggle('mbook-list-hidden', !!isEntry);
    });

    document.body.classList.toggle('mbook-entry-open', !!isEntry);
    document.querySelector('.device-container')?.classList.toggle('mbook-entry-open', !!isEntry);

    if (isEntry && typeof closeAllSheets === 'function') {
        closeAllSheets();
    }
}

function toggleMBookNewForm(forceOpen) {
    const form = document.getElementById('mbook-new-form');
    if (!form) return;

    const opening = typeof forceOpen === 'boolean' ? forceOpen : form.hidden;
    form.hidden = !opening;
    setMBookEntryMode(opening);

    if (opening) {
        populateMBookBoqItems();
        if (!mbookMeasureRows.length) {
            mbookMeasureRows = [createEmptyMeasureRow()];
            renderMBookMeasureRows();
        }
        resetAllMBookUploads();
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const body = document.querySelector('.app-body');
        if (body) body.scrollTop = 0;
    }
}

const mbookEntries = {
    '22A': {
        code: '22A',
        status: 'Approved',
        statusKey: 'approved',
        title: 'RCC Drainage Construction',
        project: 'Road Improvement Works Phase II',
        slip: 'MB/2026-27/22A',
        particulars: 'Providing and laying RCC drainage channels',
        nature: 'Concrete Work',
        unit: 'Rmt',
        quantity: '123 Rmt',
        area: '15129.00',
        date: '06/22/2026',
        engineer: 'Town Panchayat Administrator',
        remarks: 'Measurement verified at site. Drainage stretch completed as per drawing.',
        rows: [
            { n1: 1, n2: 1, n3: 1, l: 123, b: 1, d: 1, content: '123.0000' }
        ]
    },
    '45C': {
        code: '45C',
        status: 'Pending',
        statusKey: 'pending',
        title: 'Culvert Base Concreting',
        project: 'Western Bypass Link Road - Sec 4',
        slip: 'MB/2026-27/45C',
        particulars: 'M25 concrete for culvert base',
        nature: 'Concrete Work',
        unit: 'm³',
        quantity: '45.5 Cum',
        area: '240.50',
        date: '07/04/2026',
        engineer: 'Town Panchayat Administrator',
        remarks: 'Awaiting AE site inspection before approval.',
        rows: [
            { n1: 1, n2: 1, n3: 1, l: 12.5, b: 2.4, d: 1.52, content: '45.6000' }
        ]
    },
    '18B': {
        code: '18B',
        status: 'Submitted',
        statusKey: 'submitted',
        title: 'GSB Layer Compaction',
        project: 'Tambaram Highway Flyover Construction',
        slip: 'MB/2026-27/18B',
        particulars: 'Granular sub-base layer compaction',
        nature: 'Earth Work',
        unit: 'm³',
        quantity: '420 Cum',
        area: '3180.00',
        date: '07/12/2026',
        engineer: 'Town Panchayat Administrator',
        remarks: 'Submitted for SE review with compaction test reports.',
        rows: [
            { n1: 1, n2: 1, n3: 1, l: 200, b: 7, d: 0.3, content: '420.0000' }
        ]
    },
    '09D': {
        code: '09D',
        status: 'Rejected',
        statusKey: 'rejected',
        title: 'Embankment Fill Check',
        project: 'Bridge Rehabilitation over Adyar River',
        slip: 'MB/2026-27/09D',
        particulars: 'Embankment fill measurement check',
        nature: 'Earth Work',
        unit: 'm³',
        quantity: '88 Cum',
        area: '512.00',
        date: '07/01/2026',
        engineer: 'Town Panchayat Administrator',
        remarks: 'Rejected — density test below specification. Re-measure after rework.',
        rows: [
            { n1: 1, n2: 1, n3: 1, l: 32, b: 4, d: 0.69, content: '88.3200' }
        ]
    }
};

function openMBookDetail(code) {
    const entry = mbookEntries[code];
    if (!entry) {
        showToast('mbook_view', `Entry ${code} not found`, 'error');
        return;
    }

    const titleEl = document.getElementById('mbook-det-title');
    const codeEl = document.getElementById('mbook-det-code');
    const statusEl = document.getElementById('mbook-det-status');
    const body = document.getElementById('mbook-det-body');
    const view = document.getElementById('mbook-detail-view');
    if (!view || !body) return;

    if (titleEl) titleEl.textContent = entry.title;
    if (codeEl) codeEl.textContent = entry.code;
    if (statusEl) {
        statusEl.textContent = entry.status;
        statusEl.className = `mbook-det-status-chip mbook-det-status-${entry.statusKey}`;
    }

    const rowsHtml = (entry.rows || []).map((r, i) => `
        <div class="mbook-det-row">
            <div class="mbook-det-row-head">S. No. ${i + 1}</div>
            <div class="mbook-det-dims">
                <span><em>N1</em>${r.n1}</span>
                <span><em>N2</em>${r.n2}</span>
                <span><em>N3</em>${r.n3}</span>
                <span><em>L</em>${r.l}</span>
                <span><em>B</em>${r.b}</span>
                <span><em>D</em>${r.d}</span>
            </div>
            <div class="mbook-det-row-total">
                <span>Contents / Area</span>
                <strong>${r.content}</strong>
            </div>
        </div>
    `).join('');

    body.innerHTML = `
        <div class="mbook-det-card">
            <p class="mbook-det-project">${entry.project}</p>
            <div class="mbook-det-metrics">
                <div>
                    <span class="mbook-metric-label">QUANTITY</span>
                    <span class="mbook-metric-value">${entry.quantity}</span>
                </div>
                <div>
                    <span class="mbook-metric-label">AREA (M²)</span>
                    <span class="mbook-metric-value">${entry.area}</span>
                </div>
            </div>
            <div class="mbook-det-date">
                <span class="material-symbols-rounded">calendar_today</span>
                ${entry.date}
            </div>
        </div>

        <div class="mbook-det-card">
            <h4 class="mbook-det-section">Entry Details</h4>
            <dl class="mbook-det-fields">
                <div><dt>M Book Slip#</dt><dd>${entry.slip}</dd></div>
                <div><dt>Particulars</dt><dd>${entry.particulars}</dd></div>
                <div><dt>Nature of Work</dt><dd>${entry.nature}</dd></div>
                <div><dt>Unit</dt><dd>${entry.unit}</dd></div>
            </dl>
        </div>

        <div class="mbook-det-card">
            <h4 class="mbook-det-section">Measurement Rows</h4>
            ${rowsHtml}
        </div>

        <div class="mbook-det-card">
            <h4 class="mbook-det-section">Remarks</h4>
            <p class="mbook-det-remarks">${entry.remarks || '—'}</p>
            <p class="mbook-det-engineer">Engineer: ${entry.engineer}</p>
        </div>
    `;

    view.classList.add('active');
}

function closeMBookDetail() {
    const view = document.getElementById('mbook-detail-view');
    if (view) view.classList.remove('active');
}

function openMBookScan() {
    const view = document.getElementById('mbook-scan-view');
    if (!view) return;

    const proj = selectedProject || (projects && projects[0]) || null;
    const nameEl = document.getElementById('mbook-scan-proj-name');
    const codeEl = document.getElementById('mbook-scan-proj-code');
    if (nameEl) nameEl.textContent = proj ? proj.name : 'Current work';
    if (codeEl) codeEl.textContent = proj ? proj.code : 'Document capture';

    retakeMBookScan();
    view.classList.add('active');
}

function closeMBookScan() {
    const view = document.getElementById('mbook-scan-view');
    if (!view) return;
    view.classList.remove('active', 'is-preview');
}

function captureMBookScan() {
    const view = document.getElementById('mbook-scan-view');
    const status = document.getElementById('mbook-scan-status');
    if (view) view.classList.add('is-preview');
    if (status) status.textContent = 'Preview';
}

function retakeMBookScan() {
    const view = document.getElementById('mbook-scan-view');
    const status = document.getElementById('mbook-scan-status');
    if (view) view.classList.remove('is-preview');
    if (status) status.textContent = 'Ready';
}

function useMBookScan() {
    closeMBookScan();
    showToast('mbook_scan_ok', 'M-Book scan attached. OCR will extract measurements.', 'success');
}



let currentMBookFilter = 'all';



function setMBookFilter(filter) {

    currentMBookFilter = filter || 'all';

    document.querySelectorAll('.mbook-filter').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.filter === currentMBookFilter);

    });

    filterMBookEntries();

}



function filterMBookEntries() {

    const q = (document.getElementById('mbook-search-input')?.value || '').trim().toLowerCase();

    const cards = document.querySelectorAll('.mbook-entry-card');

    let visible = 0;

    cards.forEach(card => {

        const status = card.dataset.status || '';

        const hay = (card.dataset.search || card.textContent || '').toLowerCase();

        const statusOk = currentMBookFilter === 'all' || status === currentMBookFilter;

        const searchOk = !q || hay.includes(q);

        const show = statusOk && searchOk;

        card.hidden = !show;

        if (show) visible += 1;

    });

    const empty = document.getElementById('mbook-empty');

    if (empty) empty.hidden = visible > 0;

}



// Render Bills Ledger in Finance Page

let currentFinanceFilter = 'all';



function parseBillDate(dateStr) {

    if (!dateStr) return new Date(0);

    let str = dateStr.trim();

    if (str.includes('Today') || str.toLowerCase().includes('today')) {

        return new Date();

    }

    // E.g. "22 Jul 2026" or "18 Jul 2026"

    return new Date(str);

}



function renderSmallStamp(text, color = '#10B981') {

    return `

    <div class="perforated-stamp" style="font-size: 7px; font-weight: 800; padding: 2px 4px; border-width: 1px; color: ${color}; border-color: ${color}; transform: rotate(-5deg); margin-left: 6px; box-shadow: none; vertical-align: middle; display: inline-flex; align-items: center; justify-content: center; height: 12px; line-height: 1; border-style: dashed; background: #FFF;">

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; top: -1.5px; left: 3px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; top: -1.5px; left: 8px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; top: -1.5px; left: 13px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; bottom: -1.5px; left: 3px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; bottom: -1.5px; left: 8px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; bottom: -1.5px; left: 13px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; left: -1.5px; top: 3px; background-color: #F8FAFC;"></div>

        <div class="stamp-hole" style="width: 2.5px; height: 2.5px; right: -1.5px; top: 3px; background-color: #F8FAFC;"></div>

        ${text}

    </div>`;

}



function renderFinanceBills() {

    const container = document.getElementById('finance-bills-list');

    if (!container) return;

    container.innerHTML = '';



    let filtered = bills;

    if (currentFinanceFilter !== 'all') {

        filtered = bills.filter(b => b.status.toLowerCase() === currentFinanceFilter.toLowerCase());

    }



    filtered.sort((a, b) => parseBillDate(b.date) - parseBillDate(a.date));



    let totalValCount = 0;

    let pendingCount = 0;

    filtered.forEach(b => {

        let val = parseFloat(b.amount.replace(/[^0-9.]/g, ''));

        if (!isNaN(val)) {

            if (b.amount.includes('Crore') || b.amount.includes('Cr')) {

                totalValCount += val * 10000000;

            } else {

                totalValCount += val;

            }

        }

        if (b.status === 'Pending' || b.status === 'Submitted') {

            pendingCount++;

        }

    });



    const valueEl = document.getElementById('fin-summary-value');

    const countEl = document.getElementById('fin-summary-count');

    const pendingEl = document.getElementById('fin-summary-pending');

    if (valueEl) valueEl.textContent = '₹ ' + (totalValCount / 10000000).toFixed(1) + ' Cr';

    if (countEl) countEl.textContent = filtered.length;

    if (pendingEl) pendingEl.textContent = pendingCount;



    const statusAccent = {

        Pending: 'pending',

        Submitted: 'submitted',

        Approved: 'approved',

        Rejected: 'rejected'

    };



    filtered.forEach(b => {

        const card = document.createElement('div');

        const accent = statusAccent[b.status] || 'pending';

        card.className = `finance-bill-card finance-bill-card--${accent}`;

        card.onclick = () => openBillDetail(b.id);



        const label = b.status === 'Approved' ? 'Disbursed' : b.status;



        card.innerHTML = `

            <div class="finance-bill-card-body">

                <div class="finance-bill-card-row">

                    <h4 class="bill-card-number finance-bill-id">${b.billNumber}</h4>

                    <span class="finance-bill-status finance-bill-status--${accent}">${label}</span>

                </div>

                <p class="finance-bill-project">${b.project}</p>

                <div class="finance-bill-card-row finance-bill-card-footer">

                    <div class="finance-bill-date">

                        <span class="material-symbols-rounded">calendar_today</span>

                        <span>${b.date}</span>

                    </div>

                    <div class="space-grotesk-num finance-bill-amount">${b.amount}</div>

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}



function filterFinanceBills(filterName) {

    currentFinanceFilter = filterName;

    

    // Toggle active tab buttons

    document.querySelectorAll('[id^="finance-tab-"]').forEach(btn => btn.classList.remove('active'));

    document.getElementById(`finance-tab-${filterName}`).classList.add('active');

    

    renderFinanceBills();

}



// Slide-out Bill Payment Detail Panel

function openBillDetail(id) {

    const b = bills.find(bill => bill.id == id);

    if (!b) return;



    // Display the full, untruncated project name in header (Requirement 5)

    document.getElementById('det-bill-num-header').textContent = b.project;

    document.getElementById('det-bill-sub-num').textContent = b.billNumber;

    

    const badge = document.getElementById('det-bill-status-badge');

    badge.textContent = b.status === 'Approved' ? 'Disbursed' : b.status;

    

    let badgeStyle = 'background: #FFFBEB; color: #D97706;'; // pending/warning

    if (b.status === 'Approved') badgeStyle = 'background: #ECFDF5; color: #059669;';

    else if (b.status === 'Rejected') badgeStyle = 'background: #FEF2F2; color: #DC2626;';

    else if (b.status === 'Submitted') badgeStyle = 'background: #EFF6FF; color: #2563EB;';

    

    badge.style = `padding: 2px 8px; font-size: 10px; border: none; ${badgeStyle}`;



    let isApproved = b.status === 'Approved';

    let isSubmitted = b.status === 'Submitted';

    let isPending = b.status === 'Pending';

    let isRejected = b.status === 'Rejected';



    let stampHtml = '';

    if (isApproved) {

        stampHtml = `

        <div class="perforated-stamp" style="position: absolute; right: 12px; top: 18px; transform: rotate(-12deg); z-index: 10; color: #059669; border-color: #059669;">

            <div class="stamp-hole" style="top: -3.5px; left: 10px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 25px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 40px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 55px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 10px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 25px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 40px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 55px;"></div>

            <div class="stamp-hole" style="left: -3.5px; top: 8px;"></div>

            <div class="stamp-hole" style="left: -3.5px; top: 20px;"></div>

            <div class="stamp-hole" style="right: -3.5px; top: 8px;"></div>

            <div class="stamp-hole" style="right: -3.5px; top: 20px;"></div>

            PAID & AUDITED

        </div>`;

    } else if (isRejected) {

        stampHtml = `

        <div class="perforated-stamp" style="position: absolute; right: 12px; top: 18px; transform: rotate(-12deg); z-index: 10; color: #DC2626; border-color: #DC2626;">

            <div class="stamp-hole" style="top: -3.5px; left: 10px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 25px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 40px;"></div>

            <div class="stamp-hole" style="top: -3.5px; left: 55px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 10px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 25px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 40px;"></div>

            <div class="stamp-hole" style="bottom: -3.5px; left: 55px;"></div>

            <div class="stamp-hole" style="left: -3.5px; top: 8px;"></div>

            <div class="stamp-hole" style="left: -3.5px; top: 20px;"></div>

            <div class="stamp-hole" style="right: -3.5px; top: 8px;"></div>

            <div class="stamp-hole" style="right: -3.5px; top: 20px;"></div>

            REJECTED

        </div>`;

    }



    const bodyContainer = document.getElementById('det-bill-body');

    bodyContainer.innerHTML = `

        <!-- Receipt hero -->

        <div class="bill-detail-hero">

            <span class="bill-detail-hero-label">Net Payable</span>

            <span class="bill-detail-hero-amount space-grotesk-num payable-amount">${b.netPayable}</span>

            <span class="bill-detail-hero-sub">${b.contractValue} contract · ${b.date}</span>

            ${stampHtml}

        </div>



        <!-- Action Buttons -->

        <div class="bill-detail-actions">

            <button class="btn btn-outline" onclick="showToast('print', 'Printing RA bill voucher...', 'info')">

                <span class="material-symbols-rounded">print</span> Print Voucher

            </button>

            <button class="btn btn-outline" onclick="showToast('receipt', 'Receipt download scheduled...', 'success')">

                <span class="material-symbols-rounded">download</span> Download

            </button>

        </div>



        <!-- Transaction details summary card -->

        <div class="card bill-detail-meta-card">

            <div class="bill-detail-meta-grid">

                <div>

                    <span class="bill-meta-label">Transaction ID</span>

                    <strong>${isApproved ? 'TN-PWD-2026-9948-CE' : 'Pending Settlement'}</strong>

                </div>

                <div>

                    <span class="bill-meta-label">Payment Date</span>

                    <strong>${isApproved ? b.date + ', 09:12' : 'Awaiting Treasury'}</strong>

                </div>

            </div>

            <div class="bill-detail-info-banner">

                <span class="material-symbols-rounded">info</span>

                Payment processed via IFHRMS Integration

            </div>

        </div>



        <!-- Stat Cards -->

        <div class="bill-detail-stats">

            <div class="card bill-stat-card">

                <span class="bill-meta-label">Contract Value</span>

                <span class="space-grotesk-num bill-stat-value">${b.contractValue}</span>

                <span class="bill-stat-sub">Total project value</span>

            </div>

            <div class="card bill-stat-card">

                <span class="bill-meta-label">Bill Amount</span>

                <span class="space-grotesk-num bill-stat-value">${b.amount}</span>

                <span class="bill-stat-sub" style="color: var(--success); font-weight: 600;">Linked to M-Book</span>

            </div>

        </div>



        <!-- Statutory deductions -->

        <div class="payable-breakdown-card">

            <span class="payable-label">Statutory Deductions</span>

            <div class="payable-deductions">

                <div class="payable-deductions-row">

                    <span>Retention (5%)</span>

                    <span class="space-grotesk-num">${b.retention}</span>

                </div>

                <div class="payable-deductions-row">

                    <span>Security Deposit (2%)</span>

                    <span class="space-grotesk-num">${b.securityDeposit}</span>

                </div>

                <div class="payable-deductions-row">

                    <span>Other Recoveries</span>

                    <span class="space-grotesk-num">${b.otherRecoveries}</span>

                </div>

                <div class="payable-deductions-total">

                    <span>TOTAL DEDUCTIONS</span>

                    <span class="space-grotesk-num">- ${b.totalDeductions}</span>

                </div>

            </div>

        </div>



        <!-- Beneficiary Details -->

        <div class="card bill-detail-section-card">

            <h4 class="bill-detail-section-title">

                <span class="material-symbols-rounded">account_balance</span>

                Beneficiary & Bank Details

            </h4>

            <div class="bill-beneficiary-fields">

                <div>

                    <span class="bill-meta-label">Account Holder Name</span>

                    <strong style="color: #0F172A;">${b.contractor}</strong>

                </div>

                <div class="bill-beneficiary-grid">

                    <div>

                        <span class="bill-meta-label">Bank Name</span>

                        <strong style="color: #0F172A;">${b.bankName}</strong>

                    </div>

                    <div>

                        <span class="bill-meta-label">Account Number</span>

                        <strong style="color: #0F172A;">${b.accountNum}</strong>

                    </div>

                    <div>

                        <span class="bill-meta-label">National Settlement UTR</span>

                        <strong style="color: var(--primary); font-size: 9.5px;">${b.utrNumber}</strong>

                    </div>

                    <div>

                        <span class="bill-meta-label">IFSC Code</span>

                        <strong style="color: #0F172A;">${b.ifscCode}</strong>

                    </div>

                </div>

            </div>

        </div>



        <!-- Approval Workflow Timeline -->

        <div class="card bill-detail-section-card awf-card">

            <div class="awf-header">

                <div class="awf-header-text">

                    <h4 class="awf-title">Approval Workflow</h4>

                    <p class="awf-subtitle">Track the approval status and workflow</p>

                </div>

                <button type="button" class="awf-filter-btn" title="Filter" aria-label="Filter workflow">

                    <span class="material-symbols-rounded">instant_mix</span>

                </button>

            </div>

            <div class="awf-timeline">

                <div class="awf-step is-done">

                    <div class="awf-rail" aria-hidden="true"><span class="awf-dot"><span class="material-symbols-rounded">check</span></span></div>

                    <div class="awf-panel">

                        <div class="awf-panel-main">

                            <div class="awf-icon is-done"><span class="material-symbols-rounded">description</span></div>

                            <div class="awf-copy">

                                <div class="awf-row">

                                    <span class="awf-step-title">Prepare Running Bill</span>

                                    <span class="awf-pill is-done">DRAFTED</span>

                                </div>

                                <strong class="awf-person">JE Santhosh Kumar</strong>

                                <span class="awf-role">Junior Engineer (JE)</span>

                            </div>

                        </div>

                        <div class="awf-meta is-done">

                            <span class="material-symbols-rounded">calendar_month</span>

                            <span>${b.date || '20 Jul 2026, 10:30 AM'}</span>

                        </div>

                    </div>

                </div>

                <div class="awf-step ${isApproved || isSubmitted ? 'is-done' : 'is-active'}">

                    <div class="awf-rail" aria-hidden="true"><span class="awf-dot">${isApproved || isSubmitted ? '<span class="material-symbols-rounded">check</span>' : '<i></i>'}</span></div>

                    <div class="awf-panel">

                        <div class="awf-panel-main">

                            <div class="awf-icon ${isApproved || isSubmitted ? 'is-done' : 'is-active'}"><span class="material-symbols-rounded">${isApproved || isSubmitted ? 'verified_user' : 'verified_user'}</span></div>

                            <div class="awf-copy">

                                <div class="awf-row">

                                    <span class="awf-step-title">Checked by AE</span>

                                    ${isApproved || isSubmitted ? '<span class="awf-pill is-done">VERIFIED</span>' : '<span class="awf-pill is-pending"><span class="material-symbols-rounded">schedule</span>PENDING</span>'}

                                </div>

                                <strong class="awf-person">AE Ramesh Kumar</strong>

                                <span class="awf-role">Assistant Engineer (AE)</span>

                            </div>

                        </div>

                        <div class="awf-meta ${isApproved || isSubmitted ? 'is-done' : 'is-pending'}">

                            ${isApproved || isSubmitted
                                ? `<span class="material-symbols-rounded">calendar_month</span><span>${b.date || '20 Jul 2026, 11:15 AM'}</span>`
                                : `<span>Pending AE check</span><small>Awaiting action</small>`}

                        </div>

                    </div>

                </div>

                <div class="awf-step ${isApproved ? 'is-done' : isSubmitted ? 'is-active' : 'is-wait'}">

                    <div class="awf-rail" aria-hidden="true"><span class="awf-dot">${isApproved ? '<span class="material-symbols-rounded">check</span>' : isSubmitted ? '<i></i>' : ''}</span></div>

                    <div class="awf-panel">

                        <div class="awf-panel-main">

                            <div class="awf-icon ${isApproved ? 'is-done' : isSubmitted ? 'is-active' : 'is-wait'}"><span class="material-symbols-rounded">person</span></div>

                            <div class="awf-copy">

                                <div class="awf-row">

                                    <span class="awf-step-title">Verified by EE</span>

                                    ${isApproved
                                        ? '<span class="awf-pill is-done">APPROVED</span>'
                                        : isSubmitted
                                            ? '<span class="awf-pill is-pending"><span class="material-symbols-rounded">schedule</span>PENDING</span>'
                                            : '<span class="awf-pill is-wait"><span class="material-symbols-rounded">hourglass_empty</span>AWAITING</span>'}

                                </div>

                                <strong class="awf-person">EE M. Anbarasan</strong>

                                <span class="awf-role">Executive Engineer (EE)</span>

                            </div>

                        </div>

                        <div class="awf-meta ${isApproved ? 'is-done' : isSubmitted ? 'is-pending' : 'is-muted'}">

                            ${isApproved
                                ? `<span class="material-symbols-rounded">calendar_month</span><span>${b.date || '20 Jul 2026, 12:00 PM'}</span>`
                                : isSubmitted
                                    ? `<span>Pending EE signoff</span><small>Awaiting action</small>`
                                    : `<span>Waiting for previous approval</span>`}

                        </div>

                    </div>

                </div>

                <div class="awf-step ${isApproved ? 'is-done' : 'is-wait'}">

                    <div class="awf-rail" aria-hidden="true"><span class="awf-dot">${isApproved ? '<span class="material-symbols-rounded">check</span>' : ''}</span></div>

                    <div class="awf-panel">

                        <div class="awf-panel-main">

                            <div class="awf-icon ${isApproved ? 'is-done' : 'is-wait'}"><span class="material-symbols-rounded">calculate</span></div>

                            <div class="awf-copy">

                                <div class="awf-row">

                                    <span class="awf-step-title">Accounted by AO</span>

                                    ${isApproved
                                        ? '<span class="awf-pill is-done">PASSED</span>'
                                        : '<span class="awf-pill is-wait"><span class="material-symbols-rounded">hourglass_empty</span>AWAITING</span>'}

                                </div>

                                <strong class="awf-person">AO K. Srinivasan</strong>

                                <span class="awf-role">Accounts Officer (AO)</span>

                            </div>

                        </div>

                        <div class="awf-meta ${isApproved ? 'is-done' : 'is-muted'}">

                            ${isApproved
                                ? `<span class="material-symbols-rounded">calendar_month</span><span>${b.date || '20 Jul 2026, 01:20 PM'}</span>`
                                : `<span>Waiting for previous approval</span>`}

                        </div>

                    </div>

                </div>

                <div class="awf-step ${isApproved ? 'is-done' : 'is-wait'}">

                    <div class="awf-rail" aria-hidden="true"><span class="awf-dot">${isApproved ? '<span class="material-symbols-rounded">check</span>' : ''}</span></div>

                    <div class="awf-panel">

                        <div class="awf-panel-main">

                            <div class="awf-icon ${isApproved ? 'is-done' : 'is-wait'}"><span class="material-symbols-rounded">account_balance</span></div>

                            <div class="awf-copy">

                                <div class="awf-row">

                                    <span class="awf-step-title">Disbursed by Treasury</span>

                                    ${isApproved
                                        ? '<span class="awf-pill is-done">PAID</span>'
                                        : '<span class="awf-pill is-wait"><span class="material-symbols-rounded">hourglass_empty</span>AWAITING</span>'}

                                </div>

                                <strong class="awf-person">IFHRMS Gateway Dispatch</strong>

                                <span class="awf-role">Treasury Disbursement</span>

                            </div>

                        </div>

                        <div class="awf-meta ${isApproved ? 'is-done' : 'is-muted'}">

                            ${isApproved
                                ? `<span class="material-symbols-rounded">calendar_month</span><span>${b.date || '20 Jul 2026, 03:45 PM'}</span>`
                                : `<span>Waiting for previous approval</span>`}

                        </div>

                    </div>

                </div>

            </div>

            <div class="awf-note">

                <span class="material-symbols-rounded">info</span>

                <p>Once all approvals are completed, the bill will be automatically moved to disbursement.</p>

            </div>

        </div>

    `;



    document.getElementById('bill-detail-view').classList.add('active');

}



function closeBillDetail() {

    document.getElementById('bill-detail-view').classList.remove('active');

}



// Prepare Running Bill Form Logics

let prepProjects = [

    { id: 'p1', name: 'Tambaram Highway Flyover Construction' },

    { id: 'p2', name: 'Chennai Outer Ring Road Widening' }

];



let prepWorkItems = [

    { id: 'w1', projectId: 'p1', name: 'SS20-A Earthwork Excavation for Foundations' },

    { id: 'w2', projectId: 'p1', name: 'SS31-M30 Reinforcement Concrete Pillar Shafts' },

    { id: 'w3', projectId: 'p2', name: 'MORTH-305 Sub-grade Soil Compaction' }

];



let prepMBookSlips = [

    {

        slipNumber: 'MB-SLIP-4089-A',

        workItemId: 'w1',

        particulars: 'Excavation of hard soil for structural pier foundation (Tambaram Sec), depth 4.5m with conveyance.',

        estimatedValue: '₹ 4,85,000'

    },

    {

        slipNumber: 'MB-SLIP-4089-B',

        workItemId: 'w1',

        particulars: 'Additional foundation clearance under sub-strata (Tambaram Sec), depth 5.0m.',

        estimatedValue: '₹ 3,20,000'

    },

    {

        slipNumber: 'MB-SLIP-5012-A',

        workItemId: 'w2',

        particulars: 'Concrete pouring for Pier Shafts #12 to #16 (Tambaram Sec), standard M30 concrete mixes.',

        estimatedValue: '₹ 14,50,000'

    },

    {

        slipNumber: 'MB-SLIP-9902-C',

        workItemId: 'w3',

        particulars: 'Compacting sub-grade layers with 8% minimum CBR (ECR Stretch), standard rolling 3 passes.',

        estimatedValue: '₹ 8,90,000'

    }

];



function openPrepareBillForm() {

    document.getElementById('prepare-bill-view').classList.add('active');

    

    const projSelect = document.getElementById('prep-select-project');

    projSelect.innerHTML = '';

    prepProjects.forEach(p => {

        const opt = document.createElement('option');

        opt.value = p.id;

        opt.textContent = p.name;

        projSelect.appendChild(opt);

    });

    

    onPrepProjectChange();

}



function closePrepareBillForm() {

    document.getElementById('prepare-bill-view').classList.remove('active');

}



function onPrepProjectChange() {

    const projId = document.getElementById('prep-select-project').value;

    const workSelect = document.getElementById('prep-select-work');

    workSelect.innerHTML = '';

    

    const filteredWorks = prepWorkItems.filter(w => w.projectId === projId);

    filteredWorks.forEach(w => {

        const opt = document.createElement('option');

        opt.value = w.id;

        opt.textContent = w.name;

        workSelect.appendChild(opt);

    });

    

    onPrepWorkChange();

}



function onPrepWorkChange() {

    const workId = document.getElementById('prep-select-work').value;

    const mbookSelect = document.getElementById('prep-select-mbook');

    mbookSelect.innerHTML = '';

    

    const filteredMBooks = prepMBookSlips.filter(m => m.workItemId === workId);

    filteredMBooks.forEach(m => {

        const opt = document.createElement('option');

        opt.value = m.slipNumber;

        opt.textContent = m.slipNumber;

        mbookSelect.appendChild(opt);

    });

    

    onPrepMBookChange();

}



function onPrepMBookChange() {

    const slipNum = document.getElementById('prep-select-mbook').value;

    const particularsDiv = document.getElementById('prep-particulars');

    const estimatedDiv = document.getElementById('prep-estimated-val');

    

    const slip = prepMBookSlips.find(m => m.slipNumber === slipNum);

    if (slip) {

        particularsDiv.textContent = slip.particulars;

        estimatedDiv.textContent = slip.estimatedValue;

    } else {

        particularsDiv.textContent = 'No linked measurement found';

        estimatedDiv.textContent = '₹ 0.00';

    }

}



function submitRunningBillDraft() {

    const slipNum = document.getElementById('prep-select-mbook').value;

    const slip = prepMBookSlips.find(m => m.slipNumber === slipNum);

    if (!slip) {

        showToast('error', 'Select a valid M-Book measurement slip', 'error');

        return;

    }

    

    const nextId = (bills.length + 1).toString();

    const amountVal = parseFloat(slip.estimatedValue.replace(/[^0-9]/g, ''));

    

    const newBill = {

        id: nextId,

        billNumber: `RA/BILL/CHN/102${5 + bills.length}/FY24`,

        project: prepProjects.find(p => p.id === document.getElementById('prep-select-project').value).name,

        contractor: "Sri Vigneshwara Infra",

        amount: slip.estimatedValue,

        contractValue: "₹ 5.00 Crore",

        date: "23 Jul 2026",

        status: "Submitted",

        retention: "₹ " + (amountVal * 0.05).toLocaleString('en-IN'),

        securityDeposit: "₹ " + (amountVal * 0.02).toLocaleString('en-IN'),

        otherRecoveries: "₹ 10,000",

        totalDeductions: "₹ " + (amountVal * 0.07 + 10000).toLocaleString('en-IN'),

        netPayable: "₹ " + (amountVal * 0.93 - 10000).toLocaleString('en-IN'),

        bankName: "State Bank of India",

        accountNum: "•••• •••• 1025",

        ifscCode: "SBIN0000800",

        utrNumber: "Awaiting Settlement",

        particulars: slip.particulars

    };

    

    bills.unshift(newBill);

    renderFinanceBills();

    closePrepareBillForm();

    showToast('draft_success', `Generated running bill draft ${newBill.billNumber} successfully!`, 'success');

    

    // Auto-open details panel of the newly created bill

    openBillDetail(nextId);

}



// Slide-out Project Detail Panel

function openProjectDetail(id, initialTab) {

    selectedProject = projects.find(p => p.id === id);

    if (!selectedProject) return;



    // Set code and title in header

    const nameEl = document.getElementById('detail-proj-name');

    const codeEl = document.getElementById('detail-proj-code');

    if (nameEl) nameEl.textContent = selectedProject.name;

    if (codeEl) codeEl.textContent = selectedProject.code;



    // Show the slide-out first so a later optional DOM miss cannot block navigation

    const detailView = document.getElementById('project-detail-view');

    if (detailView) detailView.classList.add('active');



    // Open requested subtab (capture/deep-link) or default to Work Details

    switchDetailSubTab(initialTab || 'details');



    // Populate stat grid cards

    const cardValue = document.getElementById('detail-card-value');

    const cardProgress = document.getElementById('detail-card-progress');

    const cardDelay = document.getElementById('detail-card-delay');

    if (cardValue) cardValue.textContent = id === 1 ? '₹92.37 L' : selectedProject.budget;

    if (cardProgress) cardProgress.textContent = `${selectedProject.progress}%`;

    if (cardDelay) cardDelay.textContent = '0';



    // Populate contract properties block

    const propValue = document.getElementById('detail-prop-value');

    const propExecuted = document.getElementById('detail-prop-executed');

    const propContractor = document.getElementById('detail-prop-contractor');

    if (propValue) propValue.textContent = id === 1 ? '₹92,37,120.24' : selectedProject.budget;

    if (propExecuted) propExecuted.textContent = '₹0.00 (0%)';

    if (propContractor) propContractor.textContent = selectedProject.contractor;



    // Reset upload photo triggers (optional — cards may be absent in current markup)

    uploadedPhotos = { before: false, during: false };

    resetUploadCard('before', 'Before Work');

    resetUploadCard('during', 'During Execution');

    const aiCard = document.getElementById('ai-validation-card');

    if (aiCard) aiCard.style.display = 'none';

}



function closeProjectDetail() {

    document.getElementById('project-detail-view').classList.remove('active');

    selectedProject = null;

}



// Subtab switcher inside the detail panel

function switchDetailSubTab(tabName) {

    // Toggle active state on buttons (project detail tabs only)

    document.querySelectorAll('#project-detail-view .detail-tab-btn').forEach(btn => btn.classList.remove('active'));

    const targetBtn = document.getElementById(`detail-tab-btn-${tabName}`);

    if (targetBtn) {
        targetBtn.classList.add('active');
        // Keep the active tab fully visible (last tabs align to the end)
        const tabStrip = targetBtn.closest('.detail-sub-tabs');
        if (tabStrip) {
            const btnLeft = targetBtn.offsetLeft;
            const btnRight = btnLeft + targetBtn.offsetWidth;
            const maxScroll = Math.max(0, tabStrip.scrollWidth - tabStrip.clientWidth);
            const isLast = !targetBtn.nextElementSibling;
            let targetLeft;
            if (isLast) {
                targetLeft = maxScroll;
            } else {
                targetLeft = Math.max(0, btnLeft - (tabStrip.clientWidth - targetBtn.offsetWidth) / 2);
                targetLeft = Math.min(targetLeft, maxScroll);
            }
            // Ensure the full button is inside the viewport
            if (btnRight - targetLeft > tabStrip.clientWidth) {
                targetLeft = Math.min(maxScroll, btnRight - tabStrip.clientWidth + 6);
            }
            if (btnLeft < targetLeft) {
                targetLeft = Math.max(0, btnLeft - 6);
            }
            tabStrip.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
    }



    // Hide all subtab content sections

    document.getElementById('detail-content-details').style.display = 'none';

    document.getElementById('detail-content-schedule').style.display = 'none';

    const balancePane = document.getElementById('detail-content-balance');
    if (balancePane) balancePane.style.display = 'none';

    document.getElementById('detail-content-tests').style.display = 'none';

    document.getElementById('detail-content-mbook').style.display = 'none';



    // Show selected section

    const targetContent = document.getElementById(`detail-content-${tabName}`);

    if (targetContent) targetContent.style.display = 'block';

}



// Simulated Photo upload proof

function simulatePhotoUpload(type) {

    const card = document.getElementById(`upload-${type}`);

    card.innerHTML = `

        <span class="material-symbols-rounded skeleton" style="border-radius: 50%; width: 28px; height: 28px;"></span>

        <span style="font-size: 12px; font-weight: 600;">Capturing...</span>

    `;



    setTimeout(() => {

        card.className = 'upload-card has-image';

        card.innerHTML = `

            <img src="assets/construction_site.jpg" alt="Uploaded site photo">

            <button class="delete-btn" onclick="removePhoto('${type}', event)">

                <span class="material-symbols-rounded" style="font-size: 16px;">delete</span>

            </button>

        `;

        uploadedPhotos[type] = true;

        showToast('photo', `${type === 'before' ? 'Before' : 'During'} photo captured with GPS verification`, 'success');



        if (uploadedPhotos.before && uploadedPhotos.during) {

            runAIValidation();

        }

    }, 1200);

}



function removePhoto(type, e) {

    e.stopPropagation();

    uploadedPhotos[type] = false;

    resetUploadCard(type, type === 'before' ? 'Before Work' : 'During Execution');

    document.getElementById('ai-validation-card').style.display = 'none';

}



function resetUploadCard(type, label) {

    const card = document.getElementById(`upload-${type}`);

    if (!card) return;

    card.className = 'upload-card';

    card.innerHTML = `

        <span class="material-symbols-rounded">photo_camera</span>

        <span style="font-size: 12px; font-weight: 600;">${label}</span>

        <span style="font-size: 10px; color: var(--secondary);">Required</span>

    `;

}



// Run AI vision model

function runAIValidation() {

    const aiCard = document.getElementById('ai-validation-card');

    aiCard.style.display = 'block';

    aiCard.innerHTML = `

        <div class="ai-panel-header">

            <span class="material-symbols-rounded skeleton" style="border-radius: 50%; width: 24px; height: 24px;"></span>

            <div>

                <h4 style="font-size: 14px; font-weight: 700;">AI Vision inspecting construction alignment...</h4>

            </div>

        </div>

        <div style="height: 6px; background: rgba(255,255,255,0.15); border-radius: 3px; overflow: hidden; margin-top: 10px;">

            <div class="progress-bar-fill skeleton" style="width: 100%; height: 100%;"></div>

        </div>

    `;



    setTimeout(() => {

        aiCard.innerHTML = `

            <div class="ai-panel-header">

                <span class="material-symbols-rounded">psychology</span>

                <div>

                    <h4 style="font-size: 15px; font-weight: 700;">AI Vision Verification</h4>

                    <span style="font-size: 11px; opacity: 0.8;">Automated structural inspection</span>

                </div>

            </div>

            

            <div class="ai-score-container">

                <div class="ai-score-ring" style="--score: 92;">

                    <div class="ai-score-value">92%</div>

                </div>

                <div>

                    <div style="font-weight: 700; font-size: 14px;">Quality Score: Excellent</div>

                    <span style="font-size: 12px; opacity: 0.8;">Concrete alignment & reinforcement verified.</span>

                </div>

            </div>



            <div class="ai-findings-list">

                <div class="ai-finding-item">

                    <span class="material-symbols-rounded" style="color: #34d399;">check_circle</span>

                    <span>Elevation and grade lines match design blueprints</span>

                </div>

                <div class="ai-finding-item">

                    <span class="material-symbols-rounded" style="color: #34d399;">check_circle</span>

                    <span>GPS Metadata matches bridge chainage coordinates</span>

                </div>

            </div>



            <div style="display: flex; gap: 8px; margin-top: 16px;">

                <button class="btn btn-primary" style="background: var(--success); flex: 1; padding: 10px; font-size: 13px;" onclick="approveAIValidation()">Certify & Save</button>

                <button class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4); flex: 1; padding: 10px; font-size: 13px;" onclick="runAIValidation()">Rerun</button>

            </div>

        `;

    }, 1500);

}



function approveAIValidation() {

    showToast('ai_certify', 'Work certified in digital ledger book.', 'success');

    if (selectedProject) {

        selectedProject.progress = Math.min(selectedProject.progress + 5, 100);

        renderWorksList();

    }

    closeProjectDetail();

}



// Render ticket list

function renderTicketsList() {

    const container = document.getElementById('tickets-list-container');

    container.innerHTML = '';



    if (tickets.length === 0) {

        container.innerHTML = `

            <div style="text-align: center; color: var(--secondary); padding: 20px;">

                <p style="font-size: 13px; font-weight: 500;">No active engineering tickets.</p>

            </div>

        `;

        return;

    }



    tickets.forEach(t => {

        const item = document.createElement('div');

        item.className = 'card';

        item.style.marginBottom = '10px';

        item.innerHTML = `

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">

                <span class="chip ${t.priority === 'High' ? 'chip-error' : 'chip-warning'}" style="font-size: 10px; padding: 2px 6px;">${t.priority}</span>

                <span style="font-size: 10px; color: var(--secondary);">${t.date}</span>

            </div>

            <h4 style="font-size: 13px; font-weight: 700; color: #1E293B;">${t.category}</h4>

            <p style="font-size: 11.5px; color: #475569; margin: 4px 0 8px 0; line-height: 1.3;">${t.desc}</p>

            <div style="font-size: 11px; color: var(--secondary); border-top: 1px solid var(--border); padding-top: 6px; display: flex; justify-content: space-between;">

                <span>Proj: ${t.project}</span>

                <span style="color: var(--primary); font-weight: 700; cursor: pointer;" onclick="resolveTicket(${t.id})">Resolve</span>

            </div>

        `;

        container.appendChild(item);

    });

}



function resolveTicket(id) {

    tickets = tickets.filter(t => t.id !== id);

    renderTicketsList();

    showToast('ticket_resolve', 'Ticket marked resolved & closed', 'success');

}



function showRaiseIssueForm() {

    const form = document.getElementById('raise-issue-form');

    form.style.display = form.style.display === 'none' ? 'block' : 'none';

}



function submitNewIssue() {

    const category = document.getElementById('issue-category').value;

    const desc = document.getElementById('issue-desc').value;



    if (!desc.trim()) {

        showToast('err', 'Please enter description', 'error');

        return;

    }



    tickets.unshift({

        id: Date.now(),

        category: category,

        desc: desc,

        priority: "Medium",

        status: "open",

        project: "Tambaram Highway Flyover",

        date: "Today, Just now"

    });



    document.getElementById('issue-desc').value = '';

    document.getElementById('raise-issue-form').style.display = 'none';

    renderTicketsList();

    showToast('ticket_create', 'New engineering issue ticket created', 'success');

}



// Render approvals in sheet

function renderApprovalsSheet() {

    const container = document.getElementById('approvals-sheet-list');

    container.innerHTML = '';



    if (pendingApprovals.length === 0) {

        container.innerHTML = `

            <div style="text-align: center; color: var(--secondary); padding: 24px;">

                <span class="material-symbols-rounded" style="font-size: 32px; color: var(--success); margin-bottom: 6px;">verified</span>

                <p style="font-size: 12px; font-weight: 600;">All approvals completed!</p>

            </div>

        `;

        document.getElementById('pending-contracts-count').textContent = '0';

        return;

    }



    pendingApprovals.forEach(appr => {

        const item = document.createElement('div');

        item.className = 'card';

        item.style.marginBottom = '0';

        item.innerHTML = `

            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">

                <span style="font-size: 10px; font-weight: 700; color: var(--primary); text-transform: uppercase;">${appr.type}</span>

                <span class="chip chip-warning" style="font-size: 9px; padding: 2px 6px;">Pending Review</span>

            </div>

            <h4 style="font-size: 13.5px; font-weight: 700; color: #1E293B; margin-bottom: 4px;">${appr.project}</h4>

            <p style="font-size: 11px; color: var(--secondary); margin-bottom: 10px;">

                Contractor: <strong>${appr.contractor}</strong><br>

                Detail: <strong>${appr.detail}</strong>

            </p>

            <div style="display: flex; gap: 8px;">

                <button class="btn btn-primary" style="padding: 6px 12px; font-size: 12px; flex: 1;" onclick="approveContractSheet(${appr.id})">Approve</button>

                <button class="btn btn-outline" style="padding: 6px 12px; font-size: 12px; color: var(--error); flex: 1;" onclick="rejectContractSheet(${appr.id})">Reject</button>

            </div>

        `;

        container.appendChild(item);

    });



    document.getElementById('pending-contracts-count').textContent = pendingApprovals.length;

}



function approveContractSheet(id) {

    pendingApprovals = pendingApprovals.filter(a => a.id !== id);

    renderApprovalsSheet();

    updateDashboardStats();

    closeAllSheets();

    showToast('appr_ok', 'Contract signoff approved & signed digitally', 'success');

}



function rejectContractSheet(id) {

    pendingApprovals = pendingApprovals.filter(a => a.id !== id);

    renderApprovalsSheet();

    updateDashboardStats();

    closeAllSheets();

    showToast('appr_fail', 'Contract deed returned to clerk with queries', 'error');

}



// Bottom sheets triggers

function openSheet(id) {

    document.getElementById('sheet-overlay').classList.add('active');

    document.getElementById(id).classList.add('active');

}



function closeAllSheets() {

    document.getElementById('sheet-overlay').classList.remove('active');

    document.querySelectorAll('.bottom-sheet').forEach(el => el.classList.remove('active'));

}



// Quick action calls

function showGovOrders() { openSheet('sheet-gov-orders'); }

function showEvidenceUploadSheet() { openSheet('sheet-evidence-upload'); }

function showPrepareBillSheet() { openSheet('sheet-prepare-bill'); }

function showTicketsSheet() { openSheet('sheet-tickets'); }

function showApprovalsSheet() { openSheet('sheet-approvals'); }

function showHomeMoreSheet() { openSheet('sheet-home-more'); }

function goHomeMore(tabName) {
    closeAllSheets();
    if (typeof switchTab === 'function') switchTab(tabName);
}

function goHomeMoreAction(action) {
    closeAllSheets();
    if (action === 'sor' && typeof openSorLookup === 'function') {
        openSorLookup();
        return;
    }
    if (action === 'reports' && typeof openReports === 'function') {
        openReports();
        return;
    }
    if (action === 'approval' && typeof showApprovalsSheet === 'function') {
        showApprovalsSheet();
        return;
    }
    if (action === 'contractors' && typeof openContractors === 'function') {
        openContractors();
    }
}



function showDistrictDetails() {
    const d = selectedDistrictData || TN_DISTRICT_DATA.Tirunelveli || TN_DISTRICT_DATA.Chengalpattu;
    if (!d) {
        showToast('dist_details', 'Select a district first', 'info');
        return;
    }
    openDistrictDetails(d);
}

function openDistrictDetails(d) {
    const view = document.getElementById('district-detail-view');
    if (!view || !d) return;

    const statusLabel = d.status === 'delayed' ? 'Delayed' : (d.status === 'at_risk' ? 'At Risk' : 'On Track');
    const statusKey = d.status === 'delayed' ? 'delayed' : (d.status === 'at_risk' ? 'risk' : 'track');

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };

    setText('district-det-name', d.name);
    setText('district-det-heading', d.name);
    setText('district-det-code', 'District overview');
    setText('district-det-works', String(d.works));
    setText('district-det-contracts', String(d.contracts));
    setText('district-det-budget', d.budget);
    setText('district-det-progress', `${d.progress}%`);
    setText('district-det-progress-pct', `${d.progress}%`);

    const statusEl = document.getElementById('district-det-status');
    if (statusEl) {
        statusEl.textContent = statusLabel;
        statusEl.className = `district-det-status-chip district-det-status-${statusKey}`;
    }

    const fill = document.getElementById('district-det-progress-fill');
    if (fill) fill.style.width = `${Math.max(0, Math.min(100, Number(d.progress) || 0))}%`;

    const list = document.getElementById('district-det-works-list');
    if (list) {
        const needle = String(d.name || '').toLowerCase();
        let related = (projects || []).filter(p => {
            const hay = `${p.name || ''} ${p.division || ''} ${p.code || ''}`.toLowerCase();
            return needle && hay.includes(needle);
        });
        if (!related.length) {
            // Fallback sample rows so every district has a useful details page
            related = [
                {
                    id: `dist-${d.id}-1`,
                    name: `${d.name} Road Improvement Phase I`,
                    code: `TN-HW-${String(d.id).slice(0, 3).toUpperCase()}-01`,
                    status: d.status === 'delayed' ? 'delayed' : 'on-track',
                    progress: Math.max(20, Math.min(95, (d.progress || 70) - 5)),
                    budget: d.budget,
                    contractor: 'PWD Division'
                },
                {
                    id: `dist-${d.id}-2`,
                    name: `${d.name} Bridge & Culvert Works`,
                    code: `TN-HW-${String(d.id).slice(0, 3).toUpperCase()}-02`,
                    status: d.status === 'at_risk' ? 'delayed' : 'on-track',
                    progress: Math.max(15, Math.min(90, (d.progress || 70) - 12)),
                    budget: '₹1.20 Cr',
                    contractor: 'State Works Wing'
                }
            ].slice(0, Math.max(1, Math.min(3, d.works || 2)));
        }

        list.innerHTML = related.map(p => {
            const chip = p.status === 'delayed' || p.status === 'at_risk'
                ? '<span class="chip chip-warning" style="font-size:9px;padding:2px 6px;">Delayed</span>'
                : '<span class="chip chip-success" style="font-size:9px;padding:2px 6px;">On Track</span>';
            const openAttr = typeof p.id === 'number'
                ? `onclick="closeDistrictDetails(); openProjectDetail(${p.id})"`
                : '';
            return `
                <div class="card district-det-work-card" ${openAttr} style="${typeof p.id === 'number' ? 'cursor:pointer;' : ''}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
                        <h4 style="font-size:13px;font-weight:700;color:#0F172A;margin:0;line-height:1.3;">${p.name}</h4>
                        ${chip}
                    </div>
                    <p style="font-size:11px;color:#64748B;margin:0 0 8px;">Code: <strong>${p.code}</strong></p>
                    <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:4px;">
                        <span>Progress</span><span>${p.progress}%</span>
                    </div>
                    <div style="height:6px;background:#F1F5F9;border-radius:3px;overflow:hidden;">
                        <div style="width:${p.progress}%;height:100%;background:var(--primary);"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    view.classList.add('active');
}

function closeDistrictDetails() {
    const view = document.getElementById('district-detail-view');
    if (view) view.classList.remove('active');
}



/* ===== Interactive TN district map (bottom info panel) ===== */

const TN_DISTRICT_IDS = [

    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri',

    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanniyakumari', 'Karur',

    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Perambalur',

    'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi',

    'Thanjavur', 'The Nilgiris', 'Theni', 'Thiruvallur', 'Thiruvarur', 'Tiruchirappalli',

    'Tirunelveli', 'Tirupathur', 'Tiruppur', 'Tiruvannamalai', 'Tuticorin', 'Vellore',

    'Villupuram', 'Virudhunagar'

];



const TN_DISTRICT_DATA = {

    Ariyalur: { id: 'Ariyalur', name: 'Ariyalur', status: 'on_track', works: 6, contracts: 1, budget: '₹1.80 Cr', progress: 71 },

    Chengalpattu: { id: 'Chengalpattu', name: 'Tambaram', status: 'on_track', works: 12, contracts: 1, budget: '₹5.00 Cr', progress: 82 },

    Chennai: { id: 'Chennai', name: 'Chennai', status: 'on_track', works: 18, contracts: 4, budget: '₹12.40 Cr', progress: 88 },

    Coimbatore: { id: 'Coimbatore', name: 'Coimbatore', status: 'on_track', works: 14, contracts: 3, budget: '₹8.20 Cr', progress: 79 },

    Cuddalore: { id: 'Cuddalore', name: 'Cuddalore', status: 'delayed', works: 9, contracts: 2, budget: '₹3.10 Cr', progress: 54 },

    Dharmapuri: { id: 'Dharmapuri', name: 'Dharmapuri', status: 'on_track', works: 7, contracts: 1, budget: '₹2.40 Cr', progress: 68 },

    Dindigul: { id: 'Dindigul', name: 'Dindigul', status: 'at_risk', works: 8, contracts: 2, budget: '₹2.90 Cr', progress: 61 },

    Erode: { id: 'Erode', name: 'Erode', status: 'on_track', works: 10, contracts: 2, budget: '₹4.10 Cr', progress: 76 },

    Kallakurichi: { id: 'Kallakurichi', name: 'Kallakurichi', status: 'delayed', works: 5, contracts: 1, budget: '₹1.50 Cr', progress: 48 },

    Kanchipuram: { id: 'Kanchipuram', name: 'Kanchipuram', status: 'on_track', works: 11, contracts: 2, budget: '₹4.70 Cr', progress: 84 },

    Kanniyakumari: { id: 'Kanniyakumari', name: 'Kanniyakumari', status: 'on_track', works: 6, contracts: 1, budget: '₹2.10 Cr', progress: 90 },

    Karur: { id: 'Karur', name: 'Karur', status: 'on_track', works: 5, contracts: 1, budget: '₹1.70 Cr', progress: 73 },

    Krishnagiri: { id: 'Krishnagiri', name: 'Krishnagiri', status: 'at_risk', works: 7, contracts: 1, budget: '₹2.20 Cr', progress: 57 },

    Madurai: { id: 'Madurai', name: 'Madurai', status: 'on_track', works: 13, contracts: 3, budget: '₹6.80 Cr', progress: 81 },

    Mayiladuthurai: { id: 'Mayiladuthurai', name: 'Mayiladuthurai', status: 'on_track', works: 4, contracts: 1, budget: '₹1.20 Cr', progress: 66 },

    Nagapattinam: { id: 'Nagapattinam', name: 'Nagapattinam', status: 'delayed', works: 6, contracts: 1, budget: '₹1.90 Cr', progress: 52 },

    Namakkal: { id: 'Namakkal', name: 'Namakkal', status: 'on_track', works: 8, contracts: 2, budget: '₹2.80 Cr', progress: 74 },

    Perambalur: { id: 'Perambalur', name: 'Perambalur', status: 'on_track', works: 3, contracts: 1, budget: '₹0.90 Cr', progress: 70 },

    Pudukkottai: { id: 'Pudukkottai', name: 'Pudukkottai', status: 'at_risk', works: 7, contracts: 1, budget: '₹2.00 Cr', progress: 59 },

    Ramanathapuram: { id: 'Ramanathapuram', name: 'Ramanathapuram', status: 'delayed', works: 5, contracts: 1, budget: '₹1.60 Cr', progress: 45 },

    Ranipet: { id: 'Ranipet', name: 'Ranipet', status: 'on_track', works: 6, contracts: 1, budget: '₹2.30 Cr', progress: 77 },

    Salem: { id: 'Salem', name: 'Salem', status: 'on_track', works: 12, contracts: 2, budget: '₹5.40 Cr', progress: 83 },

    Sivaganga: { id: 'Sivaganga', name: 'Sivaganga', status: 'on_track', works: 5, contracts: 1, budget: '₹1.40 Cr', progress: 69 },

    Tenkasi: { id: 'Tenkasi', name: 'Tenkasi', status: 'on_track', works: 4, contracts: 1, budget: '₹1.30 Cr', progress: 72 },

    Thanjavur: { id: 'Thanjavur', name: 'Thanjavur', status: 'on_track', works: 9, contracts: 2, budget: '₹3.60 Cr', progress: 78 },

    'The Nilgiris': { id: 'The Nilgiris', name: 'The Nilgiris', status: 'on_track', works: 3, contracts: 1, budget: '₹1.10 Cr', progress: 86 },

    Theni: { id: 'Theni', name: 'Theni', status: 'at_risk', works: 4, contracts: 1, budget: '₹1.25 Cr', progress: 58 },

    Thiruvallur: { id: 'Thiruvallur', name: 'Thiruvallur', status: 'on_track', works: 10, contracts: 2, budget: '₹4.50 Cr', progress: 80 },

    Thiruvarur: { id: 'Thiruvarur', name: 'Thiruvarur', status: 'delayed', works: 5, contracts: 1, budget: '₹1.55 Cr', progress: 50 },

    Tiruchirappalli: { id: 'Tiruchirappalli', name: 'Tiruchirappalli', status: 'on_track', works: 11, contracts: 2, budget: '₹5.10 Cr', progress: 85 },

    Tirunelveli: { id: 'Tirunelveli', name: 'Tirunelveli', status: 'on_track', works: 8, contracts: 2, budget: '₹3.40 Cr', progress: 75 },

    Tirupathur: { id: 'Tirupathur', name: 'Tirupathur', status: 'on_track', works: 4, contracts: 1, budget: '₹1.35 Cr', progress: 67 },

    Tiruppur: { id: 'Tiruppur', name: 'Tiruppur', status: 'on_track', works: 9, contracts: 2, budget: '₹3.90 Cr', progress: 81 },

    Tiruvannamalai: { id: 'Tiruvannamalai', name: 'Tiruvannamalai', status: 'delayed', works: 7, contracts: 1, budget: '₹2.15 Cr', progress: 49 },

    Tuticorin: { id: 'Tuticorin', name: 'Tuticorin', status: 'on_track', works: 6, contracts: 1, budget: '₹2.60 Cr', progress: 74 },

    Vellore: { id: 'Vellore', name: 'Vellore', status: 'on_track', works: 8, contracts: 2, budget: '₹3.20 Cr', progress: 76 },

    Villupuram: { id: 'Villupuram', name: 'Villupuram', status: 'at_risk', works: 6, contracts: 1, budget: '₹1.85 Cr', progress: 56 },

    Virudhunagar: { id: 'Virudhunagar', name: 'Virudhunagar', status: 'on_track', works: 5, contracts: 1, budget: '₹1.75 Cr', progress: 70 }

};



let selectedDistrictId = null;

let selectedDistrictData = null;

let tnMapReady = false;

let tnPanelAnimTimer = null;



function hapticTap() {

    try {

        if (navigator.vibrate) navigator.vibrate(12);

    } catch (_) { /* ignore */ }

}



function getDistrictFillPaths(el) {

    const nodes = el.tagName.toLowerCase() === 'path' ? [el] : Array.from(el.querySelectorAll('path'));

    // Skip outline-only duplicates (fill="none") — stroking those causes a double white edge / ghost line

    return nodes.filter(p => {

        const fill = (p.getAttribute('fill') || p.dataset.origFill || '').trim().toLowerCase();

        return fill && fill !== 'none' && fill !== 'transparent';

    });

}



function storeOriginalFills(el) {

    const targets = el.tagName.toLowerCase() === 'path' ? [el] : Array.from(el.querySelectorAll('path'));

    targets.forEach(p => {

        if (!p.dataset.origFill) {

            p.dataset.origFill = p.getAttribute('fill') || '#CBD5E1';

        }

        if (!p.dataset.origStroke) {

            p.dataset.origStroke = p.getAttribute('stroke') || 'none';

        }

        if (!p.dataset.origStrokeWidth) {

            p.dataset.origStrokeWidth = p.getAttribute('stroke-width') || '';

        }

    });

}



function restoreDistrictLooks(root) {

    root.querySelectorAll('.tn-district.is-selected, .tn-district.is-rippling').forEach(el => {

        el.classList.remove('is-selected', 'is-rippling');

        const targets = el.tagName.toLowerCase() === 'path' ? [el] : Array.from(el.querySelectorAll('path'));

        targets.forEach(p => {

            if (p.dataset.origFill) p.setAttribute('fill', p.dataset.origFill);

            if (p.dataset.origStroke && p.dataset.origStroke !== 'none') {

                p.setAttribute('stroke', p.dataset.origStroke);

            } else {

                p.removeAttribute('stroke');

            }

            if (p.dataset.origStrokeWidth) p.setAttribute('stroke-width', p.dataset.origStrokeWidth);

            else p.removeAttribute('stroke-width');

            p.removeAttribute('paint-order');

        });

    });

}



function fillTnPanel(data) {

    const nameEl = document.getElementById('tn-panel-name');

    const worksEl = document.getElementById('tn-panel-works');

    const contractsEl = document.getElementById('tn-panel-contracts');

    const budgetEl = document.getElementById('tn-panel-budget');

    const pctEl = document.getElementById('tn-panel-progress-pct');

    const fillEl = document.getElementById('tn-panel-progress-fill');

    const statusText = document.getElementById('tn-panel-status-text');

    const statusDot = document.getElementById('tn-panel-status-dot');

    const btn = document.getElementById('tn-panel-details-btn');



    if (!nameEl) return;



    nameEl.textContent = data.name;

    worksEl.textContent = data.works;

    contractsEl.textContent = data.contracts;

    budgetEl.textContent = data.budget;

    pctEl.textContent = `${data.progress}%`;

    fillEl.style.width = `${data.progress}%`;
    fillEl.style.background = '#1A68C1';



    statusDot.classList.remove('is-delayed', 'is-at-risk', 'is-empty');

    if (data.status === 'delayed') {

        statusText.textContent = 'Delayed';

        statusDot.classList.add('is-delayed');

    } else if (data.status === 'at_risk') {

        statusText.textContent = 'At Risk';

        statusDot.classList.add('is-at-risk');

    } else {

        statusText.textContent = 'On Track';

    }



    if (btn) btn.disabled = false;

}



function animateTnPanelUpdate() {

    const panel = document.getElementById('tn-map-panel');

    if (!panel) return;

    panel.classList.remove('is-updating');

    void panel.offsetWidth;

    panel.classList.add('is-updating');

    clearTimeout(tnPanelAnimTimer);

    tnPanelAnimTimer = setTimeout(() => panel.classList.remove('is-updating'), 220);

}



function selectTnDistrictOnMap(id, el) {

    const data = TN_DISTRICT_DATA[id];

    const canvas = document.getElementById('tn-map-canvas');

    if (!data || !el || !canvas) return;



    hapticTap();



    // Restore previous selection to original pastel only — leave others untouched

    restoreDistrictLooks(canvas);



    el.classList.add('is-selected', 'is-rippling');

    // Draw selected district above neighbors so stroke/shadow aren't covered or clipped oddly
    if (el.parentNode) el.parentNode.appendChild(el);

    setTimeout(() => el.classList.remove('is-rippling'), 420);



    const targets = getDistrictFillPaths(el);

    targets.forEach(p => {

        p.setAttribute('fill', '#163A5F');

        p.setAttribute('stroke', '#FFFFFF');

        p.setAttribute('stroke-width', '1.5');

        p.setAttribute('paint-order', 'stroke fill');

    });

    // Keep outline-only duplicate paths unfilled so they don't create a second blue shape
    const allPaths = el.tagName.toLowerCase() === 'path' ? [el] : Array.from(el.querySelectorAll('path'));

    allPaths.forEach(p => {

        if (targets.includes(p)) return;

        p.setAttribute('fill', 'none');

        p.setAttribute('stroke', 'none');

        p.removeAttribute('stroke-width');

    });



    selectedDistrictId = id;

    selectedDistrictData = data;

    fillTnPanel(data);

    animateTnPanelUpdate();

}



function selectTnDistrict(id) {

    const canvas = document.getElementById('tn-map-canvas');

    if (!canvas) return;

    const el = canvas.querySelector(`.tn-district[data-district-id="${CSS.escape(id)}"]`);

    if (!el) return;

    selectTnDistrictOnMap(id, el);

}



async function initTnDistrictMap() {

    const canvas = document.getElementById('tn-map-canvas');

    if (!canvas || tnMapReady) return;



    try {

        const res = await fetch('assets/tn_map_figma.svg?v=2.8.1');

        const svgText = await res.text();

        canvas.innerHTML = svgText;

        const svg = canvas.querySelector('svg');

        if (!svg) throw new Error('SVG missing');



        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

        svg.setAttribute('overflow', 'visible');

        svg.style.width = '100%';

        svg.style.height = '100%';

        svg.style.maxHeight = '256px';

        svg.style.overflow = 'visible';



        TN_DISTRICT_IDS.forEach(id => {

            const el = svg.getElementById(id);

            if (!el) return;

            el.classList.add('tn-district');

            el.setAttribute('data-district-id', id);

            el.setAttribute('tabindex', '0');

            el.setAttribute('role', 'button');

            el.setAttribute('aria-label', (TN_DISTRICT_DATA[id] && TN_DISTRICT_DATA[id].name) || id);

            storeOriginalFills(el);



            const activate = (e) => {

                e.preventDefault();

                e.stopPropagation();

                selectTnDistrictOnMap(id, el);

            };

            el.addEventListener('click', activate);

            el.addEventListener('keydown', (e) => {

                if (e.key === 'Enter' || e.key === ' ') activate(e);

            });

        });



        // Default empty state for status dot

        const statusDot = document.getElementById('tn-panel-status-dot');

        if (statusDot) statusDot.classList.add('is-empty');



        tnMapReady = true;

        // Capture / deep-link: ?district=Chennai selects that district after map paints
        try {
            const dq = new URLSearchParams(location.search).get('district')
                || (location.hash.match(/[?&]district=([^&]+)/) || [])[1];
            if (dq && typeof selectTnDistrict === 'function') {
                setTimeout(function () {
                    selectTnDistrict(decodeURIComponent(dq));
                }, 80);
            }
        } catch (e) { /* ignore */ }

    } catch (err) {

        console.error('TN map init failed', err);

        canvas.innerHTML = '<div class="tn-map-loading">Map unavailable</div>';

    }

}



// Prepare Bill submission

function submitPrepareBill() {

    const projId = document.getElementById('bill-select-project').value;

    const val = document.getElementById('bill-input-value').value;

    const p = projects.find(proj => proj.id == projId);



    const formattedVal = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);



    closeAllSheets();

    

    // Add to bills list

    bills.unshift({

        id: bills.length + 1,

        project: p.name,

        contractor: p.contractor,

        amount: formattedVal,

        date: "Today, Just now",

        status: "Paid"

    });



    renderFinanceBills();

    updateDashboardStats();

    showToast('bill_created', `Generated running bill of ${formattedVal} for ${p.name}`, 'success');

}



// SOR Lookup view handlers

function openSorLookup(category) {

    document.getElementById('sor-search').value = '';

    filterSorCategory(category || 'all');

    document.getElementById('sor-lookup-view').classList.add('active');

}



function closeSorLookup() {

    document.getElementById('sor-lookup-view').classList.remove('active');

}



// Quality Review view handlers

function openQualityReview() {

    document.getElementById('quality-review-view').classList.add('active');

}



function closeQualityReview() {

    document.getElementById('quality-review-view').classList.remove('active');

}



var contractorsFilter = 'all';
var selectedContractorId = null;
var reportsFilter = 'all';
var reportsNav = 'home';

var contractorsDirectory = [
    {
        id: 'c1',
        name: 'Anvastech',
        code: 'Pwd123',
        status: 'active',
        contactName: 'asd asd',
        contactMeta: 'asd2@gmail.com',
        initials: 'A',
        billing: 'No Billing Address',
        registered: 'Okkur west street, Perunthamarai post, avudayar kovil taluk, Tamil Nadu',
        paymentDue: 'Due on Receipt',
        gst: '—',
        pan: '—',
        persons: 'No contact persons added.',
        receivables: '₹0.00',
        credits: '₹0.00',
        income: 'No income recorded for this period. Total Income ₹0.00'
    },
    {
        id: 'c2',
        name: 'DEMO Accounts Test Contractor',
        code: 'TP-ACCT-DEMO-CONTR',
        status: 'active',
        contactName: 'Demo Contact',
        contactMeta: '9999999999',
        initials: 'DA',
        billing: 'No Billing Address',
        registered: 'Tamil Nadu',
        paymentDue: 'Due on Receipt',
        gst: '—',
        pan: '—',
        persons: 'No contact persons added.',
        receivables: '₹0.00',
        credits: '₹0.00',
        income: 'No income recorded for this period. Total Income ₹0.00'
    }
];

var reportsCatalog = [
    { id: 'r1', title: 'Comment center Overview', category: 'Comment center', createdBy: 'System Generated', lastVisited: '1 hour ago', favorite: false },
    { id: 'r2', title: 'District-wise Project Status', category: 'Comment center', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r3', title: 'Works KPI Summary', category: 'Comment center', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r4', title: 'Works Overview', category: 'Works', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r5', title: 'Works List', category: 'Works', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r6', title: 'Works Import Summary', category: 'Works', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r7', title: 'SOR Rate', category: 'SOR', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r8', title: 'SOR Import', category: 'SOR', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r9', title: 'Digital M Book', category: 'M-Book', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r10', title: 'New M Book Entry', category: 'M-Book', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r11', title: 'Approval', category: 'Approval', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r12', title: 'RA Bills', category: 'Accounting', createdBy: 'System Generated', lastVisited: '—', favorite: false },
    { id: 'r13', title: 'Payments', category: 'Accounting', createdBy: 'System Generated', lastVisited: '—', favorite: false }
];

function openContractors() {
    var search = document.getElementById('contractors-search');
    if (search) search.value = '';
    renderContractors();
    document.getElementById('contractors-view').classList.add('active');
}

function closeContractors() {
    var view = document.getElementById('contractors-view');
    if (view) view.classList.remove('active');
}

function filterContractors() {
    renderContractors();
}

function renderContractors() {
    var list = document.getElementById('contractors-list');
    if (!list) return;
    var query = ((document.getElementById('contractors-search') || {}).value || '').toLowerCase().trim();
    var filtered = contractorsDirectory.filter(function (c) {
        return !query || c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query) || (c.contactName || '').toLowerCase().includes(query);
    });

    if (!filtered.length) {
        list.innerHTML = '<div class="contractors-empty">No contractors match your search.</div>';
        return;
    }

    list.innerHTML = filtered.map(function (c) {
        return '<button type="button" class="contractor-list-item" onclick="openContractorDetail(\'' + c.id + '\')">' +
            '<div class="contractor-list-main">' +
            '<div class="contractor-name">' + c.name + '</div>' +
            '<div class="contractor-code">' + c.code + '</div>' +
            '</div>' +
            '<span class="material-symbols-rounded contractor-list-chevron">chevron_right</span>' +
            '</button>';
    }).join('');
}

function openContractorDetail(id) {
    var c = contractorsDirectory.find(function (x) { return x.id === id; });
    if (!c) return;
    selectedContractorId = id;
    document.getElementById('contractor-detail-name').textContent = c.name;
    document.getElementById('contractor-detail-status').textContent = 'ACTIVE';
    document.getElementById('contractor-detail-avatar').textContent = c.initials;
    document.getElementById('contractor-detail-contact').textContent = c.contactName;
    document.getElementById('contractor-detail-contact-meta').textContent = c.contactMeta;
    document.getElementById('contractor-billing').textContent = c.billing;
    document.getElementById('contractor-billing').classList.toggle('muted', c.billing === 'No Billing Address');
    document.getElementById('contractor-registered').textContent = c.registered;
    document.getElementById('contractor-payment-due').textContent = c.paymentDue;
    document.getElementById('contractor-gst').textContent = c.gst;
    document.getElementById('contractor-pan').textContent = c.pan;
    document.getElementById('contractor-persons').textContent = c.persons;
    document.getElementById('contractor-receivables').textContent = c.receivables;
    document.getElementById('contractor-credits').textContent = c.credits;
    document.getElementById('contractor-income').textContent = c.income;
    switchContractorTab('overview');
    document.getElementById('contractor-detail-view').classList.add('active');
}

function closeContractorDetail() {
    var view = document.getElementById('contractor-detail-view');
    if (view) view.classList.remove('active');
}

function switchContractorTab(tab) {
    document.querySelectorAll('.contractor-detail-tabs .detail-tab-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-ctr-tab') === tab);
    });
    ['overview', 'comments', 'transactions', 'mails', 'statement'].forEach(function (t) {
        var panel = document.getElementById('contractor-tab-' + t);
        if (panel) panel.hidden = t !== tab;
    });
}

function toggleCtrAccordion(btn) {
    var body = btn.nextElementSibling;
    if (!body) return;
    body.hidden = !body.hidden;
    btn.classList.toggle('open', !body.hidden);
}

function openAddContractor() {
    ['add-ctr-name', 'add-ctr-company', 'add-ctr-contact', 'add-ctr-mobile', 'add-ctr-email', 'add-ctr-address', 'add-ctr-gst', 'add-ctr-pan', 'add-ctr-username', 'add-ctr-password', 'add-ctr-confirm'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('add-contractor-view').classList.add('active');
}

function closeAddContractor() {
    var view = document.getElementById('add-contractor-view');
    if (view) view.classList.remove('active');
}

function saveContractor() {
    var name = (document.getElementById('add-ctr-name') || {}).value || '';
    var company = (document.getElementById('add-ctr-company') || {}).value || '';
    var username = (document.getElementById('add-ctr-username') || {}).value || '';
    var password = (document.getElementById('add-ctr-password') || {}).value || '';
    var confirm = (document.getElementById('add-ctr-confirm') || {}).value || '';
    if (!name.trim() || !company.trim()) {
        showToast('ctr_req', 'Contractor Name and Company Name are required', 'error');
        return;
    }
    if (!username.trim() || !password.trim()) {
        showToast('ctr_login', 'Username and Password are required', 'error');
        return;
    }
    if (password.length < 8) {
        showToast('ctr_pwd', 'Password must be at least 8 characters', 'error');
        return;
    }
    if (password !== confirm) {
        showToast('ctr_match', 'Passwords do not match', 'error');
        return;
    }
    var contact = ((document.getElementById('add-ctr-contact') || {}).value || name).trim();
    var mobile = ((document.getElementById('add-ctr-mobile') || {}).value || '').trim();
    var email = ((document.getElementById('add-ctr-email') || {}).value || '').trim();
    var address = ((document.getElementById('add-ctr-address') || {}).value || 'Tamil Nadu').trim();
    var id = 'c' + Date.now();
    contractorsDirectory.unshift({
        id: id,
        name: company.trim(),
        code: username.trim(),
        status: 'active',
        contactName: contact,
        contactMeta: email || mobile || '—',
        initials: company.trim().charAt(0).toUpperCase(),
        billing: 'No Billing Address',
        registered: address || 'Tamil Nadu',
        paymentDue: 'Due on Receipt',
        gst: ((document.getElementById('add-ctr-gst') || {}).value || '—').trim() || '—',
        pan: ((document.getElementById('add-ctr-pan') || {}).value || '—').trim() || '—',
        persons: 'No contact persons added.',
        receivables: '₹0.00',
        credits: '₹0.00',
        income: 'No income recorded for this period. Total Income ₹0.00'
    });
    closeAddContractor();
    renderContractors();
    showToast('ctr_saved', 'Contractor saved', 'success');
    openContractorDetail(id);
}

function openReports(nav, filter) {
    reportsFilter = filter || 'all';
    reportsNav = nav || 'home';
    var search = document.getElementById('reports-search');
    if (search) search.value = '';
    setReportsNav(reportsNav);
    setReportsFilter(reportsFilter);
    document.getElementById('reports-view').classList.add('active');
}

function closeReports() {
    var view = document.getElementById('reports-view');
    if (view) view.classList.remove('active');
}

function setReportsNav(nav) {
    reportsNav = nav;
    var labels = {
        home: 'Home',
        favorites: 'Favorites',
        shared: 'Shared',
        mine: 'My Reports',
        scheduled: 'Scheduled'
    };
    document.querySelectorAll('#reports-more-menu .reports-more-item[data-reports-nav]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-reports-nav') === nav);
    });
    updateReportsListHeading();
    closeReportsMoreMenu();
    renderReports();
}

function toggleReportsMoreMenu(event) {
    if (event) event.stopPropagation();
    var menu = document.getElementById('reports-more-menu');
    if (!menu) return;
    menu.hidden = !menu.hidden;
}

function closeReportsMoreMenu() {
    var menu = document.getElementById('reports-more-menu');
    if (menu) menu.hidden = true;
}

document.addEventListener('click', function (e) {
    var wrap = document.querySelector('.reports-more-wrap');
    if (!wrap) return;
    if (!wrap.contains(e.target)) closeReportsMoreMenu();
});

function updateReportsListHeading() {
    var viewLabels = {
        home: 'Home',
        favorites: 'Favorites',
        shared: 'Shared',
        mine: 'My Reports',
        scheduled: 'Scheduled'
    };
    var titleMap = {
        home: 'All Reports',
        favorites: 'Favorites',
        shared: 'Shared Reports',
        mine: 'My Reports',
        scheduled: 'Scheduled Reports'
    };
    var labelEl = document.getElementById('reports-nav-label');
    var titleEl = document.getElementById('reports-list-title');
    var view = viewLabels[reportsNav] || 'Home';
    var cat = reportsFilter === 'all' ? '' : reportsFilter;
    if (labelEl) labelEl.textContent = cat ? (view + ' · ' + cat) : view;
    if (titleEl) {
        if (reportsFilter === 'all') titleEl.textContent = titleMap[reportsNav] || 'All Reports';
        else titleEl.textContent = reportsFilter;
    }
}

function setReportsFilter(filter) {
    reportsFilter = filter;
    document.querySelectorAll('#reports-more-menu .reports-more-item[data-reports-cat]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-reports-cat') === filter);
    });
    updateReportsListHeading();
    closeReportsMoreMenu();
    renderReports();
}

function filterReports() {
    renderReports();
}

function toggleReportFavorite(id, event) {
    if (event) event.stopPropagation();
    var report = reportsCatalog.find(function (r) { return r.id === id; });
    if (!report) return;
    report.favorite = !report.favorite;
    renderReports();
}

function openCreateReport() {
    var nameEl = document.getElementById('create-report-name');
    var descEl = document.getElementById('create-report-desc');
    var catEl = document.getElementById('create-report-category');
    var visEl = document.getElementById('create-report-visibility');
    var schEl = document.getElementById('create-report-schedule');
    if (nameEl) nameEl.value = '';
    if (descEl) descEl.value = '';
    if (catEl) catEl.value = 'Works';
    if (visEl) visEl.value = 'mine';
    if (schEl) schEl.value = 'none';
    document.getElementById('create-report-view').classList.add('active');
}

function closeCreateReport() {
    var view = document.getElementById('create-report-view');
    if (view) view.classList.remove('active');
}

function saveCreatedReport() {
    var name = ((document.getElementById('create-report-name') || {}).value || '').trim();
    var category = ((document.getElementById('create-report-category') || {}).value || 'Works').trim();
    var schedule = ((document.getElementById('create-report-schedule') || {}).value || 'none');
    if (!name) {
        showToast('report_req', 'Report Name is required', 'error');
        return;
    }
    var id = 'r' + Date.now();
    var report = {
        id: id,
        title: name,
        category: category,
        createdBy: 'You',
        lastVisited: 'Just now',
        favorite: false,
        description: ((document.getElementById('create-report-desc') || {}).value || '').trim(),
        schedule: schedule
    };
    reportsCatalog.unshift(report);
    closeCreateReport();
    if (schedule !== 'none') {
        setReportsNav('scheduled');
    } else {
        setReportsNav('mine');
    }
    setReportsFilter(category);
    showToast('report_created', 'Report created', 'success');
    openReportDetail(id);
}

function openReportDetail(id) {
    var report = reportsCatalog.find(function (r) { return r.id === id; });
    if (!report) return;
    report.lastVisited = 'Just now';
    document.getElementById('report-detail-title').textContent = report.title;
    document.getElementById('report-detail-sub').textContent = report.category + ' · ' + report.createdBy;
    var meta = document.getElementById('report-detail-meta');
    if (meta) {
        meta.innerHTML =
            '<span class="report-cat">' + report.category + '</span>' +
            '<span>' + report.createdBy + '</span>' +
            '<span>Last visited: ' + report.lastVisited + '</span>';
    }
    var table = document.getElementById('report-detail-table');
    if (table) {
        var sample = getReportSampleRows(report);
        table.querySelector('thead').innerHTML = '<tr>' + sample.headers.map(function (h) {
            return '<th>' + h + '</th>';
        }).join('') + '</tr>';
        table.querySelector('tbody').innerHTML = sample.rows.map(function (row) {
            return '<tr>' + row.map(function (cell) {
                return '<td>' + cell + '</td>';
            }).join('') + '</tr>';
        }).join('');
        var footer = document.getElementById('report-detail-footer');
        if (footer) footer.textContent = 'Showing ' + sample.rows.length + ' records · ' + report.title;
    }
    document.getElementById('report-detail-view').classList.add('active');
}

function closeReportDetail() {
    var view = document.getElementById('report-detail-view');
    if (view) view.classList.remove('active');
    renderReports();
}

function getReportSampleRows(report) {
    var cat = report.category;
    if (cat === 'Accounting') {
        return {
            headers: ['Bill No', 'Work', 'Amount', 'Status'],
            rows: [
                ['RA-014', 'Tambaram Flyover', '₹12,40,000', 'Paid'],
                ['RA-018', 'ORR Widening', '₹8,75,200', 'Pending'],
                ['PAY-092', 'Madurai Bypass', '₹3,20,000', 'Cleared']
            ]
        };
    }
    if (cat === 'M-Book') {
        return {
            headers: ['M-Book', 'Work', 'Entries', 'Updated'],
            rows: [
                ['MB-221', 'Approach Road Oragadam', '14', '27 Jul'],
                ['MB-218', 'Tambaram Flyover', '9', '26 Jul'],
                ['MB-210', 'ORR Widening', '21', '25 Jul']
            ]
        };
    }
    if (cat === 'SOR') {
        return {
            headers: ['Code', 'Description', 'Unit', 'Rate'],
            rows: [
                ['SS20-A', 'Earth work excavation', 'Cum', '₹105.00'],
                ['SS31-M30', 'RCC M30 base slab', 'Cum', '₹4,250.00'],
                ['MORTH-305', 'Sub-grade forming', 'Cum', '₹485.00']
            ]
        };
    }
    if (cat === 'Approval') {
        return {
            headers: ['Request', 'Type', 'Pending with', 'Age'],
            rows: [
                ['APR-441', 'Bill approval', 'EE Tambaram', '2d'],
                ['APR-438', 'M-Book verify', 'AEE Division 1', '1d'],
                ['APR-430', 'Work variation', 'SE Region', '5d']
            ]
        };
    }
    return {
        headers: ['Work', 'District', 'Progress', 'Value'],
        rows: [
            ['Approach road – Thamara Estate', 'Kancheepuram', '6%', '₹92.37 L'],
            ['Tambaram Highway Flyover', 'Chengalpattu', '69%', '₹92.37 L'],
            ['Chennai ORR Widening', 'Chennai', '95%', '₹24.50 Cr'],
            ['Madurai Bypass', 'Madurai', '84%', '₹12.80 Cr']
        ]
    };
}

function renderReports() {
    var list = document.getElementById('reports-list');
    if (!list) return;
    var query = ((document.getElementById('reports-search') || {}).value || '').toLowerCase().trim();
    var filtered = reportsCatalog.filter(function (r) {
        if (reportsNav === 'favorites' && !r.favorite) return false;
        if (reportsNav === 'shared') return false;
        if (reportsNav === 'mine' && r.createdBy !== 'You') return false;
        if (reportsNav === 'scheduled' && !(r.schedule && r.schedule !== 'none')) return false;
        var catOk = reportsFilter === 'all' || r.category === reportsFilter;
        var qOk = !query || r.title.toLowerCase().includes(query) || r.category.toLowerCase().includes(query);
        return catOk && qOk;
    });

    var countEl = document.getElementById('reports-count');
    if (countEl) countEl.textContent = String(filtered.length);

    if (!filtered.length) {
        list.innerHTML = '<div class="contractors-empty">No reports in this view.</div>';
        return;
    }

    list.innerHTML = filtered.map(function (r) {
        return '<div class="report-row" onclick="openReportDetail(\'' + r.id + '\')">' +
            '<button type="button" class="report-star' + (r.favorite ? ' on' : '') + '" aria-label="Favorite" onclick="toggleReportFavorite(\'' + r.id + '\', event)">' +
            '<span class="material-symbols-rounded">' + (r.favorite ? 'star' : 'star_border') + '</span>' +
            '</button>' +
            '<div class="report-row-body">' +
            '<div class="report-card-title">' + r.title + '</div>' +
            '<div class="report-row-meta">' +
            '<span class="report-cat">' + r.category + '</span>' +
            '<span>' + r.createdBy + '</span>' +
            '<span>' + r.lastVisited + '</span>' +
            '</div>' +
            '</div>' +
            '<span class="material-symbols-rounded contractor-list-chevron">chevron_right</span>' +
            '</div>';
    }).join('');
}







// Filter SOR items by search query

function filterSorItems() {

    const query = document.getElementById('sor-search').value.toLowerCase();

    const items = document.querySelectorAll('#sor-items-list .card');

    

    items.forEach(item => {

        const text = item.textContent.toLowerCase();

        const matchesQuery = text.includes(query);

        

        // Respect current active category filter

        const activeTab = document.querySelector('#sor-lookup-view .detail-sub-tabs .detail-tab-btn.active');

        const activeCat = activeTab ? activeTab.id.replace('sor-cat-', '') : 'all';

        const matchesCat = activeCat === 'all' || item.getAttribute('data-cat') === activeCat;

        

        if (matchesQuery && matchesCat) {

            item.style.display = 'block';

        } else {

            item.style.display = 'none';

        }

    });

}



// Filter SOR items by tab category

function filterSorCategory(catName) {

    // Toggle active state on buttons

    document.querySelectorAll('#sor-lookup-view .detail-sub-tabs .detail-tab-btn').forEach(btn => btn.classList.remove('active'));

    const targetBtn = document.getElementById(`sor-cat-${catName}`);

    if (targetBtn) targetBtn.classList.add('active');



    const items = document.querySelectorAll('#sor-items-list .card');

    const query = document.getElementById('sor-search').value.toLowerCase();



    items.forEach(item => {

        const matchesCat = catName === 'all' || item.getAttribute('data-cat') === catName;

        const matchesQuery = item.textContent.toLowerCase().includes(query);



        if (matchesCat && matchesQuery) {

            item.style.display = 'block';

        } else {

            item.style.display = 'none';

        }

    });

}



// Profile edit & toggle functions

let profileEditMode = false;



function getProfileFieldValue(id) {

    const el = document.getElementById(id);

    if (!el) return '';

    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') return el.value;

    return el.textContent.trim();

}



function setProfileFieldValue(id, value) {

    const el = document.getElementById(id);

    if (!el) return;

    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') el.value = value;

    else el.textContent = value;

}



function toggleProfileEditMode() {
    // Kept for compatibility — opens dedicated Edit Profile page
    openEditProfile();
}

function openEditProfile() {
    const view = document.getElementById('profile-edit-view');
    if (!view) return;

    const setVal = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value || '';
    };

    setVal('edit-profile-name', document.getElementById('profile-header-name')?.textContent?.trim() || 'Ramesh Kumar');
    setVal('edit-profile-mobile', getProfileFieldValue('field-mobile'));
    setVal('edit-profile-email', getProfileFieldValue('field-email'));
    setVal('edit-profile-address', getProfileFieldValue('field-address'));
    setVal('edit-profile-service', getProfileFieldValue('field-service'));
    setVal('edit-profile-reporting', getProfileFieldValue('field-reporting'));
    setVal('edit-profile-designation', getProfileFieldValue('field-designation'));
    setVal('edit-profile-department', getProfileFieldValue('field-department'));
    setVal('edit-profile-division', getProfileFieldValue('field-division'));

    profileEditMode = true;
    view.classList.add('active');
}

function closeEditProfile() {
    const view = document.getElementById('profile-edit-view');
    if (view) view.classList.remove('active');
    profileEditMode = false;
}

/* ===== Settings sub-pages ===== */
const SETTINGS_SUB_META = {
    language: { title: 'Language', subtitle: 'App Preferences' },
    theme: { title: 'Theme', subtitle: 'App Preferences' },
    landing: { title: 'Default Landing Tab', subtitle: 'App Preferences' },
    idcard: { title: 'Download ID Card', subtitle: 'Documents' },
    documents: { title: 'Manage Documents', subtitle: 'Documents' },
    password: { title: 'Change Password', subtitle: 'Account & Security' },
    logout: { title: 'Logout', subtitle: 'Account & Security' }
};

const settingsPrefs = {
    language: 'English',
    theme: 'Light',
    landing: 'Home'
};

function openSettingsSubPage(page) {
    const view = document.getElementById('settings-sub-view');
    if (!view || !SETTINGS_SUB_META[page]) return;

    document.querySelectorAll('.settings-sub-panel').forEach(panel => {
        panel.hidden = true;
    });
    const panel = document.getElementById(`settings-panel-${page}`);
    if (panel) panel.hidden = false;

    const meta = SETTINGS_SUB_META[page];
    const titleEl = document.getElementById('settings-sub-title');
    const subEl = document.getElementById('settings-sub-subtitle');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    if (page === 'language' || page === 'theme' || page === 'landing') {
        syncSettingsChoiceUI(page, settingsPrefs[page]);
    }
    if (page === 'idcard') {
        populateSettingsIdCard();
    }
    if (page === 'password') {
        ['settings-pass-current', 'settings-pass-new', 'settings-pass-confirm'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
    }

    view.classList.add('active');
}

function closeSettingsSubPage() {
    const view = document.getElementById('settings-sub-view');
    if (view) view.classList.remove('active');
}

function syncSettingsChoiceUI(page, value) {
    const panel = document.getElementById(`settings-panel-${page}`);
    if (!panel) return;
    panel.querySelectorAll('.settings-choice').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.value === value);
    });
}

function selectSettingsChoice(page, btn) {
    if (!btn) return;
    const panel = document.getElementById(`settings-panel-${page}`);
    if (!panel) return;
    panel.querySelectorAll('.settings-choice').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
}

function getSelectedSettingsChoice(page) {
    const active = document.querySelector(`#settings-panel-${page} .settings-choice.active`);
    return active ? active.dataset.value : settingsPrefs[page];
}

function saveSettingsPreference(page) {
    const value = getSelectedSettingsChoice(page);
    settingsPrefs[page] = value;

    if (page === 'language') {
        const el = document.getElementById('settings-lang-value');
        if (el) el.textContent = value;
        showToast('settings_lang', `Language set to ${value}`, 'success');
    } else if (page === 'theme') {
        const el = document.getElementById('settings-theme-value');
        if (el) el.textContent = value;
        document.documentElement.setAttribute('data-theme', value.toLowerCase());
        showToast('settings_theme', `Theme set to ${value}`, 'success');
    } else if (page === 'landing') {
        const el = document.getElementById('settings-landing-value');
        if (el) el.textContent = value;
        showToast('settings_landing', `Default landing: ${value}`, 'success');
    }

    closeSettingsSubPage();
}

function populateSettingsIdCard() {
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val || '—';
    };
    setText('settings-id-name', document.getElementById('profile-header-name')?.textContent?.trim() || 'Ramesh Kumar');
    setText('settings-id-role', getProfileFieldValue('field-designation') || 'Assistant Engineer');
    setText('settings-id-emp', getProfileFieldValue('field-empid') || 'TN-PWD-CE-01');
    setText('settings-id-dept', getProfileFieldValue('field-department') || 'Highways Department');
    setText('settings-id-div', getProfileFieldValue('field-division') || 'Chennai Circle');
}

function downloadOfficerIdCard() {
    populateSettingsIdCard();
    showToast('id_card', 'Downloading Officer ID Card PDF...', 'success');
}

function saveSettingsPassword() {
    const current = (document.getElementById('settings-pass-current')?.value || '').trim();
    const next = (document.getElementById('settings-pass-new')?.value || '').trim();
    const confirm = (document.getElementById('settings-pass-confirm')?.value || '').trim();

    if (!current || !next || !confirm) {
        showToast('pass_missing', 'Fill all password fields', 'error');
        return;
    }
    if (next.length < 6) {
        showToast('pass_short', 'New password must be at least 6 characters', 'error');
        return;
    }
    if (next !== confirm) {
        showToast('pass_mismatch', 'New password and confirm password do not match', 'error');
        return;
    }

    closeSettingsSubPage();
    showToast('chg_pass', 'Password updated successfully', 'success');
}

function confirmOfficeLogout() {
    closeSettingsSubPage();
    if (typeof restoreRameshProfile === 'function') restoreRameshProfile();
    document.querySelectorAll('.detail-view.active').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    const home = document.getElementById('screen-home');
    if (home) home.classList.add('active');
    document.querySelectorAll('.bottom-nav .nav-item').forEach(el => el.classList.remove('active'));
    const navHome = document.getElementById('nav-home');
    if (navHome) navHome.classList.add('active');
    if (typeof showMobileLoginScreen === 'function') showMobileLoginScreen();
    showToast('logout_action', 'Logged out of office account', 'info');
}

function saveEditProfile() {
    const name = (document.getElementById('edit-profile-name')?.value || '').trim() || 'Ramesh Kumar';
    const mobile = (document.getElementById('edit-profile-mobile')?.value || '').trim();
    const email = (document.getElementById('edit-profile-email')?.value || '').trim();
    const address = (document.getElementById('edit-profile-address')?.value || '').trim();
    const service = (document.getElementById('edit-profile-service')?.value || '').trim();
    const reporting = (document.getElementById('edit-profile-reporting')?.value || '').trim();
    const designation = (document.getElementById('edit-profile-designation')?.value || '').trim();
    const department = (document.getElementById('edit-profile-department')?.value || '').trim();
    const division = (document.getElementById('edit-profile-division')?.value || '').trim();

    setProfileFieldValue('field-mobile', mobile);
    setProfileFieldValue('field-email', email);
    setProfileFieldValue('field-address', address);
    setProfileFieldValue('field-service', service);
    setProfileFieldValue('field-reporting', reporting);
    setProfileFieldValue('field-designation', designation);
    setProfileFieldValue('field-department', department);
    setProfileFieldValue('field-division', division);

    const nameHeader = document.getElementById('profile-header-name');
    if (nameHeader) nameHeader.textContent = name;
    document.querySelectorAll('.profile-name').forEach(el => { el.textContent = name; });

    if (designation) updateOfficerDesignation(designation);
    if (department) updateOfficerDepartment(department);

    closeEditProfile();
    showToast('edit_disabled', 'Profile changes saved successfully!', 'success');
}



function updateOfficerDesignation(val) {

    document.querySelectorAll('.profile-role-badge').forEach(el => el.textContent = val);

    const headerDesg = document.getElementById('profile-header-designation');

    if (headerDesg) headerDesg.textContent = val;

}



function updateOfficerDepartment(val) {

    const headerDept = document.getElementById('profile-header-dept');

    if (headerDept) headerDept.textContent = val;

}



function downloadOfficerIdCard() {

    showToast('download_id', 'Generating official ID Card PDF...', 'info');

    setTimeout(() => {

        showToast('download_done', 'ID Card downloaded successfully to device.', 'success');

    }, 1500);

}



function restoreRameshProfile() {

    setProfileFieldValue('field-empid', 'TN-HW-3094');

    setProfileFieldValue('field-designation', 'Assistant Engineer');

    setProfileFieldValue('field-department', 'Highways Department');

    setProfileFieldValue('field-division', 'Tambaram Circle');

    setProfileFieldValue('field-subdivision', 'Highways South');

    setProfileFieldValue('field-section', 'Tambaram Section');

    setProfileFieldValue('field-officename', 'Sub Division Office');

    setProfileFieldValue('field-district', 'Kanchipuram');

    setProfileFieldValue('field-mobile', '+91 98401 98765');

    setProfileFieldValue('field-email', 'ae.tambaram@tn.gov.in');

    setProfileFieldValue('field-address', 'Highways Sub Division, Tambaram, Chennai - 600045');

    setProfileFieldValue('field-service', '5 Years');

    setProfileFieldValue('field-reporting', 'Executive Engineer, Division 1');



    // Header updates

    const nameHeader = document.getElementById('profile-header-name');

    if (nameHeader) nameHeader.textContent = 'Ramesh Kumar';

    

    // Welcome Area update

    document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Ramesh Kumar');



    updateOfficerDesignation('Assistant Engineer');

    updateOfficerDepartment('Highways Department');

    

    showToast('restore_done', 'Restored original Ramesh Kumar profile details.', 'info');

}



// Staging login & division synchronizer

function hideAllOtpLoginScreens() {
    ['login-mobile-screen', 'login-otp-confirm-screen'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.style.display = 'none';
        el.classList.remove('fade-out');
    });
}

function formatLoginMobileDisplay(raw) {
    var digits = String(raw || '').replace(/\D/g, '').slice(-10);
    if (digits.length !== 10) return '+91 ' + digits;
    return '+91 ' + digits.slice(0, 5) + ' ' + digits.slice(5);
}

function getLoginMobileDigits() {
    var input = document.getElementById('login-mobile');
    return String((input && input.value) || '').replace(/\D/g, '').slice(0, 10);
}

function showMobileLoginScreen() {
    hideAllOtpLoginScreens();
    var mobile = document.getElementById('login-mobile-screen');
    if (mobile) {
        mobile.style.display = 'flex';
        mobile.classList.remove('fade-out');
    }
}

function sendLoginOtp() {
    var digits = getLoginMobileDigits();
    if (digits.length !== 10) {
        showToast('otp_mobile', 'Enter a valid 10-digit mobile number', 'error');
        return;
    }
    var display = formatLoginMobileDisplay(digits);
    var confirmPhone = document.getElementById('otp-confirm-phone');
    if (confirmPhone) confirmPhone.textContent = display;

    var mobile = document.getElementById('login-mobile-screen');
    if (mobile) mobile.style.display = 'none';
    showConfirmOtpScreen();
    showToast('otp_sent', 'OTP sent successfully', 'success');
}

function showConfirmOtpScreen() {
    var mobile = document.getElementById('login-mobile-screen');
    if (mobile) mobile.style.display = 'none';
    var confirm = document.getElementById('login-otp-confirm-screen');
    if (confirm) {
        confirm.style.display = 'flex';
        confirm.classList.remove('fade-out');
    }
    initOtpDigitInputs();
    var first = document.querySelector('#otp-digit-row .otp-digit');
    if (first) first.focus();
}

function resendLoginOtp() {
    var digits = getLoginMobileDigits();
    if (digits.length !== 10) {
        showToast('otp_mobile', 'Enter a valid 10-digit mobile number', 'error');
        showMobileLoginScreen();
        return;
    }
    showToast('otp_resend', 'OTP resent to ' + formatLoginMobileDisplay(digits), 'info');
}

function getEnteredOtp() {
    return Array.prototype.map.call(document.querySelectorAll('#otp-digit-row .otp-digit'), function (el) {
        return el.value || '';
    }).join('');
}

function initOtpDigitInputs() {
    var digits = document.querySelectorAll('#otp-digit-row .otp-digit');
    if (!digits.length || digits[0].dataset.otpReady === '1') return;

    digits.forEach(function (input, index) {
        input.addEventListener('input', function () {
            input.value = input.value.replace(/\D/g, '').slice(0, 1);
            if (input.value && index < digits.length - 1) digits[index + 1].focus();
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && !input.value && index > 0) {
                digits[index - 1].focus();
            }
        });
        input.addEventListener('paste', function (e) {
            e.preventDefault();
            var text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, digits.length);
            text.split('').forEach(function (ch, i) {
                if (digits[i]) digits[i].value = ch;
            });
            var focusIdx = Math.min(text.length, digits.length - 1);
            if (digits[focusIdx]) digits[focusIdx].focus();
        });
        input.dataset.otpReady = '1';
    });
}

function confirmLoginOtp() {
    var otp = getEnteredOtp();
    if (otp.length !== 6) {
        showToast('otp_invalid', 'Enter the 6-digit OTP', 'error');
        return;
    }

    var mobileOrg = document.getElementById('login-mobile-org');
    if (mobileOrg && !mobileOrg.value) {
        showToast('otp_org', 'Select a division', 'error');
        return;
    }

    ['login-mobile-screen', 'login-otp-confirm-screen'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.classList.add('fade-out');
        setTimeout(function () {
            el.style.display = 'none';
            el.classList.remove('fade-out');
        }, 500);
    });

    performLogin();
}

function performLogin() {

    const orgEl = document.getElementById('login-mobile-org');

    const org = orgEl ? orgEl.value : 'Tambaram Division';

    

    // Dynamically update profile fields based on selected division

    setProfileFieldValue('field-division', org);

    if (org.includes('Tambaram')) {

        setProfileFieldValue('field-district', 'Kanchipuram');

        setProfileFieldValue('field-subdivision', 'Highways South');

        setProfileFieldValue('field-section', 'Tambaram Section');

        setProfileFieldValue('field-officename', 'Sub Division Office');

        setProfileFieldValue('field-empid', 'TN-HW-3094');

        setProfileFieldValue('field-designation', 'Assistant Engineer');

        setProfileFieldValue('field-department', 'Highways Department');

        

        document.getElementById('profile-header-name').textContent = 'Ramesh Kumar';

        document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Ramesh Kumar');

        

        updateOfficerDesignation('Assistant Engineer');

        updateOfficerDepartment('Highways Department');

    } else if (org.includes('Madurai')) {

        setProfileFieldValue('field-district', 'Madurai');

        setProfileFieldValue('field-subdivision', 'Madurai Central');

        setProfileFieldValue('field-section', 'Section II');

        setProfileFieldValue('field-officename', 'Highways Regional Office');

        setProfileFieldValue('field-empid', 'TN-HW-9924');

        setProfileFieldValue('field-designation', 'Executive Engineer');

        setProfileFieldValue('field-department', 'Highways Department');

        

        document.getElementById('profile-header-name').textContent = 'Karthik Selvam';

        document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Karthik Selvam');

        

        updateOfficerDesignation('Executive Engineer');

        updateOfficerDepartment('Highways Department');

    } else if (org.includes('Coimbatore')) {

        setProfileFieldValue('field-district', 'Coimbatore');

        setProfileFieldValue('field-subdivision', 'Coimbatore Town');

        setProfileFieldValue('field-section', 'Section A');

        setProfileFieldValue('field-officename', 'PWD Office Complex');

        setProfileFieldValue('field-empid', 'TN-PWD-5012');

        setProfileFieldValue('field-designation', 'Superintending Engineer');

        setProfileFieldValue('field-department', 'PWD Department');

        

        document.getElementById('profile-header-name').textContent = 'Priya Natarajan';

        document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Priya Natarajan');

        

        updateOfficerDesignation('Superintending Engineer');

        updateOfficerDepartment('PWD Department');

    } else {

        // Default Pass B persona — Ramesh / Assistant Engineer (Page 1 Home)

        setProfileFieldValue('field-district', 'Kanchipuram');

        setProfileFieldValue('field-subdivision', 'Highways South');

        setProfileFieldValue('field-section', 'Tambaram Section');

        setProfileFieldValue('field-officename', 'Sub Division Office');

        setProfileFieldValue('field-empid', 'TN-HW-3094');

        setProfileFieldValue('field-designation', 'Assistant Engineer');

        setProfileFieldValue('field-department', 'Highways Department');

        

        document.getElementById('profile-header-name').textContent = 'Ramesh Kumar';

        document.querySelectorAll('.profile-name').forEach(el => el.textContent = 'Ramesh Kumar');

        

        updateOfficerDesignation('Assistant Engineer');

        updateOfficerDepartment('Highways Department');

    }

    

    // Sync hierarchy view text

    const hierarchyNode = document.getElementById('hierarchy-active-div');

    if (hierarchyNode) hierarchyNode.textContent = org;

    

    // Hide mobile OTP login screens

    hideAllOtpLoginScreens();

    

    showToast('login_success', `Authenticated session for: ${org}`, 'success');

}



// Organisation Hierarchy View Handlers

function openHierarchy() {

    // Sync active node name

    const org = document.getElementById('field-division').value;

    const hierarchyNode = document.getElementById('hierarchy-active-div');

    if (hierarchyNode) hierarchyNode.textContent = org;

    

    document.getElementById('settings-hierarchy-view').classList.add('active');

}



function closeHierarchy() {

    document.getElementById('settings-hierarchy-view').classList.remove('active');

}

function openHelpSupport() {
    document.getElementById('help-support-view').classList.add('active');
}

function closeHelpSupport() {
    document.getElementById('help-support-view').classList.remove('active');
}

function openFaqs() {
    document.getElementById('faqs-view').classList.add('active');
}

function closeFaqs() {
    document.getElementById('faqs-view').classList.remove('active');
}

let reportIssuePriority = 'low';

function openReportIssue() {
    document.getElementById('report-issue-view').classList.add('active');
}

function closeReportIssue() {
    document.getElementById('report-issue-view').classList.remove('active');
}

function setReportPriority(btn, level) {
    reportIssuePriority = level;
    document.querySelectorAll('.report-priority-chip').forEach(function (el) {
        el.classList.remove('active');
    });
    btn.classList.add('active');
}

function submitReportIssue() {
    var category = document.getElementById('report-issue-category');
    var subject = document.getElementById('report-issue-subject');
    var desc = document.getElementById('report-issue-desc');
    if (!category.value || !subject.value.trim() || !desc.value.trim()) {
        showToast('report_issue_err', 'Please fill all required fields', 'error');
        return;
    }
    showToast('report_issue_ok', 'Issue reported successfully!', 'success');
    category.value = '';
    subject.value = '';
    desc.value = '';
    reportIssuePriority = 'low';
    document.querySelectorAll('.report-priority-chip').forEach(function (el, i) {
        el.classList.toggle('active', i === 0);
    });
    closeReportIssue();
}

function openTerms() {
    document.getElementById('terms-view').classList.add('active');
}

function closeTerms() {
    document.getElementById('terms-view').classList.remove('active');
}

function openAdminScreen(id) {
    var view = document.getElementById('admin-' + id);
    if (!view) {
        console.warn('Admin screen missing:', id);
        return;
    }
    view.classList.add('active');
    if (id === 'hierarchy') {
        initAdminHierarchyFilters();
        filterAdminHierarchyRows();
    }
}

function closeAdminScreen(id) {
    var view = document.getElementById('admin-' + id);
    if (view) view.classList.remove('active');
}

function openAdminAddForm(kind) {
    var view = document.getElementById('admin-add-' + kind);
    if (!view) {
        console.warn('Admin add form missing:', kind);
        return;
    }
    // Clear fields for a fresh form
    view.querySelectorAll('input, textarea').forEach(function (el) {
        if (el.type === 'checkbox' || el.type === 'radio') {
            el.checked = el.defaultChecked;
        } else {
            el.value = '';
        }
    });
    view.querySelectorAll('select').forEach(function (el) {
        var preferred = el.querySelector('option[selected]') || el.options[0];
        if (preferred) el.value = preferred.value;
    });
    view.classList.add('active');
}

function closeAdminAddForm(kind) {
    var view = document.getElementById('admin-add-' + kind);
    if (view) view.classList.remove('active');
}

function saveAdminAddForm(kind) {
    if (kind === 'zone') {
        var zoneName = (document.getElementById('add-zone-name') || {}).value || '';
        var zoneCode = (document.getElementById('add-zone-code') || {}).value || '';
        if (!zoneName.trim() || !zoneCode.trim()) {
            showToast('add_zone_req', 'Zone Name and Code are required', 'error');
            return;
        }
        showToast('add_zone_ok', 'Zone "' + zoneName.trim() + '" saved', 'success');
        closeAdminAddForm('zone');
        return;
    }
    if (kind === 'unit') {
        var unitName = (document.getElementById('add-unit-name') || {}).value || '';
        var unitCode = (document.getElementById('add-unit-code') || {}).value || '';
        if (!unitName.trim() || !unitCode.trim()) {
            showToast('add_unit_req', 'Unit Name and Code are required', 'error');
            return;
        }
        showToast('add_unit_ok', 'Unit "' + unitName.trim() + '" saved', 'success');
        closeAdminAddForm('unit');
        return;
    }
    if (kind === 'user') {
        var fullName = (document.getElementById('add-user-name') || {}).value || '';
        var username = (document.getElementById('add-user-username') || {}).value || '';
        var email = (document.getElementById('add-user-email') || {}).value || '';
        if (!fullName.trim() || !username.trim() || !email.trim()) {
            showToast('add_user_req', 'Name, Username and Email are required', 'error');
            return;
        }
        showToast('add_user_ok', 'User "' + username.trim() + '" invited', 'success');
        closeAdminAddForm('user');
    }
}

function showAdminUserDetail(username) {
    document.getElementById('admin-user-detail').classList.add('active');
}

function filterAdminHierarchyRows() {
    var searchEl = document.getElementById('hierarchy-search');
    var levelEl = document.getElementById('hierarchy-level-filter');
    var statusEl = document.getElementById('hierarchy-status-filter');
    var rows = document.querySelectorAll('#admin-hierarchy .admin-hierarchy-row');

    if (!searchEl || !levelEl || !statusEl || !rows.length) return;

    var query = searchEl.value.trim().toLowerCase();
    var level = levelEl.value;
    var status = statusEl.value;

    rows.forEach(function (row) {
        var rowLevel = row.dataset.level || '';
        var rowStatus = row.dataset.status || '';
        var rowName = (row.dataset.name || '').toLowerCase();
        var rowCode = (row.dataset.code || '').toLowerCase();

        var matchesLevel = level === 'all' || rowLevel === level;
        var matchesStatus = status === 'all' || rowStatus === status;
        var matchesQuery = !query || rowName.includes(query) || rowCode.includes(query);

        row.style.display = matchesLevel && matchesStatus && matchesQuery ? '' : 'none';
    });
}

function initAdminHierarchyFilters() {
    var searchEl = document.getElementById('hierarchy-search');
    var levelEl = document.getElementById('hierarchy-level-filter');
    var statusEl = document.getElementById('hierarchy-status-filter');

    if (!searchEl || !levelEl || !statusEl || searchEl.dataset.filtersReady === '1') return;

    searchEl.addEventListener('input', filterAdminHierarchyRows);
    levelEl.addEventListener('change', filterAdminHierarchyRows);
    statusEl.addEventListener('change', filterAdminHierarchyRows);
    searchEl.dataset.filtersReady = '1';

    filterAdminHierarchyRows();
}

function openPrivacy() {
    document.getElementById('privacy-view').classList.add('active');
}

function closePrivacy() {
    document.getElementById('privacy-view').classList.remove('active');
}



/** Home dashboard: infinite auto-scroll for metric cards */
function initStatCarousel() {
    const row = document.getElementById('stat-row');
    const track = document.getElementById('stat-track');
    if (!row || !track || track.dataset.carouselReady === '1') return;

    const originals = Array.from(track.children);
    originals.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
        track.appendChild(clone);
    });

    const gap = 10;
    let loopWidth = 0;
    originals.forEach((card, i) => {
        loopWidth += card.offsetWidth + (i < originals.length - 1 ? gap : 0);
    });
    loopWidth += gap;
    track.style.setProperty('--stat-loop-width', `${loopWidth}px`);
    track.dataset.carouselReady = '1';

    if (location.hash.includes('figmacapture')) {
        track.classList.remove('is-animating');
        track.style.transform = 'translateX(0)';
        return;
    }

    track.classList.add('is-animating');

    let pauseTimer = null;
    const pauseBriefly = () => {
        row.classList.add('is-paused');
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => row.classList.remove('is-paused'), 2800);
    };

    row.addEventListener('pointerdown', pauseBriefly);
    row.addEventListener('touchstart', pauseBriefly, { passive: true });
}



