(function() {

    // =========================================================================
    // DESKTOP WEB -> IPAD TABLET UI MODE (Xiaomi Pad 5 & Android Tablets)
    // =========================================================================
    if (window.isDesktopMode()) {
        if (window.__mbDesktopIpadInit) return;
        window.__mbDesktopIpadInit = true;
        window.__mbIpadMode = true;

        const isVi = () => (document.documentElement.lang || navigator.language || '').toLowerCase().startsWith('vi');
        const isHomePath = () => {
            const p = window.location.pathname || '/';
            return p === '/' || p === '/home.php';
        };
        const isMediaOverlayPath = () => {
            const p = window.location.pathname || '';
            return p.startsWith('/photo') ||
                p.startsWith('/stories') ||
                p.startsWith('/reel') ||
                p.startsWith('/watch/live');
        };

        const STYLE_ID = 'mb-ipad-desktop-style';
        const ensureStyle = () => {
            if (document.getElementById(STYLE_ID)) return;
            const style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = `
                :root {
                    --mb-bg: #F0F2F5;
                    --mb-bar: #FFFFFF;
                    --mb-border: rgba(0, 0, 0, 0.10);
                    --mb-pill: #E4E6EB;
                    --mb-text: #050505;
                    --mb-muted: #65676B;
                    --mb-accent: #1877F2;
                    --mb-hover: rgba(0, 0, 0, 0.06);
                }
                html.mb-ipad-dark {
                    --mb-bg: #18191A;
                    --mb-bar: #242526;
                    --mb-border: rgba(255, 255, 255, 0.12);
                    --mb-pill: #3A3B3C;
                    --mb-text: #E4E6EB;
                    --mb-muted: #B0B3B8;
                    --mb-accent: #4599FF;
                    --mb-hover: rgba(255, 255, 255, 0.08);
                }
                html.mb-ipad-amoled {
                    --mb-bg: #000000;
                    --mb-bar: #0A0A0A;
                    --mb-border: rgba(255, 255, 255, 0.14);
                    --mb-pill: #1C1C1E;
                }

                /* Giữ thanh banner gốc cố định nhưng ẩn nội dung bên trong để nhường chỗ cho Top Bar iPad */
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"],
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"] .xixxii4 {
                    position: fixed !important;
                }
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"] {
                    top: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: 56px !important;
                    z-index: 90 !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                }
                /* Ẩn nút cài đặt cũ của scripts.js vì đã tích hợp gọn trong Top Bar iPad */
                html.mb-ipad-desktop #custom-settings-btn {
                    display: none !important;
                }

                /* Chừa khoảng trống phía dưới để cuộn bài viết cuối không bị Bottom Bar che */
                html.mb-ipad-desktop:not(.mb-ipad-media) body {
                    padding-bottom: 66px !important;
                }

                /* Trang chủ: ẩn cột menu trái của Desktop để thành bố cục 2 cột căn giữa như iPad */
                html.mb-ipad-desktop.mb-ipad-home .mb-ipad-left-rail {
                    display: none !important;
                }
                html.mb-ipad-desktop.mb-ipad-home .mb-ipad-home-row {
                    max-width: 1080px !important;
                    margin-left: auto !important;
                    margin-right: auto !important;
                    justify-content: center !important;
                }

                /* --- TOP BAR IPAD --- */
                #mb-ipad-topbar {
                    position: fixed !important;
                    top: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: 56px !important;
                    background-color: var(--mb-bar) !important;
                    border-bottom: 1px solid var(--mb-border) !important;
                    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04) !important;
                    z-index: 9998 !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: space-between !important;
                    padding: 0 16px !important;
                    box-sizing: border-box !important;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
                }
                #mb-ipad-logo {
                    background: transparent !important;
                    border: none !important;
                    padding: 4px 6px !important;
                    margin: 0 !important;
                    font-size: 27px !important;
                    font-weight: 800 !important;
                    letter-spacing: -1.1px !important;
                    color: var(--mb-accent) !important;
                    cursor: pointer !important;
                    line-height: 1 !important;
                    user-select: none !important;
                    -webkit-tap-highlight-color: transparent !important;
                }
                #mb-ipad-top-right {
                    display: flex !important;
                    align-items: center !important;
                    gap: 10px !important;
                }
                #mb-ipad-search-form {
                    display: flex !important;
                    align-items: center !important;
                    gap: 8px !important;
                    height: 36px !important;
                    width: 240px !important;
                    max-width: 38vw !important;
                    padding: 0 14px !important;
                    border-radius: 999px !important;
                    background-color: var(--mb-pill) !important;
                    box-sizing: border-box !important;
                }
                #mb-ipad-search-form svg {
                    flex-shrink: 0 !important;
                    color: var(--mb-muted) !important;
                }
                #mb-ipad-search-input {
                    width: 100% !important;
                    height: 100% !important;
                    border: none !important;
                    outline: none !important;
                    background: transparent !important;
                    color: var(--mb-text) !important;
                    font-size: 14px !important;
                    padding: 0 !important;
                    margin: 0 !important;
                }
                #mb-ipad-search-input::placeholder {
                    color: var(--mb-muted) !important;
                }
                .mb-ipad-icon-btn {
                    width: 36px !important;
                    height: 36px !important;
                    border-radius: 50% !important;
                    border: none !important;
                    background-color: var(--mb-pill) !important;
                    color: var(--mb-text) !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    padding: 0 !important;
                    cursor: pointer !important;
                    flex-shrink: 0 !important;
                }
                .mb-ipad-icon-btn:active {
                    opacity: 0.75 !important;
                }

                /* --- BOTTOM BAR IPAD (6 NÚT CĂN GIỮA) --- */
                #mb-ipad-bottombar {
                    position: fixed !important;
                    bottom: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: 58px !important;
                    background-color: var(--mb-bar) !important;
                    border-top: 1px solid var(--mb-border) !important;
                    box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.05) !important;
                    z-index: 9998 !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    padding: 0 8px !important;
                    box-sizing: border-box !important;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
                }
                #mb-ipad-bottom-inner {
                    width: 100% !important;
                    max-width: 720px !important;
                    height: 100% !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: space-around !important;
                }
                .mb-ipad-tab {
                    position: relative !important;
                    flex: 1 1 0 !important;
                    height: 100% !important;
                    background: transparent !important;
                    border: none !important;
                    display: flex !important;
                    flex-direction: column !important;
                    align-items: center !important;
                    justify-content: center !important;
                    gap: 3px !important;
                    color: var(--mb-muted) !important;
                    cursor: pointer !important;
                    padding: 4px 2px !important;
                    box-sizing: border-box !important;
                    -webkit-tap-highlight-color: transparent !important;
                }
                .mb-ipad-tab.active {
                    color: var(--mb-accent) !important;
                }
                .mb-ipad-tab.active::before {
                    content: '' !important;
                    position: absolute !important;
                    top: 0 !important;
                    left: 22% !important;
                    right: 22% !important;
                    height: 3px !important;
                    border-radius: 0 0 3px 3px !important;
                    background-color: var(--mb-accent) !important;
                }
                .mb-ipad-tab-icon {
                    position: relative !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    width: 24px !important;
                    height: 24px !important;
                }
                .mb-ipad-tab-label {
                    font-size: 10.5px !important;
                    font-weight: 500 !important;
                    line-height: 1.1 !important;
                    white-space: nowrap !important;
                    overflow: hidden !important;
                    text-overflow: ellipsis !important;
                    max-width: 100% !important;
                }
                .mb-ipad-tab.active .mb-ipad-tab-label {
                    font-weight: 600 !important;
                }
                .mb-ipad-badge {
                    position: absolute !important;
                    top: -4px !important;
                    right: -8px !important;
                    min-width: 16px !important;
                    height: 16px !important;
                    padding: 0 4px !important;
                    border-radius: 999px !important;
                    background-color: #E41E3F !important;
                    color: #FFFFFF !important;
                    font-size: 10px !important;
                    font-weight: 700 !important;
                    line-height: 16px !important;
                    text-align: center !important;
                    display: none !important;
                    box-sizing: border-box !important;
                }
                .mb-ipad-badge.show {
                    display: inline-block !important;
                }

                /* Tự ẩn thanh điều hướng khi xem ảnh/Reels/Stories toàn màn hình hoặc mở bàn phím */
                html.mb-ipad-media #mb-ipad-topbar,
                html.mb-ipad-media #mb-ipad-bottombar {
                    display: none !important;
                }
                html.mb-ipad-kb #mb-ipad-bottombar {
                    display: none !important;
                }
            `;
            document.head.appendChild(style);
        };

        const TABS = [
            {
                key: 'home',
                url: 'https://www.facebook.com/',
                matchPath: (p) => p === '/' || p === '/home.php',
                bannerHref: (h) => h === '/' || h === 'https://www.facebook.com/' || h === 'https://www.facebook.com/?sk=h_chr',
                labelVi: 'Trang chủ',
                labelEn: 'Home',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>'
            },
            {
                key: 'friends',
                url: 'https://www.facebook.com/friends',
                matchPath: (p) => p.startsWith('/friends'),
                bannerHref: (h) => h.includes('/friends'),
                labelVi: 'Bạn bè',
                labelEn: 'Friends',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>'
            },
            {
                key: 'watch',
                url: 'https://www.facebook.com/watch',
                matchPath: (p) => p.startsWith('/watch') || p.startsWith('/videos'),
                bannerHref: (h) => h.includes('/watch') || h.includes('/videos'),
                labelVi: 'Watch',
                labelEn: 'Watch',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12zm-11-2 6-4-6-4v8z"/></svg>'
            },
            {
                key: 'marketplace',
                url: 'https://www.facebook.com/marketplace',
                matchPath: (p) => p.startsWith('/marketplace'),
                bannerHref: (h) => h.includes('/marketplace'),
                labelVi: 'Marketplace',
                labelEn: 'Marketplace',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z"/></svg>'
            },
            {
                key: 'notifications',
                url: 'https://www.facebook.com/notifications',
                matchPath: (p) => p.startsWith('/notifications'),
                bannerHref: () => false,
                labelVi: 'Thông báo',
                labelEn: 'Notifications',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>'
            },
            {
                key: 'menu',
                url: 'https://www.facebook.com/bookmarks',
                matchPath: (p) => p.startsWith('/bookmarks') || p.startsWith('/groups') || p.startsWith('/saved'),
                bannerHref: () => false,
                labelVi: 'Menu',
                labelEn: 'Menu',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>'
            }
        ];

        const navigateTab = (tab) => {
            if (tab.key === 'home' && isHomePath() && window.scrollY > 10) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const banner = document.querySelector('div[role="banner"]');
            if (banner) {
                const links = Array.from(banner.querySelectorAll('a[href]'));
                const found = links.find((a) => {
                    const href = a.getAttribute('href') || '';
                    return tab.bannerHref(href);
                });
                if (found) {
                    found.click();
                    return;
                }
            }
            window.location.href = tab.url;
        };

        const ensureBars = () => {
            if (!document.body) return;
            const vi = isVi();

            if (!document.getElementById('mb-ipad-topbar')) {
                const topbar = document.createElement('div');
                topbar.id = 'mb-ipad-topbar';
                topbar.innerHTML = `
                    <button id="mb-ipad-logo" type="button" aria-label="Facebook">facebook</button>
                    <div id="mb-ipad-top-right">
                        <form id="mb-ipad-search-form" role="search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                            </svg>
                            <input id="mb-ipad-search-input" type="search" autocomplete="off" placeholder="${vi ? 'Tìm kiếm trên Facebook' : 'Search Facebook'}" />
                        </form>
                        <button id="mb-ipad-messenger-btn" class="mb-ipad-icon-btn" type="button" aria-label="Messenger">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.14 2 11.26c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.14 10-9.26S17.52 2 12 2zm1.06 12.46-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z"/>
                            </svg>
                        </button>
                        <button id="mb-ipad-settings-btn" class="mb-ipad-icon-btn" type="button" aria-label="Settings">
                            <svg width="20" height="20" viewBox="0 -960 960 960" fill="currentColor">
                                <path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm112-260q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Z"/>
                            </svg>
                        </button>
                    </div>
                `;
                document.body.appendChild(topbar);

                topbar.querySelector('#mb-ipad-logo').addEventListener('click', () => navigateTab(TABS[0]));
                topbar.querySelector('#mb-ipad-search-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const input = topbar.querySelector('#mb-ipad-search-input');
                    const q = (input.value || '').trim();
                    input.blur();
                    if (q) {
                        window.location.href = 'https://www.facebook.com/search/top/?q=' + encodeURIComponent(q);
                    } else {
                        window.location.href = 'https://www.facebook.com/search/top/';
                    }
                });
                topbar.querySelector('#mb-ipad-messenger-btn').addEventListener('click', () => {
                    window.location.href = 'fb-messenger://threads';
                });
                topbar.querySelector('#mb-ipad-settings-btn').addEventListener('click', () => {
                    if (window.FaceboostPage) {
                        window.FaceboostPage.postMessage(JSON.stringify({ call: 'openSettings' }));
                    } else {
                        window.SettingsBridge?.onSettingsToggle?.();
                    }
                });
            }

            if (!document.getElementById('mb-ipad-bottombar')) {
                const bottombar = document.createElement('nav');
                bottombar.id = 'mb-ipad-bottombar';
                const inner = document.createElement('div');
                inner.id = 'mb-ipad-bottom-inner';

                TABS.forEach((tab) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'mb-ipad-tab';
                    btn.dataset.tab = tab.key;
                    btn.innerHTML = `
                        <span class="mb-ipad-tab-icon">
                            ${tab.svg}
                            <span class="mb-ipad-badge" data-badge="${tab.key}"></span>
                        </span>
                        <span class="mb-ipad-tab-label">${vi ? tab.labelVi : tab.labelEn}</span>
                    `;
                    btn.addEventListener('click', () => navigateTab(tab));
                    inner.appendChild(btn);
                });

                bottombar.appendChild(inner);
                document.body.appendChild(bottombar);
            }
        };

        const updateTheme = () => {
            const bg = document.body ? getComputedStyle(document.body).backgroundColor : '';
            const m = bg.match(/\d+/g);
            let isDark = document.documentElement.classList.contains('__fb-dark-mode');
            let isAmoled = false;
            if (m && m.length >= 3) {
                const lum = (0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2]);
                if (lum < 128) isDark = true;
                if (+m[0] <= 5 && +m[1] <= 5 && +m[2] <= 5) isAmoled = true;
            }
            const meta = document.querySelector('meta[name="theme-color"]')?.content?.toLowerCase() || '';
            if (meta === '#000000' || meta === '#000') { isDark = true; isAmoled = true; }
            document.documentElement.classList.toggle('mb-ipad-dark', isDark);
            document.documentElement.classList.toggle('mb-ipad-amoled', isAmoled);
        };

        const updateActiveTabAndBadges = () => {
            const path = window.location.pathname || '/';
            document.querySelectorAll('#mb-ipad-bottombar .mb-ipad-tab').forEach((btn) => {
                const tab = TABS.find((t) => t.key === btn.dataset.tab);
                if (tab) btn.classList.toggle('active', tab.matchPath(path));
            });

            // Đồng bộ số chấm đỏ thông báo từ banner gốc của Facebook
            const banner = document.querySelector('div[role="banner"]');
            if (!banner) return;
            const notifBadge = document.querySelector('[data-badge="notifications"]');
            if (notifBadge) {
                const notifBtn = Array.from(banner.querySelectorAll('[role="button"], a')).find((el) => {
                    const lbl = (el.getAttribute('aria-label') || '').toLowerCase();
                    return lbl.includes('notification') || lbl.includes('thông báo');
                });
                const lbl = notifBtn?.getAttribute('aria-label') || '';
                const match = lbl.match(/(\d+\+?)/);
                if (match && parseInt(match[1], 10) > 0) {
                    notifBadge.textContent = match[1];
                    notifBadge.classList.add('show');
                } else {
                    notifBadge.classList.remove('show');
                }
            }
        };

        const updateTwoColumnHome = () => {
            const home = isHomePath();
            document.documentElement.classList.toggle('mb-ipad-home', home);

            // Xóa đánh dấu cũ khi rời Trang chủ để Bạn bè / Marketplace / Nhóm hiện đủ menu con
            if (!home) {
                document.querySelectorAll('.mb-ipad-left-rail').forEach((el) => el.classList.remove('mb-ipad-left-rail'));
                document.querySelectorAll('.mb-ipad-home-row').forEach((el) => el.classList.remove('mb-ipad-home-row'));
                return;
            }

            const main = document.querySelector('div[role="main"]');
            if (!main) return;

            // Ẩn an toàn cột điều hướng bên trái (chỉ khi không chứa main)
            const navs = Array.from(document.querySelectorAll('div[role="navigation"]'));
            for (const nav of navs) {
                if (nav.closest('div[role="banner"], div[role="main"], div[role="complementary"], div[role="dialog"]')) continue;
                const rect = nav.getBoundingClientRect();
                if (rect.width === 0 || rect.height < 200 || rect.left > 140) continue;
                let col = nav;
                while (col.parentElement && col.parentElement !== document.body && !col.parentElement.contains(main)) {
                    col = col.parentElement;
                }
                if (col.parentElement && col.parentElement.contains(main) && col !== main && !col.contains(main)) {
                    col.classList.add('mb-ipad-left-rail');
                    col.parentElement.classList.add('mb-ipad-home-row');
                }
            }

            // Căn giữa hàng chứa 2 cột (News Feed + Cột phải)
            const comp = document.querySelector('div[role="complementary"]');
            if (comp && !main.contains(comp) && !comp.contains(main)) {
                let row = main.parentElement;
                while (row && row !== document.body && !row.contains(comp)) {
                    row = row.parentElement;
                }
                if (row && row !== document.body) {
                    row.classList.add('mb-ipad-home-row');
                }
            }
        };

        const isFullscreenMediaDialog = () => {
            if (document.fullscreenElement) return true;
            if (isMediaOverlayPath()) return true;
            const dialogs = document.querySelectorAll('div[role="dialog"]');
            for (const d of dialogs) {
                const r = d.getBoundingClientRect();
                if (r.width >= window.innerWidth * 0.92 && r.height >= window.innerHeight * 0.88) {
                    return true;
                }
            }
            return false;
        };

        const isKeyboardVisible = () => {
            const ae = document.activeElement;
            const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable);
            if (!typing) return false;
            if (window.visualViewport && window.visualViewport.height < window.innerHeight * 0.78) return true;
            return false;
        };

        const sync = () => {
            document.documentElement.classList.add('mb-ipad-desktop');
            ensureStyle();
            ensureBars();
            updateTheme();
            document.documentElement.classList.toggle('mb-ipad-media', isFullscreenMediaDialog());
            document.documentElement.classList.toggle('mb-ipad-kb', isKeyboardVisible());
            updateActiveTabAndBadges();
            updateTwoColumnHome();
        };

        let scheduled = false;
        const scheduleSync = () => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                try { sync(); } catch (e) {}
            });
        };

        const wrapHistory = (fn) => function(...args) {
            const res = fn.apply(this, args);
            scheduleSync();
            return res;
        };
        history.pushState = wrapHistory(history.pushState);
        history.replaceState = wrapHistory(history.replaceState);
        window.addEventListener('popstate', scheduleSync);
        window.addEventListener('resize', scheduleSync);
        window.addEventListener('orientationchange', scheduleSync);
        window.addEventListener('fullscreenchange', scheduleSync);
        window.addEventListener('focusin', scheduleSync, true);
        window.addEventListener('focusout', scheduleSync, true);
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', scheduleSync);
        }

        if (document.body) {
            sync();
            new MutationObserver(scheduleSync).observe(document.body, { childList: true, subtree: true });
        } else {
            document.addEventListener('DOMContentLoaded', () => {
                sync();
                new MutationObserver(scheduleSync).observe(document.body, { childList: true, subtree: true });
            }, { once: true });
        }
        return;
    }

    // =========================================================================
    // MOBILE WEB (Giữ nguyên code gốc cho điện thoại, không đụng layout)
    // =========================================================================
    const isPhotoViewer = () => window.location.pathname.includes('/photo.php');

    const revertOurFeedForcing = () => {
        const s = document.body.style;
        if (s.paddingTop === '0px') s.paddingTop = '';
        if (s.marginTop === '0px') s.marginTop = '';
        if (s.overflow === 'visible') s.overflow = '';
        if (s.height === '100%') s.height = '';
        const off = window._mbFeedOffset;
        if (window._mbScrollContent?.isConnected) {
            if (!off || window._mbScrollContent.style.marginTop === off)
                window._mbScrollContent.style.removeProperty('margin-top');
        } else window._mbScrollContent = null;
        if (window._mbFeedScroller?.isConnected) {
            if (!off || window._mbFeedScroller.style.paddingTop === off)
                window._mbFeedScroller.style.removeProperty('padding-top');
        } else window._mbFeedScroller = null;
        for (const k of ['_mbFeedNavbar', '_mbFeedTabbar']) {
            const el = window[k];
            if (el?.isConnected) {
                el.style.removeProperty('position');
                el.style.removeProperty('top');
                el.style.removeProperty('left');
                el.style.removeProperty('width');
                el.style.removeProperty('z-index');
            } else window[k] = null;
        }
    };

    const centerViewerPhoto = () => {
        const img = document.querySelector('.hscroller img');
        const sc = document.querySelector('.hscroller');
        if (!img || !sc) return;
        if (!img.complete || !img.naturalWidth || !img.clientWidth) {
            if (!img._mbCenterHook) {
                img._mbCenterHook = true;
                img.addEventListener('load', () => {
                    img._mbCenterN = 0;
                    centerViewerPhoto();
                }, { once: true });
            }
            const hr = img.parentElement?.getBoundingClientRect();
            if (hr && hr.height > 0) {
                const outTop = hr.top < 0, outBottom = hr.bottom > window.innerHeight;
                if (outTop || outBottom)
                    sc.scrollTop = Math.max(0, Math.round(hr.top + sc.scrollTop - (window.innerHeight - hr.height) / 2 + 10));
            }
            return;
        }
        const cs = getComputedStyle(img);
        const natH = img.clientWidth * img.naturalHeight / img.naturalWidth;
        if (parseFloat(cs.bottom) < 0 && img.clientHeight > natH * 1.05) {
            img.style.setProperty('height', 'auto', 'important');
            img.style.setProperty('bottom', 'auto', 'important');
        }
        const r = img.getBoundingClientRect();
        if (r.height <= 0) return;
        const outTop = r.top < 0, outBottom = r.bottom > window.innerHeight;
        if (!outTop && !outBottom) return;
        sc.scrollTop = Math.max(0, Math.round(r.top + sc.scrollTop - (window.innerHeight - r.height) / 2 + 10));
        img._mbCenterN = (img._mbCenterN || 0) + 1;
        if (img._mbCenterN < 5) requestAnimationFrame(() => centerViewerPhoto());
    };

    const kickViewerLoop = () => {
        if (window._mbLoopId === location.href) return;
        window._mbLoopId = location.href;
        let f = 0;
        const step = () => {
            try { centerViewerPhoto(); } catch (e) {}
            if (!window.location.pathname.includes('/photo.php')) return;
            if (++f < 30) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        setTimeout(() => {
            try {
                const img = document.querySelector('.hscroller img');
                if (img) img._mbCenterN = 0;
                centerViewerPhoto();
            } catch (e) {}
        }, 600);
    };

    const installViewerNavHook = () => {
        if (window._mbNavHook) return;
        window._mbNavHook = true;
        const check = () => {
            if (window.location.pathname.includes('/photo.php')) {
                revertOurFeedForcing();
                kickViewerLoop();
            }
        };
        const wrap = (fn) => function(...a) {
            const r = fn.apply(this, a);
            try { check(); } catch (e) {}
            return r;
        };
        history.pushState = wrap(history.pushState);
        history.replaceState = wrap(history.replaceState);
        window.addEventListener('popstate', check);
    };

    const applyStyles = () => {
        if (isPhotoViewer()) {
            revertOurFeedForcing();
            centerViewerPhoto();
            kickViewerLoop();
            return;
        }
        const navbar = document.querySelector('div[data-tti-phase="-1"][data-mcomponent="MContainer"][data-type="container"][data-focusable="true"].m');
        const tabbar = document.querySelector('div[role="tablist"][data-tti-phase="-1"][data-type="container"][data-mcomponent="MContainer"].m');
        const scroller = document.querySelector('div[data-type="vscroller"][data-is-pull-to-refresh-allowed="true"]');

        const hasLogo = navbar?.querySelector('div[aria-label*="Facebook"]');
        const hasFeed = tabbar?.querySelector('div[aria-label*="feed"]');
        const navbarHeight = navbar ? parseFloat(getComputedStyle(navbar).height) || parseFloat(navbar.style.height) || 0 : 0;
        const tabbarHeight = tabbar ? parseFloat(getComputedStyle(tabbar).height) || parseFloat(tabbar.style.height) || 0 : 0;

        if (hasLogo) Object.assign(navbar.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            zIndex: '1000',
            pointerEvents: 'auto'
        });

        if (hasFeed) Object.assign(tabbar.style, {
            position: 'fixed',
            top: hasLogo ? navbarHeight + 'px' : '',
            left: '0',
            width: '100%',
            zIndex: '999',
            pointerEvents: 'auto'
        });

        if (scroller) {
            const offset = (hasLogo ? navbarHeight : 0) + (hasFeed ? tabbarHeight : 0);
            const scrollContent = scroller.querySelector(':scope > div:not(.pull-to-refresh-spinner-container)');
            scrollContent ? scrollContent.style.marginTop = offset + 'px' : scroller.style.paddingTop = offset + 'px';
            window._mbScrollContent = scrollContent || null;
            window._mbFeedScroller = scroller;
            window._mbFeedOffset = offset + 'px';
            if (window.isFeed()) scroller.style.paddingBottom = '0';

            const spinnerContainer = scroller.querySelector('.pull-to-refresh-spinner-container');
            if (spinnerContainer) Object.assign(spinnerContainer.style, { zIndex: '1001' });

            const spinner = scroller.querySelector('.pull-to-refresh-spinner');
            if (spinner) spinner.style.margin = '0 auto';
        }
        if (hasLogo) window._mbFeedNavbar = navbar; else window._mbFeedNavbar = null;
        if (hasFeed) window._mbFeedTabbar = tabbar; else window._mbFeedTabbar = null;

        Object.assign(document.body.style, {
            paddingTop: '0',
            marginTop: '0',
            overflow: 'visible',
            height: '100%'
        });
    };

    installViewerNavHook();
    applyStyles();
    new MutationObserver(() => { if (isPhotoViewer() || window.location.pathname === '/') applyStyles(); }).observe(document.body, { childList: true, subtree: true });
})();
