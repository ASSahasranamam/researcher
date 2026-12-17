(function () {
    "use strict";

    if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }

    var INK = "22, 106, 142";
    var LINE_ALPHA = 0.55;
    var DOT_ALPHA = 0.6;

    function hexagon(cx, cy) {
        var pts = [];
        for (var i = 0; i < 6; i++) {
            var a = (-90 + 60 * i) * Math.PI / 180;
            pts.push([cx + Math.cos(a), cy + Math.sin(a)]);
        }
        return pts;
    }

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

    function outward(p, c, len) {
        var dx = p[0] - c[0], dy = p[1] - c[1], l = Math.sqrt(dx * dx + dy * dy);
        return [p[0] + dx / l * (len || 1), p[1] + dy / l * (len || 1)];
    }

    function centroid(pts) {
        var x = 0, y = 0;
        for (var i = 0; i < pts.length; i++) { x += pts[i][0]; y += pts[i][1]; }
        return [x / pts.length, y / pts.length];
    }

    function benzene() {
        var h = hexagon(0, 0), c = [0, 0], atoms = [], bonds = [];
        for (var i = 0; i < 6; i++) { atoms.push([h[i][0], h[i][1], ""]); }
        for (i = 0; i < 6; i++) { bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 2 : 1, c]); }
        return { name: "benzene", atoms: atoms, bonds: bonds };
    }

    function purine() {
        var h = hexagon(0, 0);
        var p = fusedPentagon(h[1], h[2], [0, 0]);
        return {
            C6: h[0], C5: h[1], C4: h[2], N3: h[3], C2: h[4], N1: h[5],

            N9: p[0], C8: p[1], N7: p[2],
            hexC: [0, 0], penC: centroid([h[1], h[2], p[0], p[1], p[2]])
        };
    }

    function adenine() {

        var g = purine();
        var nh2 = outward(g.C6, g.hexC);
        var atoms = [
            [g.N1[0], g.N1[1], "N"],
            [g.C2[0], g.C2[1], ""],
            [g.N3[0], g.N3[1], "N"],
            [g.C4[0], g.C4[1], ""],
            [g.C5[0], g.C5[1], ""],
            [g.C6[0], g.C6[1], ""],
            [g.N7[0], g.N7[1], "N"],
            [g.C8[0], g.C8[1], ""],
            [g.N9[0], g.N9[1], "NH"],
            [nh2[0], nh2[1], "NH\u2082"]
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

        var g = purine();
        var o6 = outward(g.C6, g.hexC), o2 = outward(g.C2, g.hexC);
        var m1 = outward(g.N1, g.hexC), m3 = outward(g.N3, g.hexC), m7 = outward(g.N7, g.penC);
        var atoms = [
            [g.N1[0], g.N1[1], "N"],
            [g.C2[0], g.C2[1], ""],
            [g.N3[0], g.N3[1], "N"],
            [g.C4[0], g.C4[1], ""],
            [g.C5[0], g.C5[1], ""],
            [g.C6[0], g.C6[1], ""],
            [g.N7[0], g.N7[1], "N"],
            [g.C8[0], g.C8[1], ""],
            [g.N9[0], g.N9[1], "N"],
            [o6[0], o6[1], "O"],
            [o2[0], o2[1], "O"],
            [m1[0], m1[1], ""],
            [m3[0], m3[1], ""],
            [m7[0], m7[1], ""]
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

    function step(p, deg) {
        var r = deg * Math.PI / 180;
        return [p[0] + Math.cos(r), p[1] + Math.sin(r)];
    }

    function pyrimidine() {
        var h = hexagon(0, 0);
        return { C4: h[0], C5: h[1], C6: h[2], N1: h[3], C2: h[4], N3: h[5], c: [0, 0] };
    }

    function cytosine() {

        var g = pyrimidine(), o2 = outward(g.C2, g.c), n4 = outward(g.C4, g.c);
        var atoms = [
            [g.N1[0], g.N1[1], "NH"], [g.C2[0], g.C2[1], ""], [g.N3[0], g.N3[1], "N"],
            [g.C4[0], g.C4[1], ""], [g.C5[0], g.C5[1], ""], [g.C6[0], g.C6[1], ""],
            [o2[0], o2[1], "O"], [n4[0], n4[1], "NH\u2082"]
        ];
        var c = g.c;
        var bonds = [
            [0, 1, 1, c], [1, 2, 1, c], [2, 3, 2, c], [3, 4, 1, c], [4, 5, 2, c], [5, 0, 1, c],
            [1, 6, 2, null], [3, 7, 1, null]
        ];
        return { name: "cytosine", atoms: atoms, bonds: bonds };
    }

    function thymine() {

        var g = pyrimidine(), o2 = outward(g.C2, g.c), o4 = outward(g.C4, g.c), me = outward(g.C5, g.c);
        var atoms = [
            [g.N1[0], g.N1[1], "NH"], [g.C2[0], g.C2[1], ""], [g.N3[0], g.N3[1], "NH"],
            [g.C4[0], g.C4[1], ""], [g.C5[0], g.C5[1], ""], [g.C6[0], g.C6[1], ""],
            [o2[0], o2[1], "O"], [o4[0], o4[1], "O"], [me[0], me[1], ""]
        ];
        var c = g.c;
        var bonds = [
            [0, 1, 1, c], [1, 2, 1, c], [2, 3, 1, c], [3, 4, 1, c], [4, 5, 2, c], [5, 0, 1, c],
            [1, 6, 2, null], [3, 7, 2, null], [4, 8, 1, null]
        ];
        return { name: "thymine", atoms: atoms, bonds: bonds };
    }

    function guanine() {

        var g = purine();
        var o6 = outward(g.C6, g.hexC), n2 = outward(g.C2, g.hexC);
        var atoms = [
            [g.N1[0], g.N1[1], "NH"], [g.C2[0], g.C2[1], ""], [g.N3[0], g.N3[1], "N"],
            [g.C4[0], g.C4[1], ""], [g.C5[0], g.C5[1], ""], [g.C6[0], g.C6[1], ""],
            [g.N7[0], g.N7[1], "N"], [g.C8[0], g.C8[1], ""], [g.N9[0], g.N9[1], "NH"],
            [o6[0], o6[1], "O"], [n2[0], n2[1], "H\u2082N"]
        ];
        var H = g.hexC, P = g.penC;
        var bonds = [
            [0, 5, 1, H], [0, 1, 1, H], [1, 2, 2, H], [2, 3, 1, H], [3, 4, 2, H], [4, 5, 1, H],
            [4, 6, 1, P], [6, 7, 2, P], [7, 8, 1, P], [8, 3, 1, P],
            [5, 9, 2, null], [1, 10, 1, null]
        ];
        return { name: "guanine", atoms: atoms, bonds: bonds };
    }

    function aspirin() {

        var h = hexagon(0, 0), c = [0, 0];
        var oe = step(h[0], -90);
        var ca = step(oe, -30);
        var oa = step(ca, -90);
        var me = step(ca, 30);
        var cc = step(h[5], 210);
        var oc = step(cc, -90);
        var oh = step(cc, 150);
        var atoms = [];
        for (var i = 0; i < 6; i++) { atoms.push([h[i][0], h[i][1], ""]); }
        atoms.push([oe[0], oe[1], "O"], [ca[0], ca[1], ""], [oa[0], oa[1], "O"], [me[0], me[1], ""],
                   [cc[0], cc[1], ""], [oc[0], oc[1], "O"], [oh[0], oh[1], "OH"]);
        var bonds = [];
        for (i = 0; i < 6; i++) { bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 1 : 2, c]); }
        bonds.push([0, 6, 1, null], [6, 7, 1, null], [7, 8, 2, null], [7, 9, 1, null],
                   [5, 10, 1, null], [10, 11, 2, null], [10, 12, 1, null]);
        return { name: "aspirin", atoms: atoms, bonds: bonds };
    }

    var MOLECULES = [benzene(), adenine(), guanine(), cytosine(), thymine(), caffeine(), aspirin()];

    var canvas = document.createElement("canvas");
    canvas.id = "molecules";
    canvas.setAttribute("aria-hidden", "true");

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

    function blockedRects(gutterOnly) {
        var rects = [], pad = 14;
        if (gutterOnly) {
            var col = document.querySelector("header.page") || document.getElementById("main");
            if (col) {
                var c = col.getBoundingClientRect();
                rects.push({ l: c.left - pad, r: c.right + pad, t: -1e5, b: 1e5 });
            }
            return rects;
        }
        function add(r) { rects.push({ l: r.left - pad, r: r.right + pad, t: r.top - pad, b: r.bottom + pad }); }
        var sheet = document.getElementById("main");
        if (sheet) {
            var r = sheet.getBoundingClientRect();

            var ruleX = parseFloat(window.getComputedStyle(sheet, "::before").left) || 0;
            add({ left: r.left + ruleX, right: r.right, top: r.top, bottom: r.bottom });

            var kids = sheet.querySelectorAll("h1, h2, h3, .post-meta, time, img");
            for (var i = 0; i < kids.length; i++) { add(kids[i].getBoundingClientRect()); }
        }
        var head = document.querySelector("header.page");
        if (head) { add(head.getBoundingClientRect()); }
        var foot = document.querySelector("footer");
        if (foot) { add(foot.getBoundingClientRect()); }
        return rects;
    }

    function freeSpot(wPx, hPx, extra, gutterOnly) {
        var rects = blockedRects(gutterOnly).concat(extra || []), edge = 12, step = 12, spots = [];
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

    function drawMolecule(m, ox, oy, scale, rot, progress, alpha) {
        var cos = Math.cos(rot), sin = Math.sin(rot);
        function P(a) { return [ox + (a[0] * cos - a[1] * sin) * scale, oy + (a[0] * sin + a[1] * cos) * scale]; }

        ctx.lineWidth = 1.25;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(" + INK + "," + (LINE_ALPHA * alpha) + ")";
        ctx.fillStyle = "rgba(" + INK + "," + (DOT_ALPHA * alpha) + ")";

        var grow = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));
        var trim = 0.3 * scale;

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

                var nx = -uy, ny = ux, off = 0.17 * scale;
                if (bd[3]) {

                    var c = P(bd[3]);
                    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
                    if ((c[0] - mx) * nx + (c[1] - my) * ny < 0) { nx = -nx; ny = -ny; }
                    var sh = 0.18 * scale;
                    var ix0 = x0 + nx * off + ux * sh, iy0 = y0 + ny * off + uy * sh;
                    var ix1 = a[0] + ux * (len - s1) + nx * off - ux * sh, iy1 = a[1] + uy * (len - s1) + ny * off - uy * sh;
                    ix1 = ix0 + (ix1 - ix0) * grow; iy1 = iy0 + (iy1 - iy0) * grow;
                    line(ix0, iy0, ix1, iy1);
                } else {

                    line(x0 + nx * off, y0 + ny * off, x1 + nx * off, y1 + ny * off);
                }
            }
        }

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

    var BUILD = 1600, FADE = 700;
    var placed = [], raf = null, checkTimer = null;

    function sizeOf(m, scale) {
        var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (var i = 0; i < m.atoms.length; i++) {
            x0 = Math.min(x0, m.atoms[i][0]); x1 = Math.max(x1, m.atoms[i][0]);
            y0 = Math.min(y0, m.atoms[i][1]); y1 = Math.max(y1, m.atoms[i][1]);
        }

        return { x0: x0, y0: y0, w: (x1 - x0 + 1) * scale, h: (y1 - y0 + 1) * scale };
    }

    function boxOf(p) { return { l: p.bx - 10, r: p.bx + p.w + 10, t: p.by - 10, b: p.by + p.h + 10 }; }

    function place(m, others) {

        var scale = Math.min(30, Math.max(20, W / 72)) + Math.random() * 4;
        var sz = sizeOf(m, scale);

        var gutter = true, spot = freeSpot(sz.w, sz.h, others.map(boxOf), true);
        if (!spot) { gutter = false; spot = freeSpot(sz.w, sz.h, others.map(boxOf), false); }
        if (!spot) { return null; }
        return {
            gutter: gutter,
            m: m, scale: scale, w: sz.w, h: sz.h, bx: spot[0], by: spot[1],

            x: spot[0] + (0.5 - sz.x0) * scale, y: spot[1] + (0.5 - sz.y0) * scale,
            rot: (Math.random() - 0.5) * 0.4, phase: Math.random() * Math.PI * 2,
            t0: performance.now(), out: 0
        };
    }

    var COPIES = 1;
    for (var si = MOLECULES.length - 1; si > 0; si--) {
        var sj = Math.floor(Math.random() * (si + 1)), st = MOLECULES[si];
        MOLECULES[si] = MOLECULES[sj]; MOLECULES[sj] = st;
    }

    function layout() {
        var next = [];
        for (var c = 0; c < COPIES; c++) {
            for (var i = 0; i < MOLECULES.length; i++) {
                var p = place(MOLECULES[i], next);
                if (p) { next.push(p); }
            }
        }
        placed = next;
        if (!raf) { raf = requestAnimationFrame(frame); }
    }

    function recheck() {
        var rects = blockedRects();
        for (var i = 0; i < placed.length; i++) {
            var p = placed[i], b = boxOf(p), hit = b.r > W || b.b > Hgt;

            if (p.gutter && !hit) {
                var g = blockedRects(true)[0];
                hit = !!g && b.l < g.r && b.r > g.l;
            }
            if (p.gutter) { if (hit && !p.out) { p.out = performance.now(); } continue; }
            for (var j = 0; j < rects.length && !hit; j++) {
                var q = rects[j];
                if (b.l < q.r && b.r > q.l && b.t < q.b && b.b > q.t) { hit = true; }
            }
            if (hit && !p.out) { p.out = performance.now(); }
        }
        if (!raf) { raf = requestAnimationFrame(frame); }
    }
    function scheduleRecheck() { clearTimeout(checkTimer); checkTimer = setTimeout(recheck, 150); }
    window.addEventListener("scroll", scheduleRecheck, { passive: true });
    window.addEventListener("resize", scheduleRecheck);

    function frame(now) {
        raf = null;
        ctx.clearRect(0, 0, W, Hgt);
        for (var i = 0; i < placed.length; i++) {
            var p = placed[i];
            if (p.out && now - p.out >= FADE) {

                var others = placed.filter(function (o) { return o !== p; });
                var q = place(p.m, others);
                if (q) { placed[i] = q; p = q; } else { placed.splice(i, 1); i--; continue; }
            }

            var t = Math.max(0, now - p.t0);
            var progress = Math.min(1, t / BUILD);
            var alpha = p.out ? Math.max(0, 1 - (now - p.out) / FADE) : progress;

            var bob = Math.sin(now / 1400 + p.phase) * 3;
            drawMolecule(p.m, p.x, p.y + bob, p.scale, p.rot, progress, alpha);
        }
        if (placed.length && !document.hidden) { raf = requestAnimationFrame(frame); }
    }

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden && placed.length && !raf) { raf = requestAnimationFrame(frame); }
    });

    var q = /[?&]molecule=([a-z]+)/.exec(window.location.search);
    if (q) {
        for (var k = 0; k < MOLECULES.length; k++) {
            if (MOLECULES[k].name === q[1]) { MOLECULES = [MOLECULES[k]]; }
        }
    }

    function start() { setTimeout(layout, q ? 300 : 1200); }
    if (document.readyState === "complete") { start(); } else { window.addEventListener("load", start); }
})();
