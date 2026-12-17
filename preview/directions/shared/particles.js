/* Particle background. Configured by data- attributes on #tsparticles; off under reduced motion. */
(function () {
    "use strict";

    function start() {
        var box = document.getElementById("tsparticles");
        var reduce = !!(window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        if (!box || reduce || !window.tsParticles) { return; }

        var d = box.dataset;
        var color = d.color || "#166a8e";
        var opacity = parseFloat(d.opacity || "0.45");

        window.tsParticles.load("tsparticles", {
            fpsLimit: 60,
            pauseOnBlur: true,
            pauseOnOutsideViewport: true,
            detectRetina: true,
            fullScreen: { enable: true, zIndex: -1 },
            particles: {
                number: { value: parseInt(d.count || "46", 10), density: { enable: true, area: 1000 } },
                color: { value: color },
                shape: { type: d.shape || "circle" },
                opacity: { value: opacity },
                size: { value: { min: 1.5, max: 2.5 } },
                links: {
                    enable: d.links !== "false",
                    distance: 140,
                    color: color,
                    opacity: opacity / 2,
                    width: 1
                },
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
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
