# AARAA SEO Antigravity Integration: Phased Implementation Plan

**Target Project:** AARAA Infrastructure Next.js Platform (`https://www.aaraainfrastructure.com/`)  
**Architecture:** Antigravity Native Multi-Agent System  
**Author:** Senior SEO Systems Architect  
**Date:** November 25, 2026  
**Status:** PROPOSED & PENDING USER APPROVAL  

---

## 1. Plan Overview & Governance Principles

This implementation plan details the step-by-step rollout to transition the audited Claude SEO capabilities into a fully native, sandboxed Google Antigravity capability for AARAA Infrastructure.

### Strict Governance Mandates:
- **Phase Gate Model**: Work proceeds strictly phase-by-phase. No implementation starts until the evaluation documents are reviewed and approved.
- **Read-Only / Non-Destructive**: Every audit tool and routine runs in read-only mode. Production code, assets, metadata, sitemaps, and robots.txt are protected against accidental writes.
- **Zero-Drift Guarantee**: Existing Next.js 15 routing, dynamic canonical URL resolution, dynamic foundation-year SEO titles, and deferred analytics are strictly preserved.
- **Sandboxed Execution**: All preparatory and local code inspection runs in Standard Sandbox Mode. Outbound network checks adhere strictly to SSRF safety rules.

---

## 2. Phased Rollout Schedule

| Phase | Title | Scope & Objectives | Deliverables | Verification Gate |
| :---: | :--- | :--- | :--- | :--- |
| **Phase 0** | **Source Audit & Evaluation** *(Current)* | Inspect public repo, map AGY compatibility, define architecture, assess security. | 5 Evaluation MD Documents | Formal User Review & Approval |
| **Phase 1** | **Governance Rules & Foundation Setup** | Create `.agents/rules/seo-governance.md`, sanitize `.agents/skills/seo/`, resolve Python parsing dependencies. | Core rules & lightweight fallback parser | Rule deduplication and syntax test |
| **Phase 2** | **Dynamic Workflow Engine** | Build `aaraa_seo_audit.py` using AGY `run_workflow` primitives (`agent`, `parallel`, `phase`). | `aaraa_seo_audit.py` workflow script | Dry-run execution with mock data |
| **Phase 3** | **Specialist Skill Calibration** | Adapt all 10 specialist SEO skills with AARAA EPC/Civil context and references. | 10 calibrated `.agents/skills/` | Progressive disclosure trigger tests |
| **Phase 4** | **Initial End-to-End Audit Execution** | Run comprehensive read-only audit across static Next.js source and live website. | Full AARAA SEO Audit Report (0-100 score) | Scorecard review & verification |
| **Phase 5** | **Regression Monitoring & CI/CD** | Implement baseline snapshot capture and post-build automated diffing. | `aaraa_seo_regression.py` & baseline JSON | Simulated code change drift test |

---

## 3. Work Breakdown Structure (WBS) & Task Details

### Phase 1: Governance Rules & Foundation Setup
- [ ] **Task 1.1: Deploy SEO Governance Rules (`.agents/rules/seo-governance.md`)**
  - Enforce zero-write constraints on `app/layout.js`, `app/[[...slug]]/page.js`, `next.config.mjs`, and `public/robots.txt`.
  - Declare canonical URL patterns (`https://www.aaraainfrastructure.com/<clean-slug>`) as immutable.
  - Enforce max 24KB rule size to stay within AGY rule limits.
- [ ] **Task 1.2: Standardize Primary Skill Frontmatter (`.agents/skills/seo/SKILL.md`)**
  - Update description for progressive disclosure: "Comprehensive SEO audit and governance for AARAA Infrastructure. Analyzes technical SEO, Core Web Vitals, E-E-A-T, Schema, GEO, local search, sitemaps, images, internal links, and SEO drift."
  - Ensure compatibility with both natural language intent and `/seo <command>` invocation.
- [ ] **Task 1.3: Provide Zero-Dependency Python Fallback Parser (`scripts/parse_html_native.py`)**
  - Implement a lightweight parser using Python's standard library `html.parser` to extract titles, meta descriptions, canonical links, heading structures, image attributes, and JSON-LD scripts.
  - Eliminates dependency failure when `beautifulsoup4` is not present in the host Python environment.

### Phase 2: Dynamic Workflow Engine
- [ ] **Task 2.1: Construct `aaraa_seo_audit.py` Dynamic Workflow**
  - Implement three sequential phases:
    1. `phase("1. Workspace & Static Code Grounding")`: Read Next.js configuration and sitemap.
    2. `phase("2. Parallel Multi-Agent Specialist Fan-Out")`: Concurrently dispatch all 10 specialist auditors using `parallel(specialist_list, fn)`.
    3. `phase("3. 10-Principle Synthesis & Reporting")`: Aggregate findings through PERCEIVE → ANALYZE → VALIDATE → ACT phases into a unified health score and prioritized action matrix.
- [ ] **Task 2.2: Define Subagent Tool & Schema Contracts**
  - Require each specialist subagent to return structured JSON adhering to a common schema (`domain`, `health_score`, `critical_issues`, `warnings`, `passes`, `evidence`, `falsifiability_check`).

### Phase 3: Specialist Skill Calibration (The 10 Domains)
- [ ] **Task 3.1: Technical SEO Calibration**
  - Focus: Dynamic route inspection, canonical tag matching, 301 redirect map verification in `next.config.mjs`.
