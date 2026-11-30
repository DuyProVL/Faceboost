(function() {

    if (window.isDesktopMode()) {
        (() => {
          const waitForBanner = () => new Promise(resolve => {
            const existing = document.querySelector('div[role="banner"]');
            if (existing) return resolve(existing);

            new MutationObserver((mutations, obs) => {
              for (const { addedNodes } of mutations) {
                for (const node of addedNodes) {
                  if (node.nodeType === 1 && node.matches('div[role="banner"]')) {
                    obs.disconnect();
                    return resolve(node);
                  }
                }
              }
            }).observe(document.body, { childList: true, subtree: true });
          });

          const forceFixed = el => {
            if (el?.classList.contains('xixxii4')) {
              el.style.setProperty('position', 'fixed', 'important');
            }
          };

          waitForBanner().then(banner => {
            const style = document.createElement('style');
            style.textContent = `
              div[role="banner"].xixxii4,
              div[role="banner"] .xixxii4 {
                position: fixed !important;
              }
            `;
            document.head.appendChild(style);

            forceFixed(banner);
            banner.querySelectorAll('.xixxii4').forEach(forceFixed);

            new MutationObserver(mutations => {
              for (const m of mutations) {
                if (m.type === 'childList') {
                  m.addedNodes.forEach(n => {
                    forceFixed(n);
                    n.querySelectorAll?.('.xixxii4')?.forEach(forceFixed);
                  });
                } else if (m.type === 'attributes' && m.attributeName === 'class') {
                  forceFixed(m.target);
                }
              }
            }).observe(banner, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
          });
        })();
        return;
    }

    const isPhotoViewer = () => {
        const p = window.location.pathname || '';
        return p.includes('/photo.php') || p.startsWith('/photo/');
    };
    const isMediaFullscreen = () => {
        const p = window.location.pathname || '';
        return isPhotoViewer() || p.startsWith('/reel') || p.startsWith('/stories');
    };
    const isTabletScreen = () =>
        Math.max(window.innerWidth, window.innerHeight) >= 720 || window.innerWidth >= 560;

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
            window._mbFeedScroller.style.removeProperty('padding-bottom');
        } else window._mbFeedScroller = null;
        for (const k of ['_mbFeedNavbar', '_mbFeedTabbar']) {
            const el = window[k];
            if (el?.isConnected) {
                el.style.removeProperty('position');
                el.style.removeProperty('top');
                el.style.removeProperty('bottom');
                el.style.removeProperty('left');
                el.style.removeProperty('width');
                el.style.removeProperty('z-index');
            } else window[k] = null;
        }
        const topControls = document.getElementById('mb-ipad-top-right');
        if (topControls) topControls.style.display = 'none';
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
            if (!isPhotoViewer()) return;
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
            if (isPhotoViewer()) {
                revertOurFeedForcing();
                kickViewerLoop();
            } else {
                scheduleApply();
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

    // --- iPad Tablet Mode Styles & UI ---
    const IPAD_STYLE_ID = 'mb-ipad-tablet-style';
    const ensureIpadStyle = () => {
        if (document.getElementById(IPAD_STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = IPAD_STYLE_ID;
        style.textContent = `
            :root {
                --mb-ipad-bg: #F0F2F5;
                --mb-ipad-surface: #FFFFFF;
                --mb-ipad-border: rgba(0, 0, 0, 0.10);
                --mb-ipad-pill-bg: #E4E6EB;
                --mb-ipad-text: #050505;
                --mb-ipad-muted: #65676B;
                --mb-ipad-accent: #1877F2;
                --mb-ipad-feed-width: 680px;
            }
            html.mb-ipad-dark {
                --mb-ipad-bg: #18191A;
                --mb-ipad-surface: #242526;
                --mb-ipad-border: rgba(255, 255, 255, 0.12);
                --mb-ipad-pill-bg: #3A3B3C;
                --mb-ipad-text: #E4E6EB;
                --mb-ipad-muted: #B0B3B8;
                --mb-ipad-accent: #4599FF;
            }
            html.mb-ipad-amoled {
                --mb-ipad-bg: #000000;
                --mb-ipad-surface: #0D0D0D;
                --mb-ipad-border: rgba(255, 255, 255, 0.14);
                --mb-ipad-pill-bg: #1E1E1E;
            }

            /* Nền xám / tối 2 bên & chống kéo giãn */
            html.mb-ipad-mode,
            html.mb-ipad-mode body {
                background-color: var(--mb-ipad-bg) !important;
                overflow-x: hidden !important;
            }
            html.mb-ipad-mode #screen-root,
            html.mb-ipad-mode [data-mcomponent="MScreen"] {
                background-color: var(--mb-ipad-bg) !important;
            }

            /* Căn giữa cột News Feed chuẩn 680px, tránh ảnh hưởng popup / xem ảnh / Reels */
            html.mb-ipad-mode:not(.mb-ipad-media) div[data-type="vscroller"]:not([role="dialog"] *) {
                max-width: var(--mb-ipad-feed-width) !important;
                width: 100% !important;
                margin-left: auto !important;
                margin-right: auto !important;
                box-sizing: border-box !important;
                background-color: transparent !important;
            }
            html.mb-ipad-mode:not(.mb-ipad-media) div[data-type="vscroller"]:not([role="dialog"] *) > div {
                max-width: var(--mb-ipad-feed-width) !important;
                margin-left: auto !important;
                margin-right: auto !important;
                box-sizing: border-box !important;
            }
            /* Giữ ảnh/video trong thẻ không bị tràn hoặc méo */
            html.mb-ipad-mode:not(.mb-ipad-media) div[data-type="vscroller"]:not([role="dialog"] *) img {
                max-width: 100% !important;
            }
            /* Bo góc nhẹ cho khối bài viết/Stories tạo cảm giác thẻ iPad */
            html.mb-ipad-mode:not(.mb-ipad-media) div[data-type="vscroller"][data-is-pull-to-refresh-allowed="true"] > div > div[data-tracking-duration-id] {
                border-left: 1px solid var(--mb-ipad-border) !important;
                border-right: 1px solid var(--mb-ipad-border) !important;
            }

            /* Thanh Top Bar cố định kiểu iPad */
            html.mb-ipad-mode .mb-ipad-navbar {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                width: 100% !important;
                max-width: 100vw !important;
                height: 54px !important;
                min-height: 54px !important;
                background-color: var(--mb-ipad-surface) !important;
                border-bottom: 1px solid var(--mb-ipad-border) !important;
                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04) !important;
                z-index: 1000 !important;
                padding-left: 14px !important;
                padding-right: 14px !important;
                box-sizing: border-box !important;
                display: flex !important;
                align-items: center !important;
            }
            /* Ẩn các nút mobile cũ bên phải Top Bar khi đã có cụm Search + Messenger kiểu iPad */
            html.mb-ipad-mode .mb-ipad-navbar [role="button"]:not([aria-label*="Facebook"]) {
                opacity: 0 !important;
                pointer-events: none !important;
            }

            /* Cụm nút phải Top Bar: Search bo tròn + Messenger + Settings */
            #mb-ipad-top-right {
                position: fixed !important;
                top: 0 !important;
                right: 14px !important;
                height: 54px !important;
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                z-index: 1004 !important;
                pointer-events: auto !important;
            }
            #mb-ipad-search-pill {
                display: flex !important;
                align-items: center !important;
                gap: 8px !important;
                height: 36px !important;
                width: 220px !important;
                max-width: 34vw !important;
                padding: 0 14px !important;
                border-radius: 999px !important;
                background-color: var(--mb-ipad-pill-bg) !important;
                color: var(--mb-ipad-muted) !important;
                border: none !important;
                font-family: -apple-system, Roboto, sans-serif !important;
                font-size: 14px !important;
                cursor: pointer !important;
                box-sizing: border-box !important;
            }
            #mb-ipad-messenger-btn {
                width: 36px !important;
                height: 36px !important;
                border-radius: 50% !important;
                background-color: var(--mb-ipad-pill-bg) !important;
                color: var(--mb-ipad-text) !important;
                border: none !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                cursor: pointer !important;
                padding: 0 !important;
            }
            /* Xếp nút Cài đặt Faceboost gọn ngay cạnh Messenger */
            html.mb-ipad-mode #custom-settings-btn {
                position: fixed !important;
                top: 9px !important;
                right: 14px !important;
                width: 36px !important;
                height: 36px !important;
                border-radius: 50% !important;
                background-color: var(--mb-ipad-pill-bg) !important;
                z-index: 1005 !important;
                padding: 0 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
            }
            html.mb-ipad-mode #custom-settings-btn svg {
                width: 20px !important;
                height: 20px !important;
            }
            /* Chừa chỗ cho nút Settings nằm ngoài cùng bên phải */
            html.mb-ipad-mode.mb-has-settings-btn #mb-ipad-top-right {
                right: 60px !important;
            }

            /* Thanh Bottom Bar 6 nút căn giữa ở cạnh dưới giống iPad */
            html.mb-ipad-mode .mb-ipad-tabbar {
                position: fixed !important;
                bottom: 0 !important;
                top: auto !important;
                left: 0 !important;
                right: 0 !important;
                width: 100% !important;
                max-width: 100vw !important;
                height: 58px !important;
                min-height: 58px !important;
                background-color: var(--mb-ipad-surface) !important;
                border-top: 1px solid var(--mb-ipad-border) !important;
                box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.05) !important;
                z-index: 1001 !important;
                display: flex !important;
                flex-direction: row !important;
                justify-content: center !important;
                align-items: center !important;
                padding: 0 12px !important;
                box-sizing: border-box !important;
            }
            html.mb-ipad-mode .mb-ipad-tabbar > div {
                max-width: 680px !important;
                width: 100% !important;
                height: 100% !important;
                display: flex !important;
                flex-direction: row !important;
                justify-content: space-around !important;
                align-items: center !important;
                margin: 0 auto !important;
            }
            html.mb-ipad-mode .mb-ipad-tabbar [role="tab"] {
                position: relative !important;
                flex: 1 1 0 !important;
                max-width: 112px !important;
                height: 54px !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 2px !important;
                padding-bottom: 12px !important;
                box-sizing: border-box !important;
            }
            html.mb-ipad-mode .mb-ipad-tabbar [role="tab"][data-mb-label]::after {
                content: attr(data-mb-label);
                position: absolute;
                bottom: 4px;
                left: 0;
                right: 0;
                text-align: center;
                font-family: -apple-system, Roboto, sans-serif;
                font-size: 10px;
                font-weight: 500;
                line-height: 1.1;
                color: var(--mb-ipad-muted);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                pointer-events: none;
            }
            html.mb-ipad-mode .mb-ipad-tabbar [role="tab"][aria-selected="true"][data-mb-label]::after {
                color: var(--mb-ipad-accent);
                font-weight: 600;
            }

            /* Tự ẩn Bottom Bar khi mở bàn phím, xem ảnh, Reels hoặc dialog toàn màn hình */
            html.mb-ipad-hide-bars .mb-ipad-tabbar,
            html.mb-ipad-media .mb-ipad-tabbar,
            html.mb-ipad-media #mb-ipad-top-right,
            html.mb-ipad-media #custom-settings-btn {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    };

    const updateThemeClasses = () => {
        const meta = document.querySelector('meta[name="theme-color"]')?.content?.toLowerCase() || '';
        const isDark = document.documentElement.classList.contains('dark-mode') ||
            document.body?.classList.contains('dark-mode') ||
            (meta && meta !== '#ffffff' && meta !== '#fff' && meta !== 'white');
        const isAmoled = meta === '#000000' || meta === '#000';
        document.documentElement.classList.toggle('mb-ipad-dark', !!isDark);
        document.documentElement.classList.toggle('mb-ipad-amoled', !!isAmoled);
    };

    const getShortTabLabel = (tab) => {
        const raw = (tab.getAttribute('aria-label') || '').trim();
        if (!raw) return '';
        let clean = raw.split(',')[0].split('•')[0].trim();
        clean = clean.replace(/\s*\d+\+?\s*(new|unread|mới|chưa đọc).*$/i, '').trim();
        if (/^home|news feed|bảng feed|trang chủ/i.test(clean)) return /bảng|trang/i.test(clean) ? 'Trang chủ' : 'Home';
        if (/^friends|bạn bè/i.test(clean)) return /bạn/i.test(clean) ? 'Bạn bè' : 'Friends';
        if (/^video|watch|reels/i.test(clean)) return 'Watch';
        if (/^marketplace/i.test(clean)) return 'Marketplace';
        if (/^notifications|thông báo/i.test(clean)) return /thông/i.test(clean) ? 'Thông báo' : 'Notifications';
        if (/^messages|tin nhắn/i.test(clean)) return /tin/i.test(clean) ? 'Tin nhắn' : 'Messages';
        if (/^menu/i.test(clean)) return 'Menu';
        if (/^profile|trang cá nhân/i.test(clean)) return /trang/i.test(clean) ? 'Cá nhân' : 'Profile';
        return clean.length > 14 ? clean.slice(0, 13) + '…' : clean;
    };

    const triggerSearch = (navbar) => {
        const buttons = navbar ? Array.from(navbar.querySelectorAll('[role="button"]')) : [];
        const nativeSearch = buttons.find((b) => {
            const lbl = (b.getAttribute('aria-label') || '').toLowerCase();
            return lbl.includes('search') || lbl.includes('tìm kiếm');
        });
        if (nativeSearch) {
            nativeSearch.click();
        } else {
            window.location.href = 'https://m.facebook.com/search/top/';
        }
    };

    const ensureTopRightControls = (navbar, show) => {
        let box = document.getElementById('mb-ipad-top-right');
        if (!show) {
            if (box) box.style.display = 'none';
            return;
        }
        if (!box) {
            box = document.createElement('div');
            box.id = 'mb-ipad-top-right';
            const isVi = (document.documentElement.lang || navigator.language || '').toLowerCase().startsWith('vi');
            box.innerHTML = `
                <button id="mb-ipad-search-pill" type="button" aria-label="Search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                    <span>${isVi ? 'Tìm kiếm' : 'Search'}</span>
                </button>
                <button id="mb-ipad-messenger-btn" type="button" aria-label="Messenger">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.14 2 11.26c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.14 10-9.26S17.52 2 12 2zm1.06 12.46-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z"/>
                    </svg>
                </button>
            `;
            document.body.appendChild(box);
            box.querySelector('#mb-ipad-search-pill').addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                triggerSearch(window._mbFeedNavbar);
            });
            box.querySelector('#mb-ipad-messenger-btn').addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                window.location.href = 'https://m.facebook.com/messages/';
            });
        }
        box.style.display = 'flex';
        document.documentElement.classList.toggle('mb-has-settings-btn', !!document.getElementById('custom-settings-btn'));
    };

    const isKeyboardOpen = () => {
        const ae = document.activeElement;
        if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable)) return true;
        if (window.visualViewport && window.visualViewport.height < window.innerHeight * 0.78) return true;
        return false;
    };

    const findTabbar = () => {
        const specific = document.querySelector('div[role="tablist"][data-tti-phase="-1"][data-type="container"][data-mcomponent="MContainer"].m');
        if (specific) return specific;
        const candidates = Array.from(document.querySelectorAll('div[role="tablist"]'));
        return candidates.find((el) => el.querySelectorAll('[role="tab"]').length >= 4) || null;
    };

    const applyStyles = () => {
        if (isPhotoViewer()) {
            document.documentElement.classList.add('mb-ipad-media');
            revertOurFeedForcing();
            centerViewerPhoto();
            kickViewerLoop();
            return;
        }

        const ipad = isTabletScreen();
        window.__mbIpadMode = ipad;
        document.documentElement.classList.toggle('mb-ipad-mode', ipad);
        document.documentElement.classList.toggle('mb-ipad-media', isMediaFullscreen());
        document.documentElement.classList.toggle('mb-ipad-hide-bars', isKeyboardOpen());

        if (ipad) {
            ensureIpadStyle();
            updateThemeClasses();
        }

        const navbar = document.querySelector('div[data-tti-phase="-1"][data-mcomponent="MContainer"][data-type="container"][data-focusable="true"].m');
        const tabbar = findTabbar();
        const scroller = document.querySelector('div[data-type="vscroller"][data-is-pull-to-refresh-allowed="true"]') ||
            document.querySelector('div[data-type="vscroller"]:not([role="dialog"] *)');

        const hasLogo = !!navbar?.querySelector('div[aria-label*="Facebook"]');
        const hasTabs = !!(tabbar && tabbar.querySelectorAll('[role="tab"]').length >= 4);

        const navbarHeight = hasLogo ? (ipad ? 54 : (parseFloat(getComputedStyle(navbar).height) || parseFloat(navbar.style.height) || 0)) : 0;
        const tabbarHeight = hasTabs ? (ipad ? 58 : (parseFloat(getComputedStyle(tabbar).height) || parseFloat(tabbar.style.height) || 0)) : 0;

        if (hasLogo) {
            if (ipad) {
                navbar.classList.add('mb-ipad-navbar');
            } else {
                navbar.classList.remove('mb-ipad-navbar');
                Object.assign(navbar.style, {
                    position: 'fixed',
                    top: '0',
                    left: '0',
                    width: '100%',
                    zIndex: '1000',
                    pointerEvents: 'auto'
                });
            }
        }

        if (ipad) {
            ensureTopRightControls(navbar, hasLogo && !isMediaFullscreen());
        } else {
            ensureTopRightControls(null, false);
        }

        if (hasTabs) {
            if (ipad) {
                tabbar.classList.add('mb-ipad-tabbar');
                tabbar.querySelectorAll('[role="tab"]').forEach((tab) => {
                    const lbl = getShortTabLabel(tab);
                    if (lbl && tab.getAttribute('data-mb-label') !== lbl) {
                        tab.setAttribute('data-mb-label', lbl);
                    }
                });
            } else {
                tabbar.classList.remove('mb-ipad-tabbar');
                Object.assign(tabbar.style, {
                    position: 'fixed',
                    top: hasLogo ? navbarHeight + 'px' : '',
                    left: '0',
                    width: '100%',
                    zIndex: '999',
                    pointerEvents: 'auto'
                });
            }
        }

        if (scroller && !isMediaFullscreen()) {
            // Ở iPad Mode, tabbar nằm ở ĐÁY nên phía trên chỉ chừa chỗ cho Top Bar
            const topOffset = ipad ? navbarHeight : (navbarHeight + tabbarHeight);
            const scrollContent = scroller.querySelector(':scope > div:not(.pull-to-refresh-spinner-container)');
            if (scrollContent) {
                scrollContent.style.marginTop = topOffset + 'px';
            } else {
                scroller.style.paddingTop = topOffset + 'px';
            }
            window._mbScrollContent = scrollContent || null;
            window._mbFeedScroller = scroller;
            window._mbFeedOffset = topOffset + 'px';
            scroller.style.paddingBottom = (ipad && hasTabs) ? '74px' : (window.isFeed() ? '0' : '');

            const spinnerContainer = scroller.querySelector('.pull-to-refresh-spinner-container');
            if (spinnerContainer) Object.assign(spinnerContainer.style, { zIndex: '1001' });

            const spinner = scroller.querySelector('.pull-to-refresh-spinner');
            if (spinner) spinner.style.margin = '0 auto';
        }

        window._mbFeedNavbar = hasLogo ? navbar : null;
        window._mbFeedTabbar = hasTabs ? tabbar : null;

        Object.assign(document.body.style, {
            paddingTop: '0',
            marginTop: '0',
            overflow: 'visible',
            height: '100%'
        });
    };

    let rafPending = false;
    const scheduleApply = () => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
            rafPending = false;
            try { applyStyles(); } catch (e) {}
        });
    };

    installViewerNavHook();
    applyStyles();

    window.addEventListener('resize', scheduleApply);
    window.addEventListener('orientationchange', scheduleApply);
    window.addEventListener('focusin', scheduleApply, true);
    window.addEventListener('focusout', scheduleApply, true);
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', scheduleApply);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
        new MutationObserver(updateThemeClasses).observe(themeMeta, {
            attributes: true,
            attributeFilter: ['content']
        });
    }

    new MutationObserver(scheduleApply).observe(document.body, { childList: true, subtree: true });
})();
