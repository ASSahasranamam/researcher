(function () {
    "use strict";

    function startParticles() {
        var reduceMotion = !!(window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        if (reduceMotion || !window.tsParticles) { return; }
        window.tsParticles.load("tsparticles", {
            fpsLimit: 60,
            pauseOnBlur: true,
            pauseOnOutsideViewport: true,
            detectRetina: true,
            particles: {
                number: { value: 46, density: { enable: true, area: 1000 } },
                color: { value: "#166a8e" },
                shape: { type: "circle" },
                opacity: { value: 0.45 },
                size: { value: { min: 1.5, max: 2.5 } },
                links: { enable: true, distance: 140, color: "#166a8e", opacity: 0.22, width: 1 },
                move: { enable: true, speed: 0.6, direction: "none", outModes: { default: "out" } }
            },
            interactivity: {
                detectsOn: "window",
                events: {
                    onHover: { enable: true, mode: "repulse" },
                    onClick: { enable: true, mode: "push" },
                    resize: true
                },
                modes: { repulse: { distance: 100, duration: 0.4 }, push: { quantity: 4 } }
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startParticles);
    } else {
        startParticles();
    }
})();