- [ ] **Task 3.2: Core Web Vitals Calibration**
  - Focus: Image dimension enrichment verification (`lib/image-metadata-map.json`), hero image `fetchpriority="high"`, font preloading, and non-blocking analytics inspection.
- [ ] **Task 3.3: Content & E-E-A-T Calibration**
  - Focus: Civil, EPC, Solar, PEB engineering credentials; client trust signals; experience metrics (14+ years).
- [ ] **Task 3.4: Schema & JSON-LD Calibration**
  - Focus: Strict Schema.org validation for `Organization`, `LocalBusiness`, `JobPosting`, and `BreadcrumbList`.
- [ ] **Task 3.5: AI Search (GEO/AEO) Calibration**
  - Focus: Conversational extractability, answer-first paragraphs, `robots.txt` AI crawler rules, and `llms.txt` readiness.
- [ ] **Task 3.6: Local & Location SEO Calibration**
  - Focus: Chennai headquarters, industrial belts (Sriperumbudur, Oragadam), and validation of `noindex, follow` safeguard on `/location/` pages.
- [ ] **Task 3.7: Sitemap & Indexing Calibration**
  - Focus: Full URL audit of `public/sitemap.xml` and `sitemap-jobs.xml` ensuring 100% 200 OK status codes and zero redirects.
- [ ] **Task 3.8: Image SEO Calibration**
  - Focus: Verification of descriptive alt texts, aspect ratio stability, and broken image prevention via `ux-frustration-prevention-guard`.
- [ ] **Task 3.9: Internal Linking Calibration**
  - Focus: Execution of `no-outlinks-audit` and `orphan-pages-internal-linking-opportunities` across blog and service hubs.
- [ ] **Task 3.10: SEO Regression Calibration**
  - Focus: Baselining and snapshotting of all core SEO tags to detect accidental regressions during development.

### Phase 4: Initial End-to-End Audit Execution
- [ ] **Task 4.1: Execute Sandboxed Static Audit**
  - Run full audit over local Next.js repository in Standard Sandbox Mode (zero network calls).
- [ ] **Task 4.2: Execute Live Production Probe**
  - Run SSRF-validated, DNS-pinned single HTTP probe against `https://www.aaraainfrastructure.com`.
- [ ] **Task 4.3: Generate Comprehensive AARAA SEO Scorecard**
  - Output executive audit summary with overall health score (0-100), domain breakdowns, and prioritized recommendations.

### Phase 5: Regression Monitoring & CI/CD Integration
- [ ] **Task 5.1: Create Baseline SEO Snapshot (`data/seo_baseline.json`)**
  - Store golden baseline of canonical URLs, titles, descriptions, and schema structures.
- [ ] **Task 5.2: Create Pre-Deployment Check Script**
  - Provide automated script to diff new Next.js builds against the baseline, flagging any accidental title changes, missing canonicals, or broken redirects before release.

---

## 4. Acceptance Criteria & Quality Gates

| Milestone | Acceptance Criteria | Verification Method |
| :--- | :--- | :--- |
| **Phase 1 Gate** | - `.agents/rules/seo-governance.md` loads with zero errors.<br>- Fallback parser extracts HTML metadata without external pip dependencies. | File existence, size < 24KB, test parse of `legacy-pages/index.html`. |
| **Phase 2 Gate** | - `aaraa_seo_audit.py` executes in Antigravity via `run_workflow`.<br>- All 10 subagents complete in parallel and return structured JSON schemas. | Successful workflow run in conversation scratch. |
| **Phase 3 Gate** | - Each specialist skill triggers cleanly from natural language intent.<br>- No modification occurs to production files or Next.js configurations. | `git status` confirms zero modified production files. |
| **Phase 4 Gate** | - Full audit completes in < 3 minutes.<br>- Unified report outputs clear scores, concrete evidence, and falsifiable checks. | Output report inspected and validated by user. |
| **Phase 5 Gate** | - Baseline captures all canonical URLs.<br>- Regression script detects simulated canonical tampering. | Automated test passing with 100% accuracy. |

---

## 5. Non-Interference & Safety Guarantees

1. **Production Code Freeze**: No files under `app/`, `components/`, `lib/`, `public/`, or `data/` will be modified, moved, or deleted during the integration or execution of the audit system.
2. **Metadata Invariance**: Existing title, description, and canonical algorithms in `app/[[...slug]]/page.js` and `lib/company-info.js` remain completely untouched.
3. **Sitemap Stability**: `public/sitemap.xml` and `public/robots.txt` will not be altered or re-generated without explicit manual user approval.
4. **Git Hygiene**: All audit artifacts, temporary files, and test logs will be directed to conversation scratch directories (`<appDataDir>/brain/<conversation-id>/scratch/`), keeping git status 100% clean.

---

## 6. Rollback & Disaster Recovery Procedures

Because the implementation is strictly decoupled from the Next.js runtime:
- **Instant Rollback**: If any rule, skill, or workflow needs to be reverted, simply deleting the newly added `.agents/rules/seo-governance.md` or `.agents/workflows/aaraa_seo_audit.py` returns the repository to its prior state.
- **Zero Production Blast Radius**: Since Next.js does not bundle or execute `.agents/` files during build or runtime, agent changes have zero impact on website builds (`npm run build`), server execution (`npm run start`), or production deployments.
