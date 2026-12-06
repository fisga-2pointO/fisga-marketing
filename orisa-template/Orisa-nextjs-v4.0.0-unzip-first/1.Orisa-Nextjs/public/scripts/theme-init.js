(function () {
    try {
        var path = window.location.pathname;
        var isDarkRoute = /-dark\/?$/.test(path);
        if (isDarkRoute) {
            document.documentElement.setAttribute("data-bs-theme", "dark");
            return;
        }
        // The header's toggle is gone, so with no way to switch back out of
        // dark mode the theme is fixed to light, ignoring any stored value
        // or OS preference.
        document.documentElement.setAttribute("data-bs-theme", "light");
    } catch (e) {
        document.documentElement.setAttribute("data-bs-theme", "light");
    }
})();
