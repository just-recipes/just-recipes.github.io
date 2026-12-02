(function () {
    const STORAGE_KEY = 'theme';

    function getPreferredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'light' || saved === 'dark') {
                return saved;
            }
        } catch {
            // Ignore storage errors in restricted contexts
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            const isDark = theme === 'dark';
            toggle.textContent = isDark ? '☀ Light' : '☾ Dark';
            toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            toggle.setAttribute('aria-pressed', String(isDark));
        }
    }

    applyTheme(getPreferredTheme());

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(getPreferredTheme());

        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
                const next = current === 'dark' ? 'light' : 'dark';
                try {
                    localStorage.setItem(STORAGE_KEY, next);
                } catch {
                    // Ignore storage errors in restricted contexts
                }
                applyTheme(next);
            });
        }
    });

    // Keep theme in sync when navigating via browser back/forward cache
    window.addEventListener('pageshow', () => {
        applyTheme(getPreferredTheme());
    });
})();
