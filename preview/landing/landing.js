/*
 * landing.js -- academic homepage mockup (/preview/landing/), version 2
 * ---------------------------------------------------------------------------
 * One job: start the live site's particle network behind the sheet.
 *
 * What was deliberately left out, and why:
 *   Version 1 had a hero text reveal and fade-up-on-scroll sections. Emil
 *   Kowalski's animate skill limits scroll reveals to "Marketing surfaces
 *   only. Don't do this to functional UI a user visits daily", and asks
 *   first "should this animate at all?" (animate/SKILL.md step 1;
 *   RECIPES.md "Scroll reveal"). An academic page is read and re-read by
 *   colleagues looking up a paper or an email, so content now appears at
 *   once and nothing moves in the reading column.
 *   GSAP (greensock/gsap-skills, installed): not loaded. Its performance
 *   skill and Emil's "cheapest tool that works" both point to CSS for
 *   simple transitions, and this page has no timelines or scroll scenes.
 *
 * Safety rules are the same as in _layouts/default.html:
 *   - not started when the reader asks for reduced motion
 *     (WCAG 2.2 SC 2.3.3, https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html;
 *     MDN, https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
 *   - guarded so a blocked CDN does not throw
 *   - paused in background tabs (pauseOnBlur)
 * Options use the tsParticles v2 names:
 *   https://particles.js.org/docs/interfaces/tsParticles_Engine.Options_Interfaces_IOptions.IOptions.html
 */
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
            // Same settings as the live homepage, so this mockup changes the
            // page, not the background Adi chose to keep.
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
