# YCCEHACKKUMBH2026_SegfaultSurvivors
# MED-02: Predictive Pathogen Escape, Host-Entry, and In-Body Tropism Simulator

**Track:** HackKumbh 2026 — MedTech (Pure Software)  
**Category:** Computational Virology, Microbiology & Systems Biology  
**Domains:** Pandemic Preparedness, Vaccine Design & Antimicrobial Resistance (AMR)  
**Target Users:** Vaccine researchers, infectious-disease clinicians, and public-health epidemiologists  
**SDG Alignment:** SDG 3 (Good Health and Well-being), SDG 9 (Industry, Innovation and Infrastructure)

---

## Project Description

Traditional pathogen surveillance is reactive—public health teams typically detect immune escape or antibiotic resistance only after variants spread widely or treatments fail. **MED-02** is a prospective, software-only forecasting and mechanistic simulation platform that evaluates unseen viral or bacterial mutations **before** an outbreak occurs.

Using strictly **pre-cutoff historical training data** (zero data leakage), the system combines **ESM2** protein embeddings, evolutionary sequence models, and structural accessibility to rank unseen mutations by viability-gated escape/AMR risk. It then maps surface-protein mutations onto human organ receptor expression profiles (**nasal, lung, gut, CNS, and liver**), runs live **coupled target-cell-limited ODEs** (`scipy.integrate.solve_ivp`) under immune pressure, and pinpoints conserved low-escape vulnerability sites for durable epitopes or combination therapies.

---

## Core Capabilities & Scope

### In Scope (MVP)
1. **Prospective Escape & AMR Forecaster:** Ranks unseen mutations by viability and escape/resistance risk using ESM2 log-likelihood deltas, evolutionary entropy, and structural accessibility.
2. **Host-Receptor & Tissue-Tropism Mapper:** Links pathogen mutations to **Human Protein Atlas (HPA)** and **GTEx** expression profiles across **nasal, lung, gut, CNS, and liver**.
3. **Within-Host Organ Spread Simulator:** Coupled 5-compartment target-cell-limited ODE model that re-integrates live when receptor affinity or antibody neutralization parameters change.
4. **Mutation-Proof Countermeasure Advisor:** Identifies conserved, mutation-constrained, low-escape sites for durable vaccine epitopes or drug combinations.
5. **Blind FASTA Gate & 3D UX:** Separates real escape/tropism threats from harmless neutral decoys in an uploaded FASTA file, paired with a **3Dmol.js** escape heatmap and body-compartment visualizer.

### Explicitly Out of Scope
* Pretraining protein language models from scratch or wet-lab viral assay protocols.
* Full 3D molecular dynamics (MD) simulations of whole viral capsids.
* Global epidemiological city-to-city flight network modeling.
* Clinical prescribing recommendations.

---

## Datasets & Stack

| Component | Sources / Technologies |
| :--- | :--- |
| **Viral Escape & Evolution** | EVEscape Open Datasets (SARS-CoV-2, HIV, Influenza, Lassa, Nipah), Nextstrain Open Phylogenies, Bloom Lab DMS |
| **Bacterial AMR** | NCBI NDARO, BV-BRC public bacterial genomes with susceptibility labels |
| **Host Receptor Expression** | Human Protein Atlas (HPA), GTEx Portal |
| **ML & Bioinformatics** | `fair-esm` (ESM2), Biopython, scikit-learn / LightGBM |
| **Mechanistic Modeling** | `scipy.integrate.solve_ivp` (coupled 5-organ ODE kinetics) |
| **Visualization** | 3Dmol.js (3D escape heatmap), interactive 5-organ body visualizer |

---

## Hard Constraints & Zero-Leakage Protocol

* **Strict Temporal Holdout:** Models are trained and calibrated **only** on pre-cutoff strains (e.g., pre-Omicron, `< 2021-11-01`). Post-cutoff strains are strictly held out for evaluation.
* **Quantitative Baseline Beat:** `EVAL_REPORT.md` reports temporal-holdout **AUROC** and **Recall** predicting future VOCs and DMS escape, strictly beating a random mutation baseline.
* **Live Mechanistic Kinetics:** Organ-spread ODE curves re-integrate quantitatively via `solve_ivp` whenever receptor affinity or neutralization parameters are updated.
* **Live Stage Gate:** Must separate real escape/tropism mutations from harmless neutral decoys in an unseen blind mutant FASTA upload.

---

## Judging Rubric Alignment (100 Points)

| Criterion | Points | How MED-02 Addresses It |
| :--- | :---: | :--- |
| Retrospective Time-Machine Accuracy | **30** | Pre-cutoff temporal holdout AUROC & Recall vs. random baseline + blind FASTA threat-vs-decoy gate |
| Tropism Mapping & Organ Spread Kinetics | **25** | HPA/GTEx 5-organ receptor mapping + live coupled `solve_ivp` target-cell-limited ODEs |
| Conserved Vulnerability Identification | **20** | Low-entropy, low-escape, structurally constrained site ranking for durable targets |
| Bioinformatics Pipeline & Zero Leakage | **15** | Clean FASTA parsing, cached ESM2 inference, automated date-cutoff assertions, `EVAL_REPORT.md` |
| Interactive 3D Protein & Body Trajectory UX | **10** | 3Dmol.js protein escape heatmap linked to live 5-organ ODE trajectories |

---

## Quickstart

```bash
# 1. Install dependencies
pip install fair-esm biopython scipy scikit-learn lightgbm pandas numpy matplotlib requests

# 2. Run the end-to-end pipeline (generates EVAL_REPORT.md and organ_ode_comparison.png)
python med02_pipeline.py
