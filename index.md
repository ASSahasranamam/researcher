---
layout: default
---

{% comment %}
  Home page facts are kept in step with Adi's CV PDF
  "Adithya_Subramanian_CV_SinghLab_v2.pdf" (supplied 2026-12-17), which is
  also the source for /cv (cv.md). Each edited block below names the CV
  section it draws on. The personal paragraph (coffee, chess, racing) and the
  Bookmarks list are Adi's own words and are not in the CV, so they are
  unchanged. Liquid comments are stripped at build time and never ship.
  Ref: https://shopify.github.io/liquid/tags/template/#comment
{% endcomment %}

## About Me

<img class="profile-picture" src="/photo-640.jpg" srcset="/photo-640.jpg 640w, /photo-960.jpg 960w" sizes="(min-width: 600px) 320px, 100vw" width="640" height="816" alt="Portrait of Adithya Sahasranamam">

Hi! I'm **Adithya Subramanian Sahasranamam**.

Call me, *Adi*.

{% comment %}
  Source: CV "Professional Summary" and the MSK entry under "Research
  Experience" (Higginson Lab; MD + alchemical FEP; E(3)-equivariant networks
  and pocket-encoder transformers; DDR kinases and repair proteins ATR, ATM,
  DNA-PKcs, Ligase IV, Rad51, Ku70/80; project manager for the DDR programs).
{% endcomment %}
I'm a computational biologist, ML engineer and project manager in the Higginson Lab at **Memorial Sloan Kettering**, working where **radiation oncology meets drug design** — DNA repair as a target, not an afterthought. Most of my day is selective inhibitors and degraders against the DDR kinases and repair proteins (ATR, ATM, DNA-PKcs, Ligase IV, Rad51, Ku70/80): **physics-based simulation** (molecular dynamics, alchemical free-energy calculations) to rank what binds, **geometric deep learning** (E(3)-equivariant networks, custom pocket-encoder transformers) to propose what to make next, and running the programs that take those designs from the screen to the bench.

{% comment %}
  Source: CV "Professional Summary" (dual CS + Biology background; TDD,
  CI/CD, GPU/HPC) and "Education" (BS Biology & Computer Science, Valparaiso).
  The old line "Before biology, I came up through software architecture" was
  replaced: the CV shows the two degrees were earned together.
{% endcomment %}
I trained in **computer science and biology** together, so I still build like an engineer: GPU/HPC pipelines, equivariant and graph models for de novo design, FastAPI services, and test-driven code that survives handoff to someone else.

Outside the lab, I'm a coffee enthusiast chasing the perfect pour-over, and I find clarity on the water, in the mountains and over a board of chess. When I need speed instead of stillness, NASCAR & F1 scratch that itch.

Collaborations and questions welcome.

<div class="contact-links">
  <a class="contact-btn" href="https://linkedin.com/in/adiss" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
    <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    LinkedIn
  </a>
  <a class="contact-btn" href="https://github.com/assahasranamam" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
    <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
    GitHub
  </a>
</div>

{% comment %}
  Source: CV "Professional Summary" (incl. the stated aim to study protein
  conformational dynamics and kinase allostery), "Research Experience" (MSK
  program list) and "Technical Skills".
{% endcomment %}
## Research Interests

- **AI for drug development** — geometric deep learning (E(3)-equivariant and graph networks, pocket-encoder transformers), generative models (diffusion, RL), and ML-driven optimization from target hypothesis to synthesizable candidate.
- **Physics-based design** — molecular dynamics, MM-GBSA/PBSA and alchemical FEP to rank binding free energies and pick selective analogs before synthesis.
- **Kinase conformational dynamics & allostery** — how DDR kinases (ATR, ATM, DNA-PKcs) move, and how to use that for selective, resistance-resilient binders.
- **DNA repair pathways** — how cancer cells choose between **NHEJ**, **HR**, and **Alt-EJ** under replication stress and after ionizing radiation — and when they fail to compensate.
- **Degraders & radiosensitization** — PROTACs, RIPTACs, hydrophobic-tag peptide degraders, SMDCs, ADCs and AOCs against DNA repair targets (LIG4, Rad51, DNA-PKcs, ATM, ATR); design for targeted pathway-specific suppression, not global repair collapse.
- **Sequencing & bioinformatics** — RNA-seq and NGS pipelines (Snakemake/Nextflow, STAR, Salmon, GATK variant calling) for Illumina and Nanopore, and ML classifiers that map molecular readouts back to phenotype.

