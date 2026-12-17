---
layout: default
permalink: /cv
title: CV
wide: true
description: "CV of Adithya Subramanian Sahasranamam: computational biophysics, geometric deep learning and DDR-kinase inhibitor and degrader programs at Memorial Sloan Kettering."
---

<div class="cv-contact" markdown="1">
## Adithya &ldquo;Adi&rdquo; Subramanian Sahasranamam

New York, NY | adi.sahasranamam@gmail.com | [LinkedIn](https://linkedin.com/in/adiss) | [GitHub](https://github.com/ASSahasranamam)
</div>

---

<div class="cv-layout" markdown="1">
<div class="cv-main" markdown="1">

## Professional Summary

Computational biologist, ML engineer, and project manager with 6+ years of experience architecting end-to-end physics-based simulation and deep learning workflows spanning structural/genomic analysis, de novo ligand design, and experimental integration. Currently at Memorial Sloan Kettering Cancer Center, combining molecular dynamics, alchemical free-energy calculations (FEP), and foundational geometric deep learning (E(3)-equivariant networks, custom pocket-encoder transformers) to engineer selective inhibitors and degraders against oncology DDR kinases and repair proteins (ATR, ATM, DNA-PKcs, Ligase IV, Rad51, Ku70/80). Dual CS + Biology background with production scientific software engineering rigor (TDD, CI/CD, GPU/HPC).

## Research Experience

### Research Technician (Computational Biology)
**Memorial Sloan Kettering Cancer Center — Higginson Lab** | New York, NY | *2022 – Present*

- **Computational Biophysics & Free-Energy Simulations:** Executed HTVS and molecular docking to filter large chemical libraries into pocket-fitting scaffolds; built automated MD workflows to parameterize non-standard residues and modified ligands/peptides; and ran MD, MM-GBSA/PBSA, and alchemical FEP to evaluate conformational stability, rank binding free energies, and prioritize selective analogs for synthesis.
- **Foundational Geometric & Pocket-Encoding Models:** Building foundational small-molecule and peptide architectures from scratch:
  - *Custom Transformer Pocket Encoders:* Encoding 3D structural and sequence binding-site representations into reusable latent embeddings for pocket-selectivity analysis and downstream generative tasks.
  - *Generative Reasoning Autoregressive Models (GRAM):* Leveraging e3nn E(3)-equivariant networks to enforce 3D geometric symmetry, chemical reasoning, and multi-step biophysical/property constraints during de novo small-molecule generation.
  - *EGNN Peptide Design Model:* Developing a graph neural network (EGNN) incorporating non-standard residue libraries and optional cyclization to optimize peptide binding affinity and permeability.
- **End-to-End Scientific Software & ML Architecture:** Architect reproducible GPU/HPC and containerized workflows spanning structural/data analysis, hypothesis ideation, reinforcement- and transfer-learning pipelines, automated 3D linker design, and FastAPI/Flask inference services (PyTorch, TensorFlow, CI/CD, TDD).
- **Project Management & Experimental Design Across Oncology DDR Programs:** Project manager for these programs. I set the experimental design with the PI and postdocs, defining compound and assay workflows (SPR, MST, degradation Westerns, HR/NHEJ reporters, ddPCR, clonogenic survival), analyzing experimental readouts, managing synthesis/CROs, and driving iterative design cycles:
  - *DNA-PKcs PROTAC & RIPTAC (Kinase Selectivity):* Automated 3D linker design, linker-chemistry selection, and attachment-point optimization by coupling DiffDec transfer learning with reinforcement-learning/QSAR scoring for ADMET, membrane permeability, and kinase pocket specificity.
  - *ATM-ATR Dual-Targeting ADC & ATM-SMDC (DDR Kinases):* Performed structure-based payload/linker design and pocket-selectivity optimization across homologous DDR kinases (ATR, ATM, DNA-PKcs); designed cleavable/uncleavable ATM-SMDC conjugates achieving sub-nanomolar binding (Kd &lt; 1 nM by SPR).
  - *RAD51 Small-Molecule Inhibitor:* Built small-molecule inhibitors using REINVENT (reinforcement learning) for de novo generation, then ranked designs with docking, molecular dynamics, and free energy, using ADMET/QSAR multi-parameter scoring.
  - *RAD51 HyT Peptide Degrader:* Selected a lower-MW hydrophobic-tag (HyT) degrader strategy to improve cell permeability for RAD51 degradation and HR suppression, generating de novo non-standard/cyclic peptides (RFdiffusion, ProteinMPNN, custom EGNN) prioritized for synthesis and validation.
  - *LIG4 AOC / Oligo-PROTAC (t-NHEJ-P):* Designed a HER2-targeted dsDNA-based PROTAC achieving ~10 nM LIG4 degradation in U2OS and HeLa, with RPE1 and HEK293T spared, suppressing NHEJ without activating HR ([AACR 2026](https://doi.org/10.1158/1538-7445.AM2026-238)).

### Research Scientist I
**149 Bio, LLC — Computational & Molecular Biology** | Miami, FL | *2021 – 2022*

- Built integrin homology models and executed high-throughput virtual screening (HTVS) to identify and optimize therapeutic candidates for IBD, lupus, kidney disease, and cancer.
- Validated and characterized protein–ligand hits across biochemical immunoassays (ELISA) and cell-based functional assays (cell adhesion and migration) through iterative computational–experimental cycles.

### Graduate Student Researcher
**New Jersey Institute of Technology** | Newark, NJ | *Jan 2019 – May 2021*

Advisors: Dr. Nan Gao, Dr. Patrick Morcillo & Dr. Dirk Bucher

- Thesis: *The impact of IRAK-1 splice variants on inflammatory response in sepsis.*
- Built Python RNA-seq and genetic analysis pipelines across 500+ patient samples (STAR, Salmon, differential expression) and trained scikit-learn/XGBoost classifiers (78% held-out accuracy); demonstrated that pre-infection IRAK-1 levels dictate inflammatory response magnitude.

---

## Publications

1. Pandey, M., Subramanian Sahasranamam, A., Higginson, D. [Abstract 238: Targeted degradation of DNA ligase IV through a double-stranded DNA-based PROTAC for precision radiosensitization](https://doi.org/10.1158/1538-7445.AM2026-238). AACR Annual Meeting 2026. *Cancer Research* 86(7_Supplement):238 (2026). Near-complete LIG4 degradation at ~10 nM in U2OS and HeLa, with RPE1 and HEK293T spared; suppresses NHEJ repair without activating HR; enhances radiosensitization. [Write-up →](/blog/2026/04/01/aacr-2026-lig4-protac-poster.html)
2. Helmuth, R., et al. Integrin Activation as a Novel Therapeutic Strategy for Podocytopathies: FR-PO727. *Journal of the American Society of Nephrology* 33.11S (2022): 521.

---

## Education

**Master of Science in Biology (Computational Biology)** | New Jersey Institute of Technology | Newark, NJ | *Jan 2019 – May 2021*<br>
*Thesis: The Role of IRAK-1 in Sepsis*

**Bachelor of Science in Biology & Computer Science** | Valparaiso University | Valparaiso, IN | *Aug 2014 – May 2018*<br>
*Minor in Chemistry*

---

## Certifications

**Introduction to Molecular Modeling in Drug Discovery**<br>
Schrödinger, 2022

**Advanced Image Analysis using MATLAB**<br>
Memorial Sloan Kettering Cancer Center, 2022

</div>

<div class="cv-sidebar" markdown="1">

## Technical Skills

**Programming & Development:**
- Python, R, MATLAB
- Java
- HTML, CSS, JavaScript, TypeScript
- CI/CD, Version Control (Git)
- Test-Driven Development (TDD)
- Bash, Shell Scripting
- Linux/Unix, HPC (SLURM, PBS, SGE)
- Cloud Computing (AWS, GCP)
- Database Design & Management (MySQL, PostgreSQL, MongoDB)
- Parallel Computing, GPU Programming (CUDA)
- Containerization (Docker, Singularity & Kubernetes)

**AI/ML & Geometric Deep Learning:**
- TensorFlow, PyTorch
- Hugging Face, scikit-learn, SciPy
- E(3)-Equivariant & Graph Neural Networks
- Foundational Model Architecture
- Generative AI & LLM development
- Neural Networks, CNNs, RNNs, GANs, Diffusion Models & Transformers
- Model Optimization & Hyperparameter Tuning
- Reinforcement, Transfer & Few-Shot Learning

**Structural Biology & Drug Discovery:**
- Protein Structure Prediction 
- Protein-Protein & Protein-Ligand Docking
- Molecular Dynamics, Alchemical FEP & MM-GBSA/PBSA
- High-Throughput Virtual Screening
- *De Novo* Inhibitor/Degrader Design (Small Molecule, Peptide, ADC/PROTAC/AOC)
- Pocket Selectivity Analysis
- QSAR/QSPR & ADMET Modeling
- Binding Affinity Prediction
- Pharmacophore Modeling

**Bioinformatics:**
- Pipeline Development (Snakemake, Nextflow)
- NGS Analysis (Illumina, Nanopore)
- RNA-seq, ChIP-seq, ATAC-seq
- Variant Calling (GATK, FreeBayes)
- Genome Assembly, Annotation
- Genomic, Transcriptomic & Proteomic analysis
- Sequence Alignment (BLAST, HMMER, Clustal)
- Phylogenetic Analysis
- Single-Cell Sequencing Analysis

**Data Analysis & Visualization:**
- Statistical Analysis & Modeling
- Data Mining & Pattern Recognition

**Wet-Lab Techniques:**
- Cell & Tissue Culture
- ELISA & Immunoassays
- Cell Adhesion & Migration Assays
- Electrophysiology, Patch Clamp
- PCR/qPCR, RPA
- Western Blotting, IFC & IHC
- Protein, DNA Purification

</div>
</div>
