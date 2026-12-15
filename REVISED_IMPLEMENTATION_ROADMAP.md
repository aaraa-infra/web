# AARAA SEO Intelligence: Revised Phased Implementation Roadmap

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Governance Standard:** Phased Approval Gate Model (Strict Zero-Write Audit Baseline)  
**Author:** Principal SEO Systems Architect & Google Antigravity Engineer  
**Date:** November 26, 2026  
**Status:** SPECIFICATION ONLY (Pending User Authorization at Gate 0)  

---

## 1. Governance Principles & Phase Gate Protocol

To eliminate risk to AARAA Infrastructure's production website and Next.js platform, this roadmap enforces a strict **Phase Gate Protocol**:

1. **Explicit Authorization at Every Gate:** No phase may commence until the preceding phase meets 100% of its measurable acceptance criteria, provides complete test evidence, and receives explicit, written authorization from the user.
2. **Read-Only / Zero-Mutation Mandate:** Audit agents are strictly isolated from implementation agents. Audits operate in read-only mode and cannot write to Next.js routes, components, metadata, sitemaps, or image assets.
3. **Smallest Useful Increments:** Work is broken into small, independently testable units. Each specialist agent is validated in isolation before fleet orchestration.
4. **Instant Reversibility:** Every phase includes exact, one-command rollback procedures that restore the workspace to its previous state with zero residual side effects.

---

## 2. High-Level Roadmap Overview

```mermaid
flowchart LR
    P0["Phase 0<br>Runtime & Baseline Verification<br>(CURRENT GATE)"] -->|User Approval| P1["Phase 1<br>Governance Foundation &<br>Specialist 1 Pilot"]
    P1 -->|User Approval| P2["Phase 2<br>Multi-Agent Audit<br>Orchestration Engine"]
    P2 -->|User Approval| P3["Phase 3<br>Ten Specialist Agents<br>Fleet Deployment"]
    P3 -->|User Approval| P4["Phase 4<br>Comprehensive Dual-Surface<br>Audit Execution"]
    P4 -->|User Approval| P5["Phase 5<br>Continuous Regression<br>Monitoring & CI/CD"]
```

---

## 3. Detailed Phase Specifications

### Phase 0: Runtime, Environment & Baseline Verification *(Current Phase Gate)*
- **Objective:** Empirically verify the Antigravity execution environment, Python dependencies, and actual AARAA Next.js 15 repository assets without creating implementation files, modifying production code, or installing packages.
- **Tasks Completed:**
  - [x] Verified Antigravity tool interfaces (`run_workflow`, `define_subagent`, `run_command`, `read_file`, `write_file`).
  - [x] Confirmed Terminal Sandbox isolation rules (Standard Sandbox Mode vs Bypass Sandbox Mode).
  - [x] Verified host Python runtime (Python 3.13.14 on Windows; `requests`, `urllib3`, `pillow`, `pydantic` present; `bs4` missing).
  - [x] Verified exact AARAA repository inventories: 415 legacy HTML pages, 1,042 mapped image assets in `lib/image-metadata-map.json`, 69 static URLs in `public/sitemap.xml`, 7 active jobs in `data/local_jobs.json` producing 11 dynamic URLs in `app/sitemap-jobs.xml` (combined total: 80 canonical sitemap URLs).
  - [x] Produced the 7 required architectural, security, scoring, and test specification documents.
- **Verification Gate (Gate 0):** User reviews the 7 evaluation and architecture documents. Work stops completely until explicit user authorization is provided.

---

### Phase 1: Safe Governance Foundation & Specialist 1 Pilot
- **Objective:** Establish immutable repository rules, deploy the primary progressive disclosure skill, implement the zero-dependency Python HTML parser, and deploy Specialist 1 (`seo-technical`) as a working pilot.
- **Work Breakdown Structure:**
  - **Task 1.1:** Create `.agents/rules/seo-governance.md` enforcing zero-write constraints, canonical URL invariance (`https://www.aaraainfrastructure.com/<clean-slug>`), and sitemap preservation. File size strictly capped < 24 KB.
  - **Task 1.2:** Create `.agents/rules/sandbox-safety.md` documenting SSRF boundaries and network isolation.
  - **Task 1.3:** Create `.agents/skills/seo/SKILL.md` with progressive disclosure frontmatter covering all 10 specialist domains and user trigger keywords.
  - **Task 1.4:** Implement `scripts/parse_html_native.py` using Python's standard library `html.parser` (zero external dependencies).
  - **Task 1.5:** Deploy Specialist 1: Technical SEO Specialist (`.agents/agents/technical.agent.md` and `.agents/skills/seo-technical/SKILL.md`).
