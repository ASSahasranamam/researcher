# Product

<!-- impeccable:product-schema 1 -->

<!--
  Written for the Impeccable design skill (https://github.com/pbakaus/impeccable,
  reference/init.md). Facts marked (inferred) come from the site's own copy and
  have not yet been confirmed by Adi. Excluded from the Jekyll build in _config.yml.
-->

## Platform

web

## Users

- Scientists and collaborators (radiation oncology, DNA repair, chemical biology, ML for drug design) who met Adi at a conference such as AACR, read the abstract, and want to know who he is and what the lab works on. (inferred)
- Hiring managers and recruiters in computational biology / AI drug discovery checking the CV. (inferred)
- Readers arriving from a shared link to a blog write-up (for example the AACR 2026 LIG4 PROTAC poster). (inferred)

## Product Purpose

A personal academic homepage for Adithya Subramanian Sahasranamam (Adi), computational biologist in the Higginson Lab at Memorial Sloan Kettering. It explains his research (DNA repair as a drug target, degraders and radiosensitizers, generative ML for design), lists publications and bookmarks, hosts research write-ups, and carries a CV. Success: a visitor understands the research in one screen and can reach the CV, a write-up, LinkedIn or GitHub without hunting.

## Positioning

A software architect turned computational biologist who works where radiation oncology meets drug design: DNA repair targets (LIG4, Rad51, DNA-PKcs, ATM) approached with degraders and conjugates, with a generative ML stack proposing candidates before the bench.

## Operating Context

Static Jekyll site on GitHub Pages (remote theme ankitsultana/researcher, local layouts and Sass override it), custom domain adithya.science. Pages: About (home), Blog (one post: AACR 2026 poster write-up with tables and a poster image/PDF), CV (two-column, wide), 404. Readers use desktop and phone.

## Capabilities and Constraints

- GitHub Pages builds with Jekyll 3.10 and Ruby Sass 3.7 (jekyll-sass-converter 1.5.2): no modern Sass module syntax, SCSS kept ASCII-only.
- All copy, facts, links, pages and navigation stay as they are; the visual style may be replaced.
- The particle background stays (Adi's choice), reduced-motion safe, unless a new direction clearly conflicts with it.

## Brand Commitments

- The handwritten signature wordmark ("rightmansignature" font) for the name. (inferred as a keepable asset; confirm)
- Bracketed [n] reference markers on numbered lists. (from PR 1)

## Evidence on Hand

- Portrait photo (photo-640.jpg / photo-960.jpg), AACR 2026 poster (assets/aacr-2026-lig4-protac/poster.png, poster.pdf), resume PDF.
- Publications: AACR 2026 abstract 238 (Cancer Research 86(7_Supplement):238), JASN 2022 abstract FR-PO727, NJIT MS thesis 2021.
- No testimonials, logos or metrics beyond what the copy states; none may be invented.

## Product Principles

1. The research leads; decoration serves it.
2. Read like a careful paper: precise, sourced, scannable.
3. Engineer's rigor shows in the details (accessibility, performance, metadata).

## Accessibility & Inclusion

WCAG 2.2 AA contrast, visible focus, reduced-motion respected for the particle field.
