# Phase 2 Implementation Roadmap
## Controlled Phased Rollout Blueprint & Human Approval Gates

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Environment:** Google Antigravity on Windows 11  
**Architecture Document:** `PHASE_2_IMPLEMENTATION_ROADMAP.md`  
**Status:** SPECIFICATION ONLY (Architecture Planning — Implementation Not Authorized)  
**Controlling Governance:** `.agents/rules/seo-governance.md` (Version 1.1.0)  

---

## 1. Executive Summary & Phased Delivery Strategy

Phase 2 transitions the validated Phase 1 pilot into a production-grade, multi-agent SEO intelligence system. To guarantee complete stability, zero production code risk, and continuous governance compliance, Phase 2 is broken into **seven discrete, strictly gated milestones (Phase 2A through Phase 2G)**.

```mermaid
flowchart TD
    G1["GATE 1: User Approval of Phase 2 Planning"] --> M2A["Milestone 2A:<br>Orchestrator Foundation & FSM"]
    M2A --> G2["GATE 2: User Approval of 2A"]
    G2 --> M2B["Milestone 2B:<br>Specialist Registration & Contract Validator"]
    M2B --> G3["GATE 3: User Approval of 2B"]
    G3 --> M2C["Milestone 2C:<br>Specialist Execution Fan-Out (S1-S9)"]
    M2C --> G4["GATE 4: User Approval of 2C"]
    G4 --> M2D["Milestone 2D:<br>Evidence Aggregation & Deduplication"]
    M2D --> G5["GATE 5: User Approval of 2D"]
    G5 --> M2E["Milestone 2E:<br>Scoring & Report Generation"]
    M2E --> G6["GATE 6: User Approval of 2E"]
    G6 --> M2F["Milestone 2F:<br>Regression Monitor & Baseline Diffing"]
    M2F --> G7["GATE 7: User Approval of 2F"]
    G7 --> M2G["Milestone 2G:<br>End-to-End Acceptance & Verification"]
    M2G --> PROD["PHASE 2 CLOSURE & GOVERNANCE SIGN-OFF"]
```

> [!IMPORTANT]
> **Human Approval Gate Rule:**  
> No milestone may commence automatically. Each milestone requires a complete acceptance report, zero-mutation verification, and **explicit written authorization from the user** before the subsequent milestone begins.

---

## 2. Itemized Milestone Specifications

### Milestone 2A: Orchestrator Foundation
- **Scope:**
  - Build the core coordinator CLI script `scripts/orchestrate_seo_audit.py`.
  - Implement session initialization, unique audit run IDs (`AUDIT-<TIMESTAMP>-<HASH>`), pre-flight checks, and CLI flags (`--repo-root`, `--specialists`, `--all`, `--pretty`).
  - Implement the Finite State Machine (FSM) skeleton.
- **Files Created / Changed:**
  - `scripts/orchestrate_seo_audit.py` (New)
  - `reports/seo/runs/` (Directory structure)
- **Dependencies:** Python 3 standard library only (`argparse`, `datetime`, `json`, `os`, `sys`, `pathlib`).
- **Security Considerations:** Enforce pre-audit `git status` check. Abort immediately if tracked files are dirty.
- **Acceptance Criteria:** CLI runs, generates valid run ID, creates run directory under `reports/seo/runs/`, and exits with code 0.
- **Rollback Procedure:** Delete `scripts/orchestrate_seo_audit.py`.
- **Human Approval Gate:** User reviews Milestone 2A report and approves Milestone 2B.

---

### Milestone 2B: Specialist Registration & Contract Validator
- **Scope:**
  - Implement `scripts/lib/contract_validator.py` adhering to `PHASE_2_SPECIALIST_CONTRACT.md`.
  - Register Specialist 1 (`scripts/audit_technical_seo.py`) as the first active specialist in the orchestrator registry.
  - Test validation pipeline against Specialist 1 JSON outputs.