- **Inputs:** AARAA Next.js source code (`next.config.mjs`, `app/[[...slug]]/page.js`).
- **Outputs:** Verified governance rules, standard parser, and working Technical SEO specialist agent.
- **Acceptance Criteria & Test Evidence:**
  1. `git status` confirms zero modified production files.
  2. `python scripts/parse_html_native.py` parses `legacy-pages/index.html` extracting title, canonical, and meta tags with 100% accuracy.
  3. Technical SEO Specialist successfully audits `next.config.mjs` and outputs valid JSON adhering to Master Findings Schema.
- **Rollback Instructions:**
  ```powershell
  Remove-Item -Path ".agents\rules\seo-governance.md", ".agents\rules\sandbox-safety.md", "scripts\parse_html_native.py" -Force
  git checkout -- .agents/skills/
  ```

---

### Phase 2: Dynamic Multi-Agent Audit Orchestrator Engine
- **Objective:** Construct and test the master dynamic workflow engine using Antigravity's native `run_workflow` Python primitives (`phase`, `agent`, `parallel`, `log`).
- **Work Breakdown Structure:**
  - **Task 2.1:** Construct `.agents/workflows/aaraa_seo_full_audit.py` with 3 sequential phases:
    1. Phase 1: Workspace Grounding (validating Next.js configs and baseline).
    2. Phase 2: Parallel Specialist Fan-Out (dispatching specialist agents concurrently via `parallel()`).
    3. Phase 3: Synthesis & Reporting (PERCEIVE → ANALYZE → VALIDATE → ACT synthesis).
  - **Task 2.2:** Implement mathematical scoring aggregator in Python computing domain and composite scores.
  - **Task 2.3:** Implement structured JSON report emitter saving outputs to `docs/seo/reports/audit-[timestamp].json`.
  - **Task 2.4:** Implement Markdown report generator creating `docs/seo/reports/SEO_AUDIT_[timestamp].md`.
- **Inputs:** Technical SEO Specialist from Phase 1 + Mock data for remaining specialists.
- **Outputs:** Validated dynamic workflow engine executable via `run_workflow`.
- **Acceptance Criteria & Test Evidence:**
  1. `run_workflow` executes `aaraa_seo_full_audit.py` in test mode without uncaught Python exceptions.
  2. Structured JSON artifact validates against the Master Findings JSON Schema.
  3. Pre/post git status assertion verifies zero files mutated during execution.
- **Rollback Instructions:**
  ```powershell
  Remove-Item -Path ".agents\workflows\aaraa_seo_full_audit.py" -Force
  ```

---

### Phase 3: Specialist Agent Fleet Deployment (Remaining 9 Specialists)
- **Objective:** Deploy and independently calibrate Specialists 2 through 10, tailoring each to AARAA Infrastructure's specific codebase.
- **Work Breakdown Structure:**
  - **Task 3.1:** Deploy Specialist 2 (`seo-cwv-performance`): Audit `image-metadata-map.json` and font preloads.
  - **Task 3.2:** Deploy Specialist 3 (`seo-content-eeat`): Audit 14+ years experience, ISO credentials, thin pages.
  - **Task 3.3:** Deploy Specialist 4 (`seo-schema`): Audit `LocalBusiness`, `Organization`, and `JobPosting` JSON-LD.
  - **Task 3.4:** Deploy Specialist 5 (`seo-geo-aeo`): Audit answer-first copy, AI bot rules in robots.txt, and llms.txt readiness.
  - **Task 3.5:** Deploy Specialist 6 (`seo-local-regional`): Audit Chennai hub, industrial corridors, and `/location/` doorway guards.
  - **Task 3.6:** Deploy Specialist 7 (`seo-sitemap-indexing`): Audit 69 static + 11 dynamic sitemap URLs.
  - **Task 3.7:** Deploy Specialist 8 (`seo-image`): Audit 1,042 mapped assets, alt tags, and logo fallback error guards.
  - **Task 3.8:** Deploy Specialist 9 (`seo-internal-linking`): Audit topical silos, service-to-case-study links, zero dead-ends.
  - **Task 3.9:** Deploy Specialist 10 (`seo-regression-monitor`): Baseline snapshot capture and diffing engine.
