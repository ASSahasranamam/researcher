/*
 * molecules.js -- "sometimes chemistry" layer for the particle background.
 * ---------------------------------------------------------------------------
 * Every so often (first after ~5 s, then every 12-20 s) a small skeletal
 * formula fades in on the graph paper, in the same signature blue and the
 * same dot + thin-line style as the tsParticles network, as if the drifting
 * points had briefly clicked together into a molecule. It holds, then fades
 * back out. One molecule at a time, never over the writing column.
 *
 * The three molecules are picked for Adi:
 *   - Benzene      : the archetypal aromatic ring (Kekule structure).
 *   - Adenine      : a DNA base, a nod to the DNA-repair work.
 *   - Caffeine     : 1,3,7-trimethylxanthine, for the pour-over habit.
 * Structures and atom numbering follow the purine convention (N1..N9, with
 * the pyrimidine ring fused to the imidazole ring at C4-C5):
 *   Adenine  -- PubChem CID 190,  https://pubchem.ncbi.nlm.nih.gov/compound/190
 *   Caffeine -- PubChem CID 2519, https://pubchem.ncbi.nlm.nih.gov/compound/2519
 *   Benzene  -- PubChem CID 241,  https://pubchem.ncbi.nlm.nih.gov/compound/241
 * Drawing conventions (implicit carbons, heteroatoms labelled, bond ends
 * trimmed around a label, the second line of a ring double bond drawn inside
 * the ring) follow IUPAC "Graphical representation standards for chemical
 * structure diagrams" (Brecher, Pure Appl. Chem. 2008, 80(2), 277-410),
 * https://doi.org/10.1351/pac200880020277
 *
 * Accessibility: the canvas is aria-hidden and ignores the pointer, and the
 * script does nothing at all when the visitor asks for reduced motion
 * (WCAG 2.2 SC 2.3.3, https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html;
 * media query: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
 * It also pauses while the tab is hidden (Page Visibility API,
 * https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API).
 *
 * Plain ES5-style JavaScript, no dependencies, so Jekyll serves it as-is.
 */
