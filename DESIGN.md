# Design: Lab notebook

<!--
  Design record for the Impeccable skill (https://github.com/pbakaus/impeccable,
  reference/document.md). It describes the system as built in _sass/ and
  _layouts/. Excluded from the Jekyll build in _config.yml.
-->

## World

The site is a page from a bound laboratory notebook: quadrille graph paper,
a red double margin rule, blue-black ink, headings and dates written in the
margin beside each entry, and the owner's handwritten signature at the top.
The research is the content; the notebook is only the frame.

Direction chosen by Adi on 2026-12-03 from the Impeccable new-work flow
(mode: Read, code-led build). The roll ran without the online catalogue
(telemetry off), so no catalogue challengers were dealt.

### Direction contract

- THESIS: an academic homepage written as a notebook entry, refusing the
  default "centred card on a grey page" and the cream-serif-red-accent look.
- OWN-WORLD: graph paper ground, red double margin rule, white writing
  sheet, blue-black ink, signature-blue links, highlighter selection,
  condensed printed labels, square corners, no shadows.
- STORY: a visitor learns who Adi is and what the lab works on, then
  reaches the CV, the AACR write-up, LinkedIn or GitHub.
- FIRST VIEWPORT: signature left and nav right above a double ink rule;
  "About Me" in the margin; intro paragraphs in the column with the taped-in
  portrait at right; LinkedIn and GitHub buttons under the intro.
- FORM: lab notebook (grounded candidate 3), seed:b549ca912fd7c9eb.
- FINISH: unreviewed and undocumented is unfinished; this build ends with
  the finish review, the verdict, DESIGN.md, and every shipping raster
  carrying its provenance.

## Tokens (source of truth: `_sass/vars.scss`)

| Role | Value | Notes |
|---|---|---|
| paper | `#fbfcfc` | page ground under the grid |
| sheet | `#ffffff` | writing column |
| grid minor / major | `rgba(22,106,142,.07)` / `.14`, 24px cell, major every 5 | quadrille |
| ink | `#17212b` | 16.3:1 on white |
| ink-muted | `#4a5763` | 7.4:1 on white |
| link | `#166a8e` | signature blue, 6.0:1 |
| link-strong | `#0f4d68` | hover, 9.2:1 |
| margin-red | `#d64a3e` | rule and current-nav underline only, never text |
| highlight | `rgba(255,221,87,.65)` | `::selection` |
| rule / surface-sunken | `#d9e2e7` / `#f2f6f8` | hairlines, table stripes, skills card |

## Type

| Voice | Face | Use |
|---|---|---|
| reading | Literata (variable, opsz 7-72) | body 1.1rem / 1.6, h3, h4, tables |
| label | Barlow Condensed 500/600 | h1, h2, nav, dates, buttons, [n] markers, table heads, footer |
| signature | rightmansignature (local OTF) | the name in the masthead |
| code | system monospace | code only |

Scale: 1.25 ratio. Measure 66ch for prose.

## Layout

- `.page` width `min(100% - 32px, 74rem)`; CV uses 84rem (`wide: true`).
- Margin text box 13rem, red rule at 14.5rem, writing column from 16.5rem.
- Margin headings: `h2` (and entry dates) are absolutely positioned with
  `top: auto`, keeping their in-flow vertical position; the next block gets
  matching top padding.
- Below 960px the margin folds into the column and the rule moves to the
  sheet's left edge. Below 600px gutters shrink to 12px.

## Components

- Masthead: signature + uppercase condensed nav over a double ink rule;
  current page underlined in margin red.
- Buttons: 1px ink border, 2px radius, condensed caps, fill with ink on hover.
- Portrait: square, thin ink frame offset 5px ("taped in").
- Tables: booktabs style (ink rules above/below, hairlines between rows).
- CV skills: sunken card with an ink top rule.

## Motion

One authored moment: the tsParticles field (blue points and faint links,
speed 0.6) visible only on the graph paper. Off under
`prefers-reduced-motion`. UI transitions are 0.2s exponential ease-out.
