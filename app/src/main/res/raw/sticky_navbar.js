(function() {

    // =========================================================================
    // DESKTOP WEB -> IPAD TABLET UI MODE v2 (SPA Instant + Live Search + All Tabs)
    // =========================================================================
    if (window.isDesktopMode()) {
        if (window.__mbDesktopIpadInit) return;
        window.__mbDesktopIpadInit = true;
        window.__mbIpadMode = true;

        const isVi = () => (document.documentElement.lang || navigator.language || '').toLowerCase().startsWith('vi');
        const getPath = () => (window.location.pathname || '/').toLowerCase();

        const isHomePath = (p = getPath()) => p === '/' || p === '/home.php';
        const isReelsPath = (p = getPath()) => p.startsWith('/reel') || p.startsWith('/reels');
        const isSubTabWithSidebar = (p = getPath()) =>
            p.startsWith('/friends') ||
            p.startsWith('/marketplace') ||
            p.startsWith('/groups') ||
            p.startsWith('/watch') ||
            p.startsWith('/videos') ||
            p.startsWith('/search') ||
            p.startsWith('/saved') ||
            p.startsWith('/bookmarks') ||
            p.startsWith('/events') ||
            p.startsWith('/gaming');

        // CHỈ ẩn thanh iPad khi xem Ảnh, Stories, Live hoặc Video toàn màn hình (KHÔNG ẩn ở tab Reels)
        const isTrueMediaPath = (p = getPath()) =>
            p.startsWith('/photo') ||
            p.startsWith('/stories') ||
            p.startsWith('/watch/live');

        const STYLE_ID = 'mb-ipad-desktop-style';
        const ensureStyle = () => {
            if (document.getElementById(STYLE_ID)) return;
            const style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = `
                :root {
                    --mb-bg: #F0F2F5;
                    --mb-bar: rgba(255, 255, 255, 0.90);
                    --mb-bar-solid: #FFFFFF;
                    --mb-surface: #FFFFFF;
                    --mb-border: rgba(0, 0, 0, 0.09);
                    --mb-pill: #E4E6EB;
                    --mb-text: #050505;
                    --mb-muted: #65676B;
                    --mb-accent: #1877F2;
                    --mb-topbar-h: 56px;
                    --mb-bottombar-h: 58px;
                }
                html.mb-ipad-dark {
                    --mb-bg: #18191A;
                    --mb-bar: rgba(36, 37, 38, 0.90);
                    --mb-bar-solid: #242526;
                    --mb-surface: #242526;
                    --mb-border: rgba(255, 255, 255, 0.11);
                    --mb-pill: #3A3B3C;
                    --mb-text: #E4E6EB;
                    --mb-muted: #B0B3B8;
                    --mb-accent: #4599FF;
                }
                html.mb-ipad-amoled {
                    --mb-bg: #000000;
                    --mb-bar: rgba(10, 10, 10, 0.92);
                    --mb-bar-solid: #0A0A0A;
                    --mb-surface: #121212;
                    --mb-border: rgba(255, 255, 255, 0.14);
                    --mb-pill: #1E1E20;
                }

                /* ===== 1. THANH TOP BAR GỐC ĐƯỢC BIẾN HÓA THÀNH TOP BAR IPAD ===== */
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"] {
                    position: fixed !important;
                    top: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: var(--mb-topbar-h) !important;
                    background-color: var(--mb-bar) !important;
                    -webkit-backdrop-filter: saturate(180%) blur(18px) !important;
                    backdrop-filter: saturate(180%) blur(18px) !important;
                    border-bottom: 1px solid var(--mb-border) !important;
                    z-index: 9990 !important;
                    overflow: visible !important;
                }
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"] .xixxii4 {
                    position: fixed !important;
                }
                /* Ẩn nền cũ của thanh banner con để dùng nền kính mờ thống nhất */
                html.mb-ipad-desktop:not(.mb-ipad-media) div[role="banner"] > div {
                    background-color: transparent !important;
                    box-shadow: none !important;
                }

                /* Ẩn dãy tab cũ ở giữa thanh trên nhưng vẫn giữ trong DOM để click SPA tức thì */
                html.mb-ipad-desktop .mb-ipad-hidden-nav {
                    position: fixed !important;
                    top: -200px !important;
                    left: 0 !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                    height: 1px !important;
                    overflow: hidden !important;
                }

                /* Ẩn cụm nút phải gốc nhưng giữ tọa độ góc phải để Popover Thông báo & Menu bung đúng vị trí */
                html.mb-ipad-desktop .mb-ipad-hidden-actions {
                    position: fixed !important;
                    top: 8px !important;
                    right: 16px !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                    z-index: 1 !important;
                }
                html.mb-ipad-desktop #custom-settings-btn {
                    display: none !important;
                }

                /* ===== 2. LOGO FACEBOOK IPAD BÊN TRÁI ===== */
                #mb-ipad-logo {
                    position: fixed !important;
                    top: 0 !important;
                    left: 16px !important;
                    height: var(--mb-topbar-h) !important;
                    display: flex !important;
                    align-items: center !important;
                    background: transparent !important;
                    border: none !important;
                    padding: 0 4px !important;
                    margin: 0 !important;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
                    font-size: 27px !important;
                    font-weight: 800 !important;
                    letter-spacing: -1.1px !important;
                    color: var(--mb-accent) !important;
                    cursor: pointer !important;
                    z-index: 10002 !important;
                    user-select: none !important;
                    -webkit-tap-highlight-color: transparent !important;
                    transition: opacity 0.12s ease !important;
                }
                #mb-ipad-logo:active {
                    opacity: 0.65 !important;
                }

                /* ===== 3. THANH TÌM KIẾM THẬT CỦA FACEBOOK ĐẶT GÓC PHẢI (CÓ GỢI Ý TRỰC TIẾP) ===== */
                html.mb-ipad-desktop:not(.mb-ipad-media) .mb-ipad-search-zone {
                    position: fixed !important;
                    top: 0 !important;
                    left: auto !important;
                    right: 106px !important;
                    width: 248px !important;
                    max-width: 40vw !important;
                    min-height: var(--mb-topbar-h) !important;
                    height: auto !important;
                    z-index: 10005 !important;
                    background: transparent !important;
                    overflow: visible !important;
                    transition: width 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
                }
                @media (max-width: 860px) {
                    html.mb-ipad-desktop:not(.mb-ipad-media) .mb-ipad-search-zone {
                        width: 190px !important;
                    }
                }
                html.mb-ipad-desktop:not(.mb-ipad-media) .mb-ipad-search-zone:focus-within {
                    width: 340px !important;
                    max-width: calc(100vw - 122px) !important;
                    z-index: 10020 !important;
                }
                /* Ẩn logo chữ f tròn gốc trong khối search để không trùng với chữ facebook góc trái */
                html.mb-ipad-desktop .mb-ipad-search-zone a[aria-label="Facebook"],
                html.mb-ipad-desktop .mb-ipad-search-zone a[href="/"] > svg,
                html.mb-ipad-desktop .mb-ipad-search-zone a[href="https://www.facebook.com/"] > svg {
                    display: none !important;
                }
                /* Bo tròn gọn ô input tìm kiếm thật */
                html.mb-ipad-desktop .mb-ipad-search-zone label {
                    min-width: 100% !important;
                    border-radius: 999px !important;
                }
                /* Khung gợi ý tìm kiếm bung gọn ngay dưới ô search góc phải */
                html.mb-ipad-desktop .mb-ipad-search-popover {
                    position: fixed !important;
                    top: 4px !important;
                    left: auto !important;
                    right: 106px !important;
                    width: 340px !important;
                    max-width: calc(100vw - 122px) !important;
                    max-height: calc(100dvh - 80px) !important;
                    border-radius: 16px !important;
                    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.24) !important;
                    z-index: 10025 !important;
                    overflow-y: auto !important;
                }

                /* ===== 4. NÚT MESSENGER + CÀI ĐẶT GÓC PHẢI ===== */
                #mb-ipad-top-right {
                    position: fixed !important;
                    top: 0 !important;
                    right: 14px !important;
                    height: var(--mb-topbar-h) !important;
                    display: flex !important;
                    align-items: center !important;
                    gap: 10px !important;
                    z-index: 10002 !important;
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
                    -webkit-tap-highlight-color: transparent !important;
                    transition: transform 0.12s ease, opacity 0.12s ease !important;
                }
                .mb-ipad-icon-btn:active {
                    transform: scale(0.90) !important;
                    opacity: 0.78 !important;
                }

                /* ===== 5. THANH BOTTOM BAR IPAD (6 NÚT CĂN GIỮA CẠNH DƯỚI) ===== */
                #mb-ipad-bottombar {
                    position: fixed !important;
                    bottom: 0 !important;
                    left: 0 !important;
                    right: 0 !important;
                    height: var(--mb-bottombar-h) !important;
                    background-color: var(--mb-bar) !important;
                    -webkit-backdrop-filter: saturate(180%) blur(18px) !important;
                    backdrop-filter: saturate(180%) blur(18px) !important;
                    border-top: 1px solid var(--mb-border) !important;
                    z-index: 9995 !important;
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
                    transition: color 0.15s ease, transform 0.12s ease !important;
                }
                .mb-ipad-tab:active {
                    transform: scale(0.92) !important;
                }
                .mb-ipad-tab.active {
                    color: var(--mb-accent) !important;
                }
                .mb-ipad-tab.active::before {
                    content: '' !important;
                    position: absolute !important;
                    top: 0 !important;
                    left: 24% !important;
                    right: 24% !important;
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

                /* ===== 6. FREESTYLE GIAO DIỆN IPAD CHO TỪNG TAB ===== */

                /* Chừa khoảng đệm đáy để nội dung cuối không bị Bottom Bar che */
                html.mb-ipad-desktop:not(.mb-ipad-media):not(.mb-ipad-reels) body {
                    padding-bottom: 68px !important;
                }

                /* --- TRANG CHỦ: 2 cột căn giữa (Ngang) / 1 cột gọn (Dọc) --- */
                html.mb-ipad-desktop.mb-ipad-home .mb-ipad-home-left-rail {
                    display: none !important;
                }
                html.mb-ipad-desktop.mb-ipad-home .mb-ipad-home-row {
                    max-width: 1100px !important;
                    margin-left: auto !important;
                    margin-right: auto !important;
                    justify-content: center !important;
                    padding-left: 12px !important;
                    padding-right: 12px !important;
                    box-sizing: border-box !important;
                }
                @media (max-width: 900px) {
                    html.mb-ipad-desktop.mb-ipad-home div[role="complementary"] {
                        display: none !important;
                    }
                    html.mb-ipad-desktop.mb-ipad-home div[role="main"] {
                        max-width: 680px !important;
                        margin-left: auto !important;
                        margin-right: auto !important;
                    }
                }

                /* --- REELS: Giữ nguyên Top/Bottom Bar iPad, chỉnh khung video nằm lọt giữa 2 thanh --- */
                html.mb-ipad-desktop.mb-ipad-reels .mb-ipad-sub-sidebar {
                    width: 224px !important;
                    min-width: 224px !important;
                    max-width: 224px !important;
                    border-right: 1px solid var(--mb-border) !important;
                    padding-bottom: 72px !important;
                    box-sizing: border-box !important;
                }
                @media (max-width: 860px) {
                    html.mb-ipad-desktop.mb-ipad-reels .mb-ipad-sub-sidebar {
                        display: none !important;
                    }
                }
                html.mb-ipad-desktop.mb-ipad-reels div[role="main"] {
                    height: calc(100dvh - var(--mb-topbar-h) - var(--mb-bottombar-h)) !important;
                    max-height: calc(100dvh - var(--mb-topbar-h) - var(--mb-bottombar-h)) !important;
                    overflow: hidden !important;
                    box-sizing: border-box !important;
                }
                html.mb-ipad-desktop.mb-ipad-reels div[role="main"] video {
                    border-radius: 14px !important;
                }

                /* --- BẠN BÈ / MARKETPLACE / NHÓM / WATCH / TÌM KIẾM: iPadOS Split-View --- */
                html.mb-ipad-desktop.mb-ipad-subtab .mb-ipad-sub-sidebar {
                    width: 268px !important;
                    min-width: 268px !important;
                    max-width: 268px !important;
                    border-right: 1px solid var(--mb-border) !important;
                    padding-bottom: 74px !important;
                    box-sizing: border-box !important;
                }
                @media (max-width: 860px) {
                    html.mb-ipad-desktop.mb-ipad-subtab .mb-ipad-sub-sidebar {
                        width: 215px !important;
                        min-width: 215px !important;
                        max-width: 215px !important;
                    }
                }
                html.mb-ipad-desktop.mb-ipad-subtab div[role="main"] {
                    padding-bottom: 74px !important;
                    box-sizing: border-box !important;
                }

                /* --- POPOVER THÔNG BÁO & MENU: Dạng thẻ nổi bo góc kiểu iPadOS --- */
                html.mb-ipad-desktop .mb-ipad-popover-dialog {
                    border-radius: 18px !important;
                    max-height: calc(100dvh - 130px) !important;
                    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.24) !important;
                    border: 1px solid var(--mb-border) !important;
                    overflow: hidden !important;
                }

                /* Ẩn mượt menu trong tích tắc khi chạy Silent SPA Relay cho tab Bạn bè */
                html.mb-ipad-silent-menu div[role="dialog"] {
                    opacity: 0 !important;
                    pointer-events: none !important;
                }

                /* Ẩn nút bong bóng "Tin nhắn mới" ở góc dưới phải web Desktop để không đè Bottom Bar */
                html.mb-ipad-desktop div[aria-label="Tin nhắn mới"],
                html.mb-ipad-desktop div[aria-label="New message"],
                html.mb-ipad-desktop div[aria-label="Chat"] {
                    display: none !important;
                }

                /* Ẩn Top Bar & Bottom Bar khi xem ảnh/Stories/Video Fullscreen */
                html.mb-ipad-media #mb-ipad-logo,
                html.mb-ipad-media #mb-ipad-top-right,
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
                hrefMatch: (h) => h === '/' || h === 'https://www.facebook.com/' || /^https:\/\/www\.facebook\.com\/\?sk=/.test(h),
                labelVi: 'Trang chủ',
                labelEn: 'Home',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>'
            },
            {
                key: 'friends',
                url: 'https://www.facebook.com/friends',
                matchPath: (p) => p.startsWith('/friends'),
                hrefMatch: (h) => /\/friends(\/|\?|$)/.test(h),
                labelVi: 'Bạn bè',
                labelEn: 'Friends',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>'
            },
            {
                key: 'watch',
                url: 'https://www.facebook.com/reel/',
                matchPath: (p) => p.startsWith('/watch') || p.startsWith('/videos') || p.startsWith('/reel'),
                hrefMatch: (h) => /\/(watch|reel|reels|videos)(\/|\?|$)/.test(h),
                labelVi: 'Reels',
                labelEn: 'Reels',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12zm-11-2 6-4-6-4v8z"/></svg>'
            },
            {
                key: 'marketplace',
                url: 'https://www.facebook.com/marketplace',
                matchPath: (p) => p.startsWith('/marketplace'),
                hrefMatch: (h) => /\/marketplace(\/|\?|$)/.test(h),
                labelVi: 'Marketplace',
                labelEn: 'Marketplace',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z"/></svg>'
            },
            {
                key: 'notifications',
                url: 'https://www.facebook.com/notifications',
                matchPath: (p) => p.startsWith('/notifications'),
                hrefMatch: () => false,
                labelVi: 'Thông báo',
                labelEn: 'Notifications',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>'
            },
            {
                key: 'menu',
                url: 'https://www.facebook.com/bookmarks',
                matchPath: (p) => p.startsWith('/bookmarks') || p.startsWith('/groups') || p.startsWith('/saved'),
                hrefMatch: () => false,
                labelVi: 'Menu',
                labelEn: 'Menu',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>'
            }
        ];

        // Tìm nút Thông báo / Menu thật bên trong banner gốc của Facebook
        const findBannerActionBtn = (regex) => {
            const banner = document.querySelector('div[role="banner"]');
            if (!banner) return null;
            const btns = banner.querySelectorAll('[role="button"], a[aria-label]');
            for (const el of btns) {
                const lbl = (el.getAttribute('aria-label') || '').trim();
                if (regex.test(lbl)) return el;
            }
            return null;
        };

        const findNotificationBtn = () => findBannerActionBtn(/^(notifications|thông báo)\b/i);
        const findMenuBtn = () => findBannerActionBtn(/^(menu|facebook menu)$/i);

        // Tìm link React SPA gốc để chuyển tab tức thì (0ms reload)
        const findSpaLink = (tab) => {
            const banner = document.querySelector('div[role="banner"]');
            if (banner) {
                const links = banner.querySelectorAll('a[href]');
                for (const a of links) {
                    if (tab.key === 'home' && a.getAttribute('aria-label') === 'Facebook') continue;
                    if (tab.hrefMatch(a.getAttribute('href') || '')) return a;
                }
                if (tab.key === 'home') {
                    const logoLink = banner.querySelector('a[aria-label="Facebook"], a[href="/"]');
                    if (logoLink) return logoLink;
                }
            }
            const navLinks = document.querySelectorAll('div[role="navigation"] a[href]');
            for (const a of navLinks) {
                if (tab.hrefMatch(a.getAttribute('href') || '')) return a;
            }
            return null;
        };

        // Nếu link SPA (như Bạn bè) không có trên thanh tab hiện tại -> mượn link từ Menu gốc trong ~50ms để chuyển trang SPA không reload
        let relayTimer = null;
        const silentMenuRelay = (tab) => {
            const menuBtn = findMenuBtn();
            if (!menuBtn) {
                window.location.href = tab.url;
                return;
            }
            clearTimeout(relayTimer);
            document.documentElement.classList.add('mb-ipad-silent-menu');
            const alreadyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
            if (!alreadyOpen) menuBtn.click();

            const started = Date.now();
            const tryClick = () => {
                const dialogs = document.querySelectorAll('div[role="dialog"]');
                for (const d of dialogs) {
                    const links = d.querySelectorAll('a[href]');
                    for (const a of links) {
                        if (tab.hrefMatch(a.getAttribute('href') || '')) {
                            a.click();
                            setTimeout(() => {
                                document.documentElement.classList.remove('mb-ipad-silent-menu');
                                scheduleLayoutSync();
                            }, 80);
                            return;
                        }
                    }
                }
                if (Date.now() - started < 380) {
                    relayTimer = setTimeout(tryClick, 35);
                } else {
                    if (!alreadyOpen && menuBtn.getAttribute('aria-expanded') === 'true') menuBtn.click();
                    document.documentElement.classList.remove('mb-ipad-silent-menu');
                    window.location.href = tab.url;
                }
            };
            relayTimer = setTimeout(tryClick, 35);
        };

        const setOptimisticActive = (key) => {
            document.querySelectorAll('#mb-ipad-bottombar .mb-ipad-tab').forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.tab === key);
            });
        };

        const navigateTab = (tab) => {
            // 1. Thông báo & Menu: Mở thẳng popover gốc (0ms delay, không reload trang!)
            if (tab.key === 'notifications') {
                const btn = findNotificationBtn();
                if (btn) {
                    btn.click();
                    setTimeout(syncPopoversAndActive, 60);
                    return;
                }
            }
            if (tab.key === 'menu') {
                const btn = findMenuBtn();
                if (btn) {
                    btn.click();
                    setTimeout(syncPopoversAndActive, 60);
                    return;
                }
            }

            // 2. Trang chủ: đang ở Trang chủ mà cuộn xuống thì trượt mượt lên đầu
            if (tab.key === 'home' && isHomePath() && window.scrollY > 15) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setOptimisticActive('home');
                return;
            }

            // Đóng popover Thông báo/Menu nếu đang mở trước khi sang tab khác
            [findNotificationBtn(), findMenuBtn()].forEach((b) => {
                if (b && b.getAttribute('aria-expanded') === 'true') b.click();
            });

            setOptimisticActive(tab.key);

            // 3. Tìm link SPA gốc -> bấm ngay (0ms reload!)
            const spaLink = findSpaLink(tab);
            if (spaLink) {
                spaLink.click();
                setTimeout(scheduleLayoutSync, 120);
                return;
            }

            // 4. Không có sẵn link trên trang hiện tại -> mượn link SPA qua Menu ngầm
            silentMenuRelay(tab);
        };

        const ensureChrome = () => {
            if (!document.body) return;
            const vi = isVi();

            if (!document.getElementById('mb-ipad-logo')) {
                const logo = document.createElement('button');
                logo.id = 'mb-ipad-logo';
                logo.type = 'button';
                logo.setAttribute('aria-label', 'Facebook');
                logo.textContent = 'facebook';
                logo.addEventListener('click', () => navigateTab(TABS[0]));
                document.body.appendChild(logo);
            }

            if (!document.getElementById('mb-ipad-top-right')) {
                const right = document.createElement('div');
                right.id = 'mb-ipad-top-right';
                right.innerHTML = `
                    <button id="mb-ipad-messenger-btn" class="mb-ipad-icon-btn" type="button" aria-label="Messenger">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.14 2 11.26c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.14 10-9.26S17.52 2 12 2zm1.06 12.46-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z"/>
                        </svg>
                    </button>
                    <button id="mb-ipad-settings-btn" class="mb-ipad-icon-btn" type="button" aria-label="Settings">
                        <svg width="20" height="20" viewBox="0 -960 960 960" fill="currentColor">
                            <path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t24 12L590-80H370Zm112-260q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Z"/>
                        </svg>
                    </button>
                `;
                document.body.appendChild(right);
                right.querySelector('#mb-ipad-messenger-btn').addEventListener('click', () => {
                    window.location.href = 'fb-messenger://threads';
                });
                right.querySelector('#mb-ipad-settings-btn').addEventListener('click', () => {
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

        // Gắn class vào 3 khu vực thật của div[role="banner"] (không dựa vào class mã hóa của Meta)
        let bannerObserverInstalled = false;
        const tagBannerZones = () => {
            const banner = document.querySelector('div[role="banner"]');
            if (!banner) return;

            // Giữ banner luôn fixed, chống scripts.js ép về position: absolute
            const forceFixed = (el) => {
                if (el && el.style && el.style.position === 'absolute') {
                    el.style.setProperty('position', 'fixed', 'important');
                }
            };
            forceFixed(banner);
            banner.querySelectorAll('.xixxii4').forEach(forceFixed);

            if (!bannerObserverInstalled) {
                bannerObserverInstalled = true;
                new MutationObserver((muts) => {
                    for (const m of muts) {
                        if (m.type === 'attributes') forceFixed(m.target);
                    }
                }).observe(banner, { attributes: true, subtree: true, attributeFilter: ['style', 'class'] });
            }

            // 1) Khu vực dãy Tab ở giữa -> ẩn offscreen để click SPA
            const navs = Array.from(banner.querySelectorAll('div[role="navigation"]'));
            let centerNav = null;
            let actionsZone = null;

            for (const nav of navs) {
                if (nav.querySelector('a[href="/"], a[href*="/watch"], a[href*="/reel"], a[href*="/marketplace"]')) {
                    centerNav = nav;
                } else if (nav.querySelector('[aria-label*="Menu"], [aria-label*="Thông báo"], [aria-label*="Notifications"], [aria-label*="Messenger"]')) {
                    actionsZone = nav;
                }
            }
            if (!actionsZone) {
                const notif = findNotificationBtn() || findMenuBtn();
                if (notif) {
                    let cur = notif.parentElement;
                    while (cur && cur !== banner && !cur.contains(centerNav) && !cur.querySelector('input[type="search"]')) {
                        if (cur.parentElement === banner || cur.classList.contains('xixxii4')) break;
                        cur = cur.parentElement;
                    }
                    if (cur && cur !== banner && !cur.contains(centerNav)) actionsZone = cur;
                }
            }

            if (centerNav) centerNav.classList.add('mb-ipad-hidden-nav');
            if (actionsZone) actionsZone.classList.add('mb-ipad-hidden-actions');

            // 2) Khu vực Tìm kiếm thật -> đưa sang góc phải Top Bar (giữ nguyên gợi ý trực tiếp!)
            const searchAnchor = banner.querySelector('input[type="search"], input[role="combobox"]') ||
                banner.querySelector('[aria-label*="Tìm kiếm trên Facebook"], [aria-label*="Search Facebook"]');
            if (searchAnchor) {
                let zone = searchAnchor;
                while (zone.parentElement && zone.parentElement !== banner) {
                    const p = zone.parentElement;
                    if ((centerNav && p.contains(centerNav)) || (actionsZone && p.contains(actionsZone))) break;
                    zone = p;
                }
                if (zone && zone !== banner) {
                    zone.classList.add('mb-ipad-search-zone');
                }
            }
        };

        // Đảm bảo danh sách gợi ý tìm kiếm khi đang gõ luôn nằm gọn ngay dưới ô search góc phải
        const alignSearchDropdown = () => {
            document.querySelectorAll('.mb-ipad-search-popover').forEach((el) => {
                if (!el.querySelector('[role="listbox"], ul')) el.classList.remove('mb-ipad-search-popover');
            });
            const listboxes = document.querySelectorAll('[role="listbox"]');
            for (const lb of listboxes) {
                if (lb.closest('.mb-ipad-search-zone')) continue;
                let box = lb;
                while (box && box !== document.body) {
                    const cs = getComputedStyle(box);
                    if (cs.position === 'fixed') break;
                    box = box.parentElement;
                }
                if (box && box !== document.body && !box.closest('div[role="main"]')) {
                    const r = box.getBoundingClientRect();
                    if (r.top < 80 && r.left < 120 && r.width > 180 && r.width < 520) {
                        box.classList.add('mb-ipad-search-popover');
                    }
                }
            }
        };

        const updateTheme = () => {
            const bg = document.body ? getComputedStyle(document.body).backgroundColor : '';
            const m = bg.match(/\d+/g);
            let isDark = document.documentElement.classList.contains('__fb-dark-mode');
            let isAmoled = false;
            if (m && m.length >= 3) {
                const lum = 0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2];
                if (lum < 128) isDark = true;
                if (+m[0] <= 5 && +m[1] <= 5 && +m[2] <= 5) isAmoled = true;
            }
            const meta = document.querySelector('meta[name="theme-color"]')?.content?.toLowerCase() || '';
            if (meta === '#000000' || meta === '#000') { isDark = true; isAmoled = true; }
            document.documentElement.classList.toggle('mb-ipad-dark', isDark);
            document.documentElement.classList.toggle('mb-ipad-amoled', isAmoled);
        };

        const syncPopoversAndActive = () => {
            const path = getPath();
            const notifOpen = findNotificationBtn()?.getAttribute('aria-expanded') === 'true';
            const menuOpen = findMenuBtn()?.getAttribute('aria-expanded') === 'true';

            document.querySelectorAll('#mb-ipad-bottombar .mb-ipad-tab').forEach((btn) => {
                const key = btn.dataset.tab;
                if (notifOpen) {
                    btn.classList.toggle('active', key === 'notifications');
                } else if (menuOpen) {
                    btn.classList.toggle('active', key === 'menu');
                } else {
                    const tab = TABS.find((t) => t.key === key);
                    if (tab) btn.classList.toggle('active', tab.matchPath(path));
                }
            });

            // Làm đẹp popover Thông báo / Menu thành dạng thẻ nổi iPadOS
            document.querySelectorAll('div[role="dialog"]').forEach((d) => {
                const r = d.getBoundingClientRect();
                if (r.width >= 260 && r.width <= 680 && r.top >= 40 && r.top <= 90) {
                    d.classList.add('mb-ipad-popover-dialog');
                }
            });
        };

        const updateBadges = () => {
            const notifBadge = document.querySelector('[data-badge="notifications"]');
            if (!notifBadge) return;
            const notifBtn = findNotificationBtn();
            const lbl = notifBtn?.getAttribute('aria-label') || '';
            const match = lbl.match(/(\d+\+?)/);
            if (match && parseInt(match[1], 10) > 0) {
                notifBadge.textContent = match[1];
                notifBadge.classList.add('show');
            } else {
                notifBadge.classList.remove('show');
            }
        };

        const updatePageLayout = () => {
            const path = getPath();
            const home = isHomePath(path);
            const reels = isReelsPath(path);
            const subtab = !home && !reels && isSubTabWithSidebar(path);

            document.documentElement.classList.toggle('mb-ipad-home', home);
            document.documentElement.classList.toggle('mb-ipad-reels', reels);
            document.documentElement.classList.toggle('mb-ipad-subtab', subtab);

            // Xóa đánh dấu layout cũ khi đổi trang
            document.querySelectorAll('.mb-ipad-home-left-rail').forEach((el) => el.classList.remove('mb-ipad-home-left-rail'));
            document.querySelectorAll('.mb-ipad-home-row').forEach((el) => el.classList.remove('mb-ipad-home-row'));
            document.querySelectorAll('.mb-ipad-sub-sidebar').forEach((el) => el.classList.remove('mb-ipad-sub-sidebar'));

            const main = document.querySelector('div[role="main"]');
            if (!main) return;

            const navs = Array.from(document.querySelectorAll('div[role="navigation"]'));
            for (const nav of navs) {
                if (nav.closest('div[role="banner"], div[role="main"], div[role="complementary"], div[role="dialog"]')) continue;
                const rect = nav.getBoundingClientRect();
                if (rect.width === 0 || rect.height < 180 || rect.left > 140) continue;

                let col = nav;
                while (col.parentElement && col.parentElement !== document.body && !col.parentElement.contains(main)) {
                    col = col.parentElement;
                }
                if (col.parentElement && col.parentElement.contains(main) && col !== main && !col.contains(main)) {
                    if (home) {
                        col.classList.add('mb-ipad-home-left-rail');
                        col.parentElement.classList.add('mb-ipad-home-row');
                    } else if (reels || subtab) {
                        col.classList.add('mb-ipad-sub-sidebar');
                    }
                }
            }

            if (home) {
                const comp = document.querySelector('div[role="complementary"]');
                if (comp && !main.contains(comp) && !comp.contains(main)) {
                    let row = main.parentElement;
                    while (row && row !== document.body && !row.contains(comp)) {
                        row = row.parentElement;
                    }
                    if (row && row !== document.body) row.classList.add('mb-ipad-home-row');
                }
            }
        };

        const checkFullscreenMedia = () => {
            if (document.fullscreenElement || isTrueMediaPath()) return true;
            const dialogs = document.querySelectorAll('div[role="dialog"]');
            for (const d of dialogs) {
                if (d.classList.contains('mb-ipad-popover-dialog')) continue;
                const r = d.getBoundingClientRect();
                if (r.width >= window.innerWidth * 0.94 && r.height >= window.innerHeight * 0.90) {
                    return true;
                }
            }
            return false;
        };

        const checkKeyboard = () => {
            const ae = document.activeElement;
            const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable);
            if (!typing) return false;
            if (window.visualViewport && window.visualViewport.height < window.innerHeight * 0.78) return true;
            return false;
        };

        // Chạy mượt: không làm nghẽn khi đang vuốt cuộn trang
        let isScrolling = false;
        let scrollEndTimer = null;
        let layoutTimer = null;
        let lastPath = '';

        const runFullSync = () => {
            document.documentElement.classList.add('mb-ipad-desktop');
            ensureStyle();
            ensureChrome();
            tagBannerZones();
            updateTheme();
            document.documentElement.classList.toggle('mb-ipad-media', checkFullscreenMedia());
            document.documentElement.classList.toggle('mb-ipad-kb', checkKeyboard());
            syncPopoversAndActive();
            updatePageLayout();
            alignSearchDropdown();
        };

        const scheduleLayoutSync = (delayMs = 160) => {
            if (isScrolling) return;
            clearTimeout(layoutTimer);
            layoutTimer = setTimeout(() => {
                try { runFullSync(); } catch (e) {}
            }, delayMs);
        };

        const onRouteChange = () => {
            const p = getPath();
            if (p !== lastPath) {
                lastPath = p;
                syncPopoversAndActive();
                // Chạy 2 nhịp: ngay lập tức và sau khi React dựng xong cột mới
                scheduleLayoutSync(60);
                setTimeout(() => { try { runFullSync(); } catch (e) {} }, 450);
            }
        };

        window.addEventListener('scroll', () => {
            isScrolling = true;
            clearTimeout(scrollEndTimer);
            scrollEndTimer = setTimeout(() => { isScrolling = false; }, 180);
        }, { passive: true });

        const wrapHistory = (fn) => function(...args) {
            const res = fn.apply(this, args);
            onRouteChange();
            return res;
        };
        history.pushState = wrapHistory(history.pushState);
        history.replaceState = wrapHistory(history.replaceState);
        window.addEventListener('popstate', onRouteChange);
        window.addEventListener('resize', () => scheduleLayoutSync(100));
        window.addEventListener('orientationchange', () => scheduleLayoutSync(150));
        window.addEventListener('fullscreenchange', () => scheduleLayoutSync(40));
        window.addEventListener('focusin', () => {
            document.documentElement.classList.toggle('mb-ipad-kb', checkKeyboard());
            setTimeout(alignSearchDropdown, 80);
        }, true);
        window.addEventListener('focusout', () => {
            setTimeout(() => {
                document.documentElement.classList.toggle('mb-ipad-kb', checkKeyboard());
                alignSearchDropdown();
            }, 120);
        }, true);
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', () => {
                document.documentElement.classList.toggle('mb-ipad-kb', checkKeyboard());
            });
        }
        document.addEventListener('click', () => {
            setTimeout(syncPopoversAndActive, 90);
        }, true);

        const start = () => {
            lastPath = getPath();
            runFullSync();
            updateBadges();

            // Observer nhẹ: chỉ kích hoạt khi có thay đổi lớn và không chạy lúc đang vuốt
            new MutationObserver(() => {
                if (isScrolling) return;
                if (getPath() !== lastPath) {
                    onRouteChange();
                    return;
                }
                if (document.activeElement && document.activeElement.type === 'search') {
                    alignSearchDropdown();
                }
                scheduleLayoutSync(280);
            }).observe(document.body, { childList: true, subtree: true });

            // Cập nhật chấm đỏ thông báo nhẹ nhàng mỗi 2.5 giây
            setInterval(() => {
                if (!isScrolling) {
                    try { updateBadges(); } catch (e) {}
                }
            }, 2500);
        };

        ensureStyle();
        if (document.body) start();
        else document.addEventListener('DOMContentLoaded', start, { once: true });
        return;
    }

    // =========================================================================
    // MOBILE WEB (Giữ nguyên code gốc cho điện thoại)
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