- **Files Created / Changed:**
  - `scripts/lib/contract_validator.py` (New)
  - `scripts/orchestrate_seo_audit.py` (Updated to register S1)
- **Dependencies:** Milestone 2A completion.
- **Security Considerations:** Validate all fields before deserializing. Reject malformed payloads.
- **Acceptance Criteria:** Contract validator passes on Specialist 1 output and correctly flags intentional schema omissions.
- **Rollback Procedure:** Delete `contract_validator.py`, revert orchestrator registration.
- **Human Approval Gate:** User reviews Milestone 2B report and approves Milestone 2C.

---

### Milestone 2C: Specialist Execution Fan-Out (Specialists 2–9)
- **Scope:**
  - Implement deterministic audit runners for Specialists 2 through 9:
    - `scripts/audit_cwv_seo.py` (Specialist 2)
    - `scripts/audit_content_seo.py` (Specialist 3)
    - `scripts/audit_schema_seo.py` (Specialist 4)
    - `scripts/audit_geo_seo.py` (Specialist 5)
    - `scripts/audit_local_seo.py` (Specialist 6)
    - `scripts/audit_sitemap_seo.py` (Specialist 7)
    - `scripts/audit_images_seo.py` (Specialist 8)
    - `scripts/audit_links_seo.py` (Specialist 9)
  - Implement Antigravity agent personas in `.agents/agents/`.
  - Wire parallel execution via `concurrent.futures.ProcessPoolExecutor` with 30s timeout per process.
- **Files Created / Changed:**
  - 8 new audit scripts under `scripts/audit_*.py`.
  - 8 new agent personas under `.agents/agents/*.md`.
  - `scripts/orchestrate_seo_audit.py` (Updated to fan out S1–S9).
- **Dependencies:** Milestone 2B completion.
- **Security Considerations:** Read-only subprocess boundaries. Memory and CPU limits. Subprocess termination on timeout.
- **Acceptance Criteria:** All 9 specialists execute concurrently in < 15 seconds total; each outputs schema-compliant JSON.
- **Rollback Procedure:** Remove created scripts and persona files.
- **Human Approval Gate:** User reviews Milestone 2C report and approves Milestone 2D.

---

### Milestone 2D: Evidence Aggregation & Deduplication
- **Scope:**
  - Implement `scripts/lib/evidence_aggregator.py`.
  - Implement SHA-256 deterministic finding fingerprinting (`compute_finding_fingerprint`).
  - Implement cross-domain deduplication resolution (highest severity wins, union of provenance, single point deduction).
  - Serialize consolidated evidence to `reports/seo/runs/<audit_run_id>/evidence_ledger.json`.
- **Files Created / Changed:**
  - `scripts/lib/evidence_aggregator.py` (New)
  - `scripts/orchestrate_seo_audit.py` (Updated to invoke aggregator)
- **Dependencies:** Milestone 2C completion.
- **Security Considerations:** Isolate untrusted body strings via `wrap_untrusted()` before storing in evidence ledger.
- **Acceptance Criteria:** Overlapping test findings (e.g. canonical mismatch) are unified into a single finding without duplicate deductions.
- **Rollback Procedure:** Delete `evidence_aggregator.py`.
- **Human Approval Gate:** User reviews Milestone 2D report and approves Milestone 2E.

---

### Milestone 2E: Composite Scoring & Executive Report Generation
- **Scope:**
  - Implement `scripts/lib/scoring_engine.py` adhering to `SEO_SCORING_FRAMEWORK.md`.
  - Calculate domain scores with exact weights ($w_i$).
  - Enforce **70.0/100 cap** for `DATA_UNAVAILABLE` and **50.0/100 cap** for `ERROR`.
  - Implement executive markdown report generator rendering `reports/seo/AARAA_SEO_AUDIT_<run_id>.md`.
  - Implement JSON summary generator `reports/seo/runs/<run_id>/audit_summary.json`.
- **Files Created / Changed:**
  - `scripts/lib/scoring_engine.py` (New)
  - `scripts/lib/report_generator.py` (New)
  - `scripts/orchestrate_seo_audit.py` (Updated)