## Latest on the blog

**[Targeted degradation of DNA Ligase IV through a dsDNA-based PROTAC (AACR 2026) →](/blog/2026/04/01/aacr-2026-lig4-protac-poster.html)**  
First-in-class **dsDNA PROTAC** (NHEJ-P): near-complete **LIG4 degradation at ~10 nM**, ~**50%** NHEJ suppression, cancer-selective radiosensitization — no Alt-EJ or HR compensation. Poster, data, and implications. [All posts →](/blog)

## Publications

1. Pandey, M., Subramanian Sahasranamam, A., Higginson, D. [LIG4 dsDNA PROTAC for precision radiosensitization](https://doi.org/10.1158/1538-7445.AM2026-238). AACR 2026, *Cancer Research* 86(7_Supplement):238. [Write-up →](/blog/2026/04/01/aacr-2026-lig4-protac-poster.html)
2. Helmuth, Richard, et al. "Integrin Activation as a Novel Therapeutic Strategy for Podocytopathies: FR-PO727." Journal of the American Society of Nephrology 33.11S (2022): 521.
3. Subramanian Sahasranamam, Adithya. "The Role of Irak-1 Transcripts in Sepsis" (2021). Theses. 1843.



## Bookmarks

Not a field survey — things I reopen when designing degraders, building pipelines, or deciding what ML should own vs what a chemist still has to judge.

- [PROTAC targeted protein degraders (Békés et al., *Nat Rev Drug Discov* 2022)](https://doi.org/10.1038/s41573-021-00371-6) — twenty years from Crews's first PROTAC paper to clinical proof-of-concept; the review I send people when they ask which targets degradation actually fits (and which E3 ligases open precision medicine).
- [Sequence modeling and design from molecular to genome scale with Evo (Nguyen et al., *Science* 2024)](https://doi.org/10.1126/science.ado9336) — a genomic foundation model that generates functional CRISPR systems and megabase-scale DNA; the paper that made me take **oligonucleotide warheads** seriously as design objects, not just delivery payloads.
- [Antisense technology: an overview and prospectus (Crooke et al., *Nat Rev Drug Discov* 2021)](https://doi.org/10.1038/s41573-021-00162-z) — nine approved ASOs, multiple chemistries and routes of administration; the practical map for **AOC/oligo conjugate** design (chemistry, uptake, tissue targeting) before we ever pick a DNA bait sequence.
- [**Chess Skill in Man and Machine**](https://link.springer.com/book/10.1007/978-1-4612-5807-0) (Levy & Newborn) — masters don't calculate deeper, they **perceive better patterns** and avoid blind alleys; my mental model for when ML should prune a search space vs when a medicinal chemist still has to look.
- [**Winning**](https://www.penguinrandomhouse.com/books/159037/winning-by-jack-welch-and-suzy-welch/) (Jack Welch) — candor as the missing ingredient in most orgs (ideas surface faster, meetings shrink); the 20-70-10 lens for resourcing — star programs, coach the middle, cut what's not moving.
- [The Cathedral and the Bazaar](http://www.catb.org/~esr/writings/cathedral-bazaar/) (Eric Raymond) — cathedral = plan in isolation, bazaar = **release early, iterate with users**; Raymond tested this deliberately on fetchmail. How I run pipelines the wet lab actually depends on.

