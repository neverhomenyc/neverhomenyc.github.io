(function () {
    var toggle = document.getElementById('navToggle');
    var navbar = document.getElementById('navbarMenu');
    if (!toggle || !navbar) return;

    function closeMenu() {
        navbar.classList.remove('navbar-open');
        toggle.classList.remove('navtoggle-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    function toggleMenu() {
        var open = navbar.classList.toggle('navbar-open');
        toggle.classList.toggle('navtoggle-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', toggleMenu);

    navbar.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
        if (!navbar.contains(e.target) && !toggle.contains(e.target)) {
            closeMenu();
        }
    });
})();
