const GA_ID = import.meta.env.VITE_GA_ID;

export function initAnalytics(router) {
    if (!GA_ID || typeof window === 'undefined') return;

    // 1. Подключаем скрипт gtag.js
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    // 2. Инициализируем dataLayer
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }
    window.gtag = gtag;

    gtag('js', new Date());
    // Отключаем автоматический первый page_view, чтобы избежать дублирования с router.afterEach
    gtag('config', GA_ID, { send_page_view: false });

    // 3. Фиксируем каждый переход между страницами и проектами
    router.afterEach((to) => {
        gtag('event', 'page_view', {
            page_title: document.title,
            page_path: to.fullPath,
            page_location: window.location.href
        });
    });
}

// Хелпер для отслеживания целевых действий (клики по Telegram, WhatsApp, кейсам)
export function trackEvent(eventName, params = {}) {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }
}