/* Marks the thumb tab of the section being read (aria-current). */
(function () {
    "use strict";
    var tabs = document.querySelectorAll('.thumbs a[href^="#"]');
    if (!tabs.length || !("IntersectionObserver" in window)) { return; }
    var byId = {};
    tabs.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) { return; }
            tabs.forEach(function (a) { a.removeAttribute("aria-current"); });
            byId[e.target.id].setAttribute("aria-current", "true");
        });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) { io.observe(el); } });
})();