- **Dependencies:** Milestone 2D completion.
- **Security Considerations:** Protect report directory against path traversal attacks.
- **Acceptance Criteria:** Executive markdown report renders clean scorecard, findings tables, and missing data disclosures.
- **Rollback Procedure:** Delete scoring and reporting modules.
- **Human Approval Gate:** User reviews Milestone 2E report and approves Milestone 2F.

---

### Milestone 2F: Regression Monitor & Golden Baseline Integration
- **Scope:**
  - Implement Specialist 10 (`scripts/audit_regression_seo.py`) and persona `.agents/agents/seo-regression.md`.
  - Implement golden baseline generator (`--save-baseline`) saving to `reports/seo/seo_baseline.json`.
  - Implement baseline diffing engine: flags critical regressions, score drift (> 5.0 pts), and new findings.
  - Implement Master Quality Gate Multiplier: $M_{\text{gate}} = 0.00$ if critical regression detected.
- **Files Created / Changed:**
  - `scripts/audit_regression_seo.py` (New)
  - `.agents/agents/seo-regression.md` (New)
  - `reports/seo/seo_baseline.json` (New golden baseline)
- **Dependencies:** Milestone 2E completion.
- **Security Considerations:** Prevent overwriting golden baseline unless explicit `--force-update-baseline` flag is passed.
- **Acceptance Criteria:** Injecting an artificial regression (e.g. simulated noindex) forces $M_{\text{gate}} = 0.00$ and triggers audit failure.
- **Rollback Procedure:** Revert baseline, delete regression runner.
- **Human Approval Gate:** User reviews Milestone 2F report and approves Milestone 2G.

---

### Milestone 2G: End-to-End Acceptance Testing & Governance Audit
- **Scope:**
  - Author and execute complete acceptance test suite (`scripts/tests/test_phase2_e2e.py`) verifying all 20 test criteria in `PHASE_2_ARCHITECTURE_ACCEPTANCE_TESTS.md`.
  - Conduct full pre/post Git reconciliation.
  - Author `PHASE_2_ACCEPTANCE_REPORT.md` and update `AARAA_SEO_ALL_CHANGES_MASTER.md`.
- **Files Created / Changed:**
  - `scripts/tests/test_phase2_e2e.py` (New)
  - `PHASE_2_ACCEPTANCE_REPORT.md` (New)
  - `AARAA_SEO_ALL_CHANGES_MASTER.md` (Updated)
- **Dependencies:** Milestones 2A through 2F completion.
- **Security Considerations:** Assert 0 tracked modifications across the entire repository.
- **Acceptance Criteria:** 20 / 20 acceptance tests pass; zero governance violations.
- **Human Approval Gate:** Final Phase 2 sign-off by user.

---

## 3. Milestone Summary Matrix

| Milestone | Scope Summary | New Files | Output Artifact | Approval Gate |
| :---: | :--- | :---: | :--- | :---: |
| **Phase 2A** | Orchestrator CLI & FSM Skeleton | 1 | `reports/seo/runs/<id>/` | **GATE 1** |
| **Phase 2B** | Contract Validator & S1 Registration | 1 | Validated Contract Pipeline | **GATE 2** |
| **Phase 2C** | S2–S9 Execution Fan-Out & Personas | 16 | Parallel Audit Execution | **GATE 3** |
| **Phase 2D** | Evidence Aggregation & Deduplication | 1 | `evidence_ledger.json` | **GATE 4** |
| **Phase 2E** | Scoring Engine & Report Generator | 2 | `AARAA_SEO_AUDIT_<id>.md` | **GATE 5** |
| **Phase 2F** | Regression Monitor & Baseline Diffing | 3 | `seo_baseline.json` | **GATE 6** |
| **Phase 2G** | End-to-End Acceptance Verification | 2 | `PHASE_2_ACCEPTANCE_REPORT.md` | **GATE 7** |