(function () {
    "use strict";

    // Respect reduced motion: no canvas, no timers.
    if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }

    // Same colour as the particles and links ($signature-blue in _sass/vars.scss).
    var INK = "22, 106, 142"; // #166a8e as an "r, g, b" string for rgba()
    var LINE_ALPHA = 0.55;    // a little stronger than the 0.22 particle links so it reads as a structure
    var DOT_ALPHA = 0.6;

    // ---- Geometry helpers -------------------------------------------------
    // Coordinates are in bond lengths (1 = one bond); scaled to pixels later.

    // Regular hexagon, pointy top. v0 top, then clockwise:
    // v1 upper-right, v2 lower-right, v3 bottom, v4 lower-left, v5 upper-left.
    function hexagon(cx, cy) {
        var pts = [];
        for (var i = 0; i < 6; i++) {
            var a = (-90 + 60 * i) * Math.PI / 180;
            pts.push([cx + Math.cos(a), cy + Math.sin(a)]);
        }
        return pts;
    }

    // The three extra vertices of a regular pentagon fused onto edge a->b,
    // built on the side away from point `away` (the six-ring's centre).
    // Walks the pentagon: each edge turns by the exterior angle, 72 degrees.
    function fusedPentagon(a, b, away) {
        function walk(sign) {
            var pts = [], p = b, dx = b[0] - a[0], dy = b[1] - a[1];
            for (var i = 0; i < 3; i++) {
                var t = sign * 72 * Math.PI / 180;
                var ndx = dx * Math.cos(t) - dy * Math.sin(t);
                var ndy = dx * Math.sin(t) + dy * Math.cos(t);
                dx = ndx; dy = ndy;
                p = [p[0] + dx, p[1] + dy];
                pts.push(p);
            }
            return pts;
        }
        function dist2(p) { return (p[0] - away[0]) * (p[0] - away[0]) + (p[1] - away[1]) * (p[1] - away[1]); }
        var A = walk(1), B = walk(-1);
        return dist2(A[1]) > dist2(B[1]) ? A : B;
    }

    // A substituent bond leaving atom p, pointing straight away from centre c.
    function outward(p, c, len) {
        var dx = p[0] - c[0], dy = p[1] - c[1], l = Math.sqrt(dx * dx + dy * dy);
        return [p[0] + dx / l * (len || 1), p[1] + dy / l * (len || 1)];
    }

    function centroid(pts) {
        var x = 0, y = 0;
        for (var i = 0; i < pts.length; i++) { x += pts[i][0]; y += pts[i][1]; }
        return [x / pts.length, y / pts.length];
    }

    // ---- Molecule definitions ---------------------------------------------
    // atoms: [x, y, label]   label "" = implicit carbon (skeletal formula)
    // bonds: [i, j, order, ring]  ring = centre to offset a double bond toward

    function benzene() {
        var h = hexagon(0, 0), c = [0, 0], atoms = [], bonds = [];
        for (var i = 0; i < 6; i++) { atoms.push([h[i][0], h[i][1], ""]); }
        for (i = 0; i < 6; i++) { bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 2 : 1, c]); }
        return { name: "benzene", atoms: atoms, bonds: bonds };
    }

    // Purine skeleton shared by adenine and caffeine.
    // Six-ring: v0=C6, v1=C5, v2=C4, v3=N3, v4=C2, v5=N1.
    // Five-ring fused on C5-C4: C5 -> N7 -> C8 -> N9 -> C4.
    function purine() {
        var h = hexagon(0, 0);
        var p = fusedPentagon(h[1], h[2], [0, 0]);
        return {
            C6: h[0], C5: h[1], C4: h[2], N3: h[3], C2: h[4], N1: h[5],
            // fusedPentagon walks outward from its second argument (C4), so
            // the first new vertex is N9 (bonded to C4) and the last is N7
            // (bonded to C5).
            N9: p[0], C8: p[1], N7: p[2],
            hexC: [0, 0], penC: centroid([h[1], h[2], p[0], p[1], p[2]])
        };
    }

    function adenine() {
        // Kekule form: N1=C6, C2=N3, C4=C5, N7=C8; NH2 on C6; H on N9 (9H tautomer).
        var g = purine();
        var nh2 = outward(g.C6, g.hexC);
        var atoms = [
            [g.N1[0], g.N1[1], "N"],  // 0
            [g.C2[0], g.C2[1], ""],   // 1
            [g.N3[0], g.N3[1], "N"],  // 2
            [g.C4[0], g.C4[1], ""],   // 3
            [g.C5[0], g.C5[1], ""],   // 4
            [g.C6[0], g.C6[1], ""],   // 5
            [g.N7[0], g.N7[1], "N"],  // 6
            [g.C8[0], g.C8[1], ""],   // 7
            [g.N9[0], g.N9[1], "NH"], // 8
            [nh2[0], nh2[1], "NH\u2082"] // 9  NH2 (subscript two)
        ];
        var H = g.hexC, P = g.penC;
        var bonds = [
            [0, 5, 2, H], [0, 1, 1, H], [1, 2, 2, H], [2, 3, 1, H], [3, 4, 2, H], [4, 5, 1, H],
            [4, 6, 1, P], [6, 7, 2, P], [7, 8, 1, P], [8, 3, 1, P],
            [5, 9, 1, null]
        ];
        return { name: "adenine", atoms: atoms, bonds: bonds };
    }

    function caffeine() {
        // 1,3,7-trimethylxanthine: C2=O, C6=O, C4=C5, C8=N9; methyls on N1, N3, N7.
        var g = purine();
        var o6 = outward(g.C6, g.hexC), o2 = outward(g.C2, g.hexC);
        var m1 = outward(g.N1, g.hexC), m3 = outward(g.N3, g.hexC), m7 = outward(g.N7, g.penC);
        var atoms = [
            [g.N1[0], g.N1[1], "N"],  // 0
            [g.C2[0], g.C2[1], ""],   // 1
            [g.N3[0], g.N3[1], "N"],  // 2
            [g.C4[0], g.C4[1], ""],   // 3
            [g.C5[0], g.C5[1], ""],   // 4
            [g.C6[0], g.C6[1], ""],   // 5
            [g.N7[0], g.N7[1], "N"],  // 6
            [g.C8[0], g.C8[1], ""],   // 7
            [g.N9[0], g.N9[1], "N"],  // 8
            [o6[0], o6[1], "O"],      // 9
            [o2[0], o2[1], "O"],      // 10
            [m1[0], m1[1], ""],       // 11 methyl (bond end = CH3 in skeletal style)
            [m3[0], m3[1], ""],       // 12
            [m7[0], m7[1], ""]        // 13
        ];
        var H = g.hexC, P = g.penC;
        var bonds = [
            [0, 5, 1, H], [0, 1, 1, H], [1, 2, 1, H], [2, 3, 1, H], [3, 4, 2, H], [4, 5, 1, H],
            [4, 6, 1, P], [6, 7, 1, P], [7, 8, 2, P], [8, 3, 1, P],
            [5, 9, 2, null], [1, 10, 2, null],
            [0, 11, 1, null], [2, 12, 1, null], [6, 13, 1, null]
        ];
        return { name: "caffeine", atoms: atoms, bonds: bonds };
    }

    var MOLECULES = [benzene(), adenine(), caffeine()];

    // ---- Canvas ------------------------------------------------------------
    var canvas = document.createElement("canvas");
    canvas.id = "molecules";
    canvas.setAttribute("aria-hidden", "true");
    // Sits with the particle field: fixed, under the page, never clickable.
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;";
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext("2d");
    var dpr = 1, W = 0, Hgt = 0;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; Hgt = window.innerHeight;
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hgt * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener("resize", resize);
    resize();

    // ---- Placement: only on free graph paper, never behind the sheet ---
    // The writing column is opaque white from the red margin rule rightwards
    // (.content background in _sass/_style.scss), so a molecule there would be
    // invisible. The margin left of the rule shows the paper but holds the
    // section headings, and the masthead holds the name and nav, so those
    // rectangles are avoided too. If nothing fits (phones, where the sheet is
    // full width) this round is skipped.
    function blockedRects() {
        var rects = [], pad = 14;
        function add(r) { rects.push({ l: r.left - pad, r: r.right + pad, t: r.top - pad, b: r.bottom + pad }); }
        var sheet = document.getElementById("main");
        if (sheet) {
            var r = sheet.getBoundingClientRect();
            // x of the red rule = left of the .content::before pseudo-element.
            var ruleX = parseFloat(window.getComputedStyle(sheet, "::before").left) || 0;
            add({ left: r.left + ruleX, right: r.right, top: r.top, bottom: r.bottom });
            // Margin headings, post dates and anything else in the margin.
            var kids = sheet.querySelectorAll("h1, h2, h3, .post-meta, time, img");
            for (var i = 0; i < kids.length; i++) { add(kids[i].getBoundingClientRect()); }
        }
        var head = document.querySelector("header.page");
        if (head) { add(head.getBoundingClientRect()); }
        var foot = document.querySelector("footer");
        if (foot) { add(foot.getBoundingClientRect()); }
        return rects;
    }

    // Scan the viewport on a coarse grid, keep every position whose box
    // clears all blocked rectangles, and pick one at random. A scan (rather
    // than a few random tries) never misses a narrow free strip.
    function freeSpot(wPx, hPx) {
        var rects = blockedRects(), edge = 12, step = 12, spots = [];
        for (var y = edge; y + hPx <= Hgt - edge; y += step) {
            for (var x = edge; x + wPx <= W - edge; x += step) {
                var clear = true;
                for (var i = 0; i < rects.length && clear; i++) {
                    var q = rects[i];
                    if (x < q.r && x + wPx > q.l && y < q.b && y + hPx > q.t) { clear = false; }
                }
                if (clear) { spots.push([x, y]); }
            }
        }
        return spots.length ? spots[Math.floor(Math.random() * spots.length)] : null;
    }

    // ---- Drawing -----------------------------------------------------------
    // progress: 0..1 over the build-up (dots appear, then bonds grow);
    // alpha: overall opacity for the fade in/out.
    function drawMolecule(m, ox, oy, scale, rot, progress, alpha) {
        var cos = Math.cos(rot), sin = Math.sin(rot);
        function P(a) { return [ox + (a[0] * cos - a[1] * sin) * scale, oy + (a[0] * sin + a[1] * cos) * scale]; }

        ctx.lineWidth = 1.25;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(" + INK + "," + (LINE_ALPHA * alpha) + ")";
        ctx.fillStyle = "rgba(" + INK + "," + (DOT_ALPHA * alpha) + ")";

        // Bonds grow from 0 to full length during the second half of the build.
        var grow = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));
        var trim = 0.3 * scale; // gap left around a heteroatom label

        for (var i = 0; i < m.bonds.length; i++) {
            var bd = m.bonds[i], A = m.atoms[bd[0]], B = m.atoms[bd[1]];
            var a = P(A), b = P(B);
            var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy);
            var ux = dx / len, uy = dy / len;
            var s0 = A[2] ? trim : 0, s1 = B[2] ? trim : 0;
            var x0 = a[0] + ux * s0, y0 = a[1] + uy * s0;
            var x1 = b[0] - ux * s1, y1 = b[1] - uy * s1;
            x1 = x0 + (x1 - x0) * grow; y1 = y0 + (y1 - y0) * grow;
            line(x0, y0, x1, y1);

            if (bd[2] === 2) {
                // Second line of a double bond.
                var nx = -uy, ny = ux, off = 0.17 * scale;
                if (bd[3]) {
                    // Ring bond: inside the ring, shortened at both ends (IUPAC GR-1.10).
                    var c = P(bd[3]);
                    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
                    if ((c[0] - mx) * nx + (c[1] - my) * ny < 0) { nx = -nx; ny = -ny; }
                    var sh = 0.18 * scale;
                    var ix0 = x0 + nx * off + ux * sh, iy0 = y0 + ny * off + uy * sh;
                    var ix1 = a[0] + ux * (len - s1) + nx * off - ux * sh, iy1 = a[1] + uy * (len - s1) + ny * off - uy * sh;
                    ix1 = ix0 + (ix1 - ix0) * grow; iy1 = iy0 + (iy1 - iy0) * grow;
                    line(ix0, iy0, ix1, iy1);
                } else {
                    // Exocyclic C=O: centred pair of parallel lines.
                    line(x0 + nx * off, y0 + ny * off, x1 + nx * off, y1 + ny * off);
                }
            }
        }

        // Atoms: carbons as particle-style dots, heteroatoms as small labels.
        var dotIn = Math.min(1, progress / 0.35);
        ctx.font = "600 " + Math.round(scale * 0.42) + "px 'Barlow Condensed', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (i = 0; i < m.atoms.length; i++) {
            var at = m.atoms[i], p = P(at);
            if (at[2]) {
                ctx.fillText(at[2], p[0], p[1]);
            } else {
                ctx.beginPath();
                ctx.arc(p[0], p[1], 2 * dotIn, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function line(x0, y0, x1, y1) {
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // ---- Timeline ----------------------------------------------------------
    // fade/build in 1.6 s -> hold 4 s -> fade out 1.6 s, then wait 12-20 s.
    var BUILD = 1600, HOLD = 4000, FADE = 1600;
    var current = null, lastIndex = -1, timer = null, raf = null;

    function schedule(ms) {
        clearTimeout(timer);
        timer = setTimeout(spawn, ms);
    }

    function spawn() {
        if (document.hidden) { schedule(4000); return; }
        var idx;
        do { idx = Math.floor(Math.random() * MOLECULES.length); } while (idx === lastIndex && MOLECULES.length > 1);
        var m = MOLECULES[idx];
        // px per bond: margin-doodle size, a little larger on wide screens
        // (20-24px at 1440px wide, up to 30-34px on a 2560px monitor).
        var scale = Math.min(30, Math.max(20, W / 72)) + Math.random() * 4;
        // Bounding box of this molecule in bond units, padded half a bond for
        // labels and the small rotation, then scaled to pixels.
        var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (var i = 0; i < m.atoms.length; i++) {
            x0 = Math.min(x0, m.atoms[i][0]); x1 = Math.max(x1, m.atoms[i][0]);
            y0 = Math.min(y0, m.atoms[i][1]); y1 = Math.max(y1, m.atoms[i][1]);
        }
        var wPx = (x1 - x0 + 1) * scale, hPx = (y1 - y0 + 1) * scale;
        var spot = freeSpot(wPx, hPx);
        if (!spot) { schedule(6000); return; } // no free paper right now (narrow screen, or scrolled into a full-width block)
        lastIndex = idx;
        current = {
            m: m,
            // origin so that the bounding box lands on the chosen spot
            x: spot[0] + (0.5 - x0) * scale, y: spot[1] + (0.5 - y0) * scale,
            scale: scale, rot: (Math.random() - 0.5) * 0.4, t0: performance.now()
        };
        if (!raf) { raf = requestAnimationFrame(frame); }
    }

    function frame(now) {
        raf = null;
        ctx.clearRect(0, 0, W, Hgt);
        if (!current) { return; }
        // rAF's timestamp is the start of the frame, which can be slightly
        // earlier than the performance.now() taken in spawn(); clamp so the
        // first frame is never "negative time" (that read as alpha <= 0 and
        // ended the molecule before it was drawn).
        var t = Math.max(0, now - current.t0);
        var progress = Math.min(1, t / BUILD);
        var alpha = t < BUILD ? progress : t < BUILD + HOLD ? 1 : 1 - (t - BUILD - HOLD) / FADE;
        if (t >= BUILD + HOLD + FADE) { // finished fading out (not alpha <= 0: alpha is also 0 on the first frame)
            current = null;
            ctx.clearRect(0, 0, W, Hgt);
            schedule(12000 + Math.random() * 8000);
            return;
        }
        // Slow drift, matching the particles' gentle motion.
        drawMolecule(current.m, current.x + t * 0.004, current.y - t * 0.003, current.scale, current.rot, progress, alpha);
        raf = requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", function () {
        if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
        else if (!document.hidden && current) { raf = requestAnimationFrame(frame); }
    });

    // Debug/preview hook: ?molecule=caffeine (or benzene/adenine) shows that
    // molecule right away, so the effect can be checked without waiting.
    var q = /[?&]molecule=([a-z]+)/.exec(window.location.search);
    if (q) {
        for (var k = 0; k < MOLECULES.length; k++) {
            if (MOLECULES[k].name === q[1]) { lastIndex = -1; MOLECULES = [MOLECULES[k]]; }
        }
    }
    // Start only after "load", so the stylesheet and web fonts have laid the
    // page out and the blocked rectangles are measured correctly.
    function start() { schedule(q ? 300 : 5000); }
    if (document.readyState === "complete") { start(); } else { window.addEventListener("load", start); }
})();
