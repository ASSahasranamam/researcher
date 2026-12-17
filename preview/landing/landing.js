/*
 * landing.js -- behaviour for the landing page mockup (/preview/landing/)
 * ---------------------------------------------------------------------------
 * Three small jobs, no dependencies besides tsParticles (already used by the
 * live site). Plain ES5 so it runs as-is in any browser Jekyll serves to.
 *
 *  1. Hero text reveal: adds .is-shown to the hero's lines on load, which
 *     plays the transitions.dev "Texts reveal" stagger defined in
 *     landing.css. Source: transitions.dev, free/texts-reveal.md (npm
 *     transitions-dev 0.3.0), https://transitions.dev
 *  2. Section reveal: each .reveal block fades up once, the first time it
 *     enters the viewport, then the observer forgets it. Source: Emil
 *     Kowalski, skills/animate/RECIPES.md "Scroll reveal" ("Fire it once --
 *     re-animating on every scroll-by is an interface fighting its reader"),
 *     https://github.com/emilkowalski/skills
 *     API: MDN, Intersection Observer API,
 *     https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
 *  3. Particle network: the live site's tsParticles field, recoloured for the
 *     dark bands. Not started under prefers-reduced-motion, and guarded so a
 *     blocked CDN does not throw (same safety rules as _layouts/default.html,
 *     WCAG 2.2 SC 2.3.3 and 2.2.2).
 *     Options: tsParticles v2 reference,
 *     https://particles.js.org/docs/interfaces/tsParticles_Engine.Options_Interfaces_IOptions.IOptions.html
 */
(function () {
    "use strict";

    var reduceMotion = !!(window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    // ---- 1. Hero reveal -----------------------------------------------------
    // Two animation frames: the first lets the browser paint the hidden
    // starting state, the second flips to the shown state so the CSS
    // transition actually runs (a same-frame class change would skip it).
    // Ref: MDN, "Using CSS transitions" (transitions need a start state)
    // https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions
    function showHero() {
        var copy = document.querySelector(".hero-copy");
        var fig = document.querySelector(".hero-figure");
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                if (copy) { copy.classList.add("is-shown"); }
                if (fig) { fig.classList.add("is-shown"); }
            });
        });
    }

    // ---- 2. Section reveal --------------------------------------------------
    function setupReveal() {
        var items = document.querySelectorAll(".reveal");
        // No IntersectionObserver (very old browsers): just show everything.
        if (!("IntersectionObserver" in window)) {
            for (var i = 0; i < items.length; i++) { items[i].classList.add("is-shown"); }
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            // Items that enter together (e.g. the three Approach steps or the
            // program rows) get a 60ms stagger, inside Emil's 30-80ms range.
            var n = 0;
            entries.forEach(function (e) {
                if (!e.isIntersecting) { return; }
                var el = e.target;
                el.style.transitionDelay = (reduceMotion ? 0 : n * 60) + "ms";
                el.classList.add("is-shown");
                io.unobserve(el); // once only
                n++;
            });
        }, {
            // Start a little before the block is fully on screen, so the
            // reader never waits on an empty area (Motion's useInView uses
            // a similar -100px margin in Emil's recipe).
            rootMargin: "0px 0px -8% 0px",
            threshold: 0.12
        });
        for (var j = 0; j < items.length; j++) { io.observe(items[j]); }
    }

    // ---- 3. Particles -------------------------------------------------------
    function startParticles() {
        if (reduceMotion || !window.tsParticles) { return; }
        window.tsParticles.load("tsparticles", {
            fpsLimit: 60,
            pauseOnBlur: true,             // stop in background tabs
            pauseOnOutsideViewport: true,
            detectRetina: true,
            particles: {
                // A little denser than the live site (46): on the dark
                // ground the field is the hero's main image, not a margin
                // decoration. Colour = the glow tint of the signature blue.
                number: { value: 70, density: { enable: true, area: 1000 } },
                color: { value: "#7cc7e6" },
                shape: { type: "circle" },
                opacity: { value: { min: 0.35, max: 0.8 } },
                size: { value: { min: 1.2, max: 2.6 } },
                links: { enable: true, distance: 150, color: "#7cc7e6", opacity: 0.2, width: 1 },
                // Same slow drift as the live site (0.6), so it reads as
                // ambient, never as something to watch.
                move: { enable: true, speed: 0.6, direction: "none", outModes: { default: "out" } }
            },
            interactivity: {
                // The canvas ignores the pointer (it sits under the page), so
                // hover is read from the window, as on the live site.
                detectsOn: "window",
                events: {
                    onHover: { enable: true, mode: "grab" },
                    onClick: { enable: true, mode: "push" },
                    resize: true
                },
                modes: {
                    // "grab" draws links from the pointer to nearby points: a
                    // quieter response than the live site's repulse.
                    grab: { distance: 170, links: { opacity: 0.45 } },
                    push: { quantity: 3 }
                }
            }
        });
    }

    function init() {
        showHero();
        setupReveal();
        startParticles();
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