- **Inputs:** Agent specifications from `SEO_AGENT_SPECIFICATIONS.md`.
- **Outputs:** Complete 10-specialist fleet defined in `.agents/agents/` and `.agents/skills/`.
- **Acceptance Criteria & Test Evidence:**
  1. Each of the 9 specialist agents executes individually against test fixtures and returns valid JSON findings.
  2. Missing data correctly produces `DATA_UNAVAILABLE` rather than passing grades.
  3. Zero production files modified.
- **Rollback Instructions:**
  ```powershell
  Remove-Item -Path ".agents\agents\*.agent.md" -Force
  ```

---

### Phase 4: Comprehensive Dual-Surface Audit Execution
- **Objective:** Execute the first complete, end-to-end AARAA SEO Intelligence audit across both Static Source Code (Surface A) and Rendered Live Website (Surface B).
- **Work Breakdown Structure:**
  - **Task 4.1:** Execute Surface A (Static Next.js Codebase Audit) in Standard Sandbox Mode (zero network).
  - **Task 4.2:** Execute Surface B (Rendered Live Website Probe) targeting `https://www.aaraainfrastructure.com/` using SSRF-hardened `url_safety.py`.
  - **Task 4.3:** Synthesize findings across all 10 domains using Gemini Pro.
  - **Task 4.4:** Publish `docs/seo/reports/AARAA_SEO_AUDIT_INITIAL.md` and `audit-initial.json`.
- **Inputs:** Fully deployed fleet from Phase 3.
- **Outputs:** Verified AARAA SEO Health Score (0-100), domain breakdowns, and prioritized action matrix.
- **Acceptance Criteria & Test Evidence:**
  1. Full dual-surface audit completes in under 3 minutes.
  2. Audit report contains exact code citations and HTTP evidence for every deduction.
  3. `git status` verifies zero production code changes.
- **Rollback Instructions:**
  ```powershell
  Remove-Item -Path "docs\seo\reports\AARAA_SEO_AUDIT_INITIAL.md", "docs\seo\reports\audit-initial.json" -Force
  ```

---

### Phase 5: Continuous Regression Monitoring & Pre-Deployment CI/CD
- **Objective:** Establish the approved Golden SEO Baseline (`data/seo_baseline.json`) and configure automated regression diffing.
- **Work Breakdown Structure:**
  - **Task 5.1:** Generate approved `data/seo_baseline.json` containing canonical URLs, title algorithms, and schema.
  - **Task 5.2:** Implement `scripts/diff_seo_baseline.py` comparing staging/build outputs against the baseline.
  - **Task 5.3:** Create `.agents/workflows/aaraa_seo_regression.py` for automated pre-deployment checking.
- **Inputs:** Approved findings from Phase 4.
- **Outputs:** Active regression monitoring suite.
- **Acceptance Criteria & Test Evidence:**
  1. Test script deliberately injects simulated title alteration into test copy; regression monitor detects and fails with exit code 1.
  2. Baseline comparison verifies 100% match on production source.
- **Rollback Instructions:**
  ```powershell
  Remove-Item -Path "data\seo_baseline.json", "scripts\diff_seo_baseline.py", ".agents\workflows\aaraa_seo_regression.py" -Force
  ```

---

## 4. Phase Gate Summary Table

| Phase | Core Objective | Key Deliverables | Quality Gate Criteria | Authorization Gate |
| :---: | :--- | :--- | :--- | :---: |
| **Phase 0** | Runtime & Asset Verification | 7 Master Architecture Docs | 100% Verified Specifications | **GATE 0 (CURRENT)** |
| **Phase 1** | Governance & Specialist 1 | Rules, Native Parser, Specialist 1 | Zero dependencies, Native parser test pass | **GATE 1** |
| **Phase 2** | Dynamic Workflow Engine | `aaraa_seo_full_audit.py` | `run_workflow` test pass, pre/post git clean | **GATE 2** |
| **Phase 3** | 10-Specialist Fleet | Remaining 9 Specialists | All 10 specialists pass schema tests | **GATE 3** |
| **Phase 4** | Comprehensive Full Audit | Initial Audit Report & JSON | Complete evidence, score computed | **GATE 4** |
| **Phase 5** | Regression & CI/CD | `seo_baseline.json`, Regression diff | Simulated drift detection pass | **GATE 5** |
