// Collapsing toolbar: disabled in iPad Tablet Mode so Top Bar & Bottom Bar stay pinned cleanly.
(function() {
    if (window.__mbCollapsingToolbar) return;
    window.__mbCollapsingToolbar = true;

    const THRESHOLD = 6;
    let hidden = false;

    const desktop = () => window.isDesktopMode && window.isDesktopMode();
    const bars = () => (desktop() ? [...document.querySelectorAll('div[role="banner"] .xixxii4')]
        : [window._mbFeedNavbar, window._mbFeedTabbar]).filter(b => b && b.isConnected);
    const barHeight = (els) => desktop()
        ? Math.max(0, ...els.map(el => el.offsetHeight))
        : els.reduce((h, el) => h + el.offsetHeight, 0);

    const setHidden = (hide) => {
        const els = bars();
        if (!els.length) return;
        const total = barHeight(els);
        els.forEach(el => {
            el.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
            el.style.transform = hide ? `translateY(-${total}px)` : '';
            el.style.opacity = hide ? '0' : '';
        });
        hidden = hide;
    };

    let prev = 0;
    window.addEventListener('scroll', () => {
        if (window.__mbIpadMode) return;
        if (window.location.pathname.includes('/photo.php')) return;
        const top = document.scrollingElement ? document.scrollingElement.scrollTop : window.scrollY;
        const dy = top - prev;
        if (top <= 0) { prev = top; if (hidden) setHidden(false); return; }
        if (Math.abs(dy) < THRESHOLD) return;
        prev = top;
        const h = barHeight(bars());
        if (dy > 0 && top > h && !hidden) setHidden(true);
        else if (dy < 0 && hidden) setHidden(false);
    }, { passive: true });
})();
