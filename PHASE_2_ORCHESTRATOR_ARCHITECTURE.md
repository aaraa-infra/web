# Phase 2 Orchestrator Architecture Specification
## Multi-Agent Dynamic Audit Topology & Execution Lifecycle

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Environment:** Google Antigravity on Windows 11  
**Architecture Document:** `PHASE_2_ORCHESTRATOR_ARCHITECTURE.md`  
**Status:** SPECIFICATION ONLY (Architecture Planning — Implementation Not Authorized)  
**Controlling Policy:** `.agents/rules/seo-governance.md` (Version 1.1.0)  
**Authoritative Scoring:** `SEO_SCORING_FRAMEWORK.md`

---

## 1. Executive Summary & Purpose

The **AARAA Master SEO Orchestrator** (`seo-orchestrator`) is the central intelligence coordinator of the AARAA SEO Intelligence Platform. It orchestrates the automated auditing of the Next.js 15 App Router architecture across **ten specialized SEO domains**, aggregating evidence, resolving cross-domain duplicates, applying rigorous mathematical scoring, and generating actionable executive reports.

Phase 1 validated **Specialist 1 (Technical SEO)** as an independent, deterministic pilot. Phase 2 scales this foundation into an asynchronous, fault-tolerant multi-agent audit network that operates under strict read-only governance, complete process isolation, and mathematical missing-data caps.

---

## 2. Ten Specialist Domain Topology

The multi-agent network is structured into 10 autonomous domain specialists:

```mermaid
flowchart TD
    ORCH["Master SEO Orchestrator<br>(scripts/orchestrate_seo_audit.py)"]
    
    subgraph ParallelPhase ["Phase B: Concurrent Specialist Execution (Parallel Fan-Out)"]
        S1["Specialist 1: Technical SEO<br>(seo-technical — Validated Pilot)"]
        S2["Specialist 2: Core Web Vitals & Performance<br>(seo-cwv)"]
        S3["Specialist 3: Content Quality & E-E-A-T<br>(seo-content)"]
        S4["Specialist 4: Structured Data & Schema<br>(seo-schema)"]
        S5["Specialist 5: AI Search / GEO Readiness<br>(seo-geo)"]
        S6["Specialist 6: Local & Regional SEO<br>(seo-local)"]
        S7["Specialist 7: Sitemap & Indexability<br>(seo-sitemap)"]
        S8["Specialist 8: Image SEO<br>(seo-images)"]
        S9["Specialist 9: Internal Linking<br>(seo-links)"]
    end
    
    subgraph SequentialPhase ["Phase C: Sequential Dependency Execution"]
        S10["Specialist 10: Regression Monitoring<br>(seo-regression — Golden Baseline Comparison)"]
    end

    subgraph AggregationPhase ["Phase D: Synthesis, Scoring & Reporting"]
        DEDUP["Finding Deduplication & Severity Normalization Engine"]
        SCORE["Scoring & Missing-Data Engine (SEO_SCORING_FRAMEWORK.md)"]
        REP["Executive Markdown & JSON Audit Report Generator"]
    end

    ORCH --> ParallelPhase
    ParallelPhase --> S10
    S10 --> AggregationPhase
    AggregationPhase --> ORCH
```

### Specialist Domain Inventory:

| Index | Specialist ID | Role Title | Primary Targets | Execution Mode | Weight ($w_i$) |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **1** | `seo-technical` | Technical SEO Specialist (Validated Pilot) | `app/layout.js`, `next.config.mjs`, `public/robots.txt` | Parallel | **0.20** |
| **2** | `seo-cwv` | Core Web Vitals & Performance Specialist | Font preloads, deferred analytics, image maps | Parallel | **0.15** |
| **3** | `seo-content` | Content Quality & E-E-A-T Specialist | Dynamic titles, company history (2012), legacy content | Parallel | **0.15** |
| **4** | `seo-schema` | Structured Data & Schema Specialist | JSON-LD schemas (`Organization`, `JobPosting`, `LocalBusiness`) | Parallel | **0.10** |
| **5** | `seo-geo` | AI Search / GEO / AEO Specialist | `robots.txt` AI bots (`OAI-SearchBot`), llms.txt readiness | Parallel | **0.10** |
| **6** | `seo-local` | Local & Regional SEO Specialist | Chennai corporate hub, location doorway safeguards | Parallel | **0.10** |
| **7** | `seo-sitemap` | Sitemap & Indexability Specialist | `public/sitemap.xml` (69 URLs), dynamic career sitemaps | Parallel | **0.10** |
| **8** | `seo-images` | Image SEO Specialist | `image-metadata-map.json`, alt attributes, dimensions | Parallel | **0.05** |
| **9** | `seo-links` | Internal Linking Specialist | Cross-linking between service silos, blog outlinks | Parallel | **0.05** |
| **10**| `seo-regression`| SEO Regression Monitor | Golden baseline diff (`reports/seo/seo_baseline.json`) | **Sequential** | **Gate Multiplier** |

---

## 3. Core Orchestrator Responsibilities

The orchestrator executes as a deterministic, single-command coordinator (`scripts/orchestrate_seo_audit.py`). Its lifecycle encompasses twelve explicit responsibilities:

1. **Audit Initialization & Session Setup:**  
   Generates a cryptographically unique audit run identifier (`AUDIT-<YYYYMMDD>-<HEX8>`), establishes working directories under `reports/seo/runs/<audit_run_id>/`, and records the environment context (git commit, branch, python runtime).
2. **Repository Baseline & Security Pre-Flight:**  
   Executes `git status --porcelain=v1 --untracked-files=all` to record the starting working tree state. Confirms that all protected production paths are clean.
3. **Scope Discovery:**  
   Scans the repository to identify valid audit targets: presence of `next.config.mjs`, App Router layout files, `public/sitemap.xml`, `public/robots.txt`, and static legacy document caches (`legacy-pages/index.html`).
4. **Specialist Selection & Filtering:**  
   Supports full ten-domain audits (`--all`) or selective domain execution (`--specialists technical,cwv,schema`) for targeted verification.
5. **Parallel Task Dispatching:**  
   Spawns independent worker subprocesses for Specialists 1 through 9 concurrently using Python's standard `concurrent.futures.ProcessPoolExecutor` or native Antigravity `run_workflow` parallel phases.
6. **Execution Timeout Management:**  
   Applies a strict per-specialist wall-clock timeout (default: 30 seconds). Any specialist exceeding its timeout is terminated and recorded with status `DATA_UNAVAILABLE` and reason `TIMEOUT_EXCEEDED`.
7. **Failure Isolation & Circuit Breaking:**  
   Uncaught exceptions or crashes in any specialist are trapped at the process boundary. A failure in one specialist (e.g. `seo-images`) never crashes the orchestrator or corrupts sibling specialist executions.
8. **Sequential Dependency Execution (Specialist 10):**  
   Once Specialists 1 through 9 finish, their aggregated findings and scores are piped into Specialist 10 (`seo-regression`), which compares the current run against the historical golden baseline (`reports/seo/seo_baseline.json`).
9. **Evidence Aggregation & Deduplication:**  
   Normalizes all findings into a unified evidence ledger and deduplicates overlapping findings (e.g., both Technical and Sitemap flagging a canonical mismatch) via deterministic fingerprint hashing.
10. **Composite Scoring & Cap Enforcement:**  
    Applies the mathematical formulas from `SEO_SCORING_FRAMEWORK.md`, enforcing the mandatory **70.0/100 cap** on any domain with `DATA_UNAVAILABLE`, factoring in the regression gate multiplier ($M_{\text{gate}}$), and computing the composite AARAA SEO Health Score.
11. **Executive Report & Artifact Generation:**  
    Outputs a consolidated markdown report (`reports/seo/AARAA_SEO_AUDIT_<run_id>.md`) and machine-readable JSON summary (`reports/seo/runs/<audit_run_id>/audit_summary.json`).
12. **Post-Audit Integrity Verification:**  
    Re-executes `git status --porcelain=v1 --untracked-files=all` and asserts zero modifications to tracked production code.

---

## 4. Execution Dependency Graph & Concurrency Model

```mermaid
sequenceDiagram
    autonumber
    participant CLI as Orchestrator Runner
    participant Pre as Pre-Flight & Scope Engine
    participant PPool as Parallel Worker Pool (S1-S9)
    participant Reg as Specialist 10 (Regression)
    participant Aggr as Deduplication & Scoring
    participant Rep as Report Generator

    CLI->>Pre: Initialize Audit (Run ID, Git Check)
    Pre-->>CLI: Pre-flight OK & Scope Identified
    
    rect rgb(240, 248, 255)
        note over CLI,PPool: Phase B: Concurrent Independent Execution
        CLI->>PPool: Dispatch S1 (Technical)
        CLI->>PPool: Dispatch S2 (Core Web Vitals)
        CLI->>PPool: Dispatch S3 (Content / E-E-A-T)
        CLI->>PPool: Dispatch S4 (Structured Data)
        CLI->>PPool: Dispatch S5 (AI Search / GEO)
        CLI->>PPool: Dispatch S6 (Local SEO)
        CLI->>PPool: Dispatch S7 (Sitemap)
        CLI->>PPool: Dispatch S8 (Image SEO)
        CLI->>PPool: Dispatch S9 (Internal Linking)
        PPool-->>CLI: Collect S1-S9 Result Payloads (or Timeout/Error Fallbacks)
    end

    rect rgb(255, 250, 240)
        note over CLI,Reg: Phase C: Sequential Dependency
        CLI->>Reg: Dispatch S10 (Regression) with S1-S9 Findings vs Baseline
        Reg-->>CLI: S10 Result (Gate Multiplier & Regression Findings)
    end

    rect rgb(245, 255, 245)
        note over CLI,Rep: Phase D: Synthesis, Scoring & Archival
        CLI->>Aggr: Aggregate Findings, Fingerprint & Deduplicate
        Aggr->>Aggr: Compute Domain & Composite Scores (Apply 70/100 Caps)
        Aggr-->>CLI: Validated Composite Score & Normalized Findings
        CLI->>Rep: Render Markdown Report & JSON Evidence Ledger
        Rep-->>CLI: Reports Written to reports/seo/
        CLI->>Pre: Final Post-Audit Git Assertion
        Pre-->>CLI: Working Tree Reconciled (Zero Tracked Diff)
    end
```

### Concurrency Rules & Dependency Constraints:
1. **Specialists 1–9 are strictly independent:** None of the first nine specialists depend on each other's outputs. They inspect distinct static files, configuration ASTs, or shared read-only HTML caches (`legacy-pages/index.html`). They execute concurrently.
2. **Specialist 10 requires S1–S9 completion:** The regression monitor evaluates whether findings in the current run represent regressions against historical baselines. It cannot run until all active domain specialists have produced results.
3. **Scoring requires S1–S10 completion:** Composite health scoring and executive reporting cannot occur until all ten specialist statuses and the regression gate multiplier are finalized.

---

## 5. Failure Isolation, Timeout & Circuit Breaker Architecture

A primary architectural flaw in ad-hoc multi-agent systems is catastrophic cascade failure: if one specialist crashes or hangs, the entire audit halts. The Phase 2 Orchestrator prevents this via three defensive layers:

```mermaid
flowchart TD
    DISPATCH["Dispatch Specialist Task"] --> EXEC{"Execute Subprocess<br>(Timeout: 30s)"}
    
    EXEC -->|Exits 0 within timeout| VALID{"Validate Output<br>against Specialist Contract"}
    EXEC -->|Exceeds 30s timeout| TO_FALLBACK["Timeout Circuit Breaker:<br>Terminate Subprocess<br>Emit DATA_UNAVAILABLE<br>(Cap: 70.0)"]
    EXEC -->|Crashes / Non-zero exit| ERR_FALLBACK["Process Crash Handler:<br>Capture stderr<br>Emit ERROR Status<br>(Cap: 50.0)"]
    
    VALID -->|JSON Valid & Schema Compliant| SUCCESS["Accept Specialist Result"]
    VALID -->|JSON Malformed / Schema Mismatch| SCH_FALLBACK["Contract Violation Handler:<br>Emit ERROR Status<br>(Cap: 50.0)"]
    
    TO_FALLBACK --> CONT["Orchestrator Continues Execution"]
    ERR_FALLBACK --> CONT
    SCH_FALLBACK --> CONT
    SUCCESS --> CONT
```

### Defensive Mechanisms:
1. **Subprocess Boundary Isolation:** Every specialist runs in an isolated Python process (`subprocess.run([sys.executable, script_path, ...])`). A memory leak, fatal unhandled exception, or recursion depth crash in a specialist cannot terminate the parent orchestrator process.
2. **Deterministic Timeout Guard:** If a specialist exceeds 30.0 seconds, the parent process issues `SIGTERM` (or Windows `TerminateProcess`), captures partial logs, and creates a synthetic fallback result:
   ```json
   {
     "specialist_id": "seo-images",
     "status": "DATA_UNAVAILABLE",
     "raw_domain_score": 0.0,
     "domain_score": 0.0,
     "score_cap_applied": true,
     "score_cap_reason": "Execution timeout exceeded (30.0s). Process terminated.",
     "checks_completed": 0,
     "checks_unavailable": 1,
     "checks_errored": 0,
     "findings": []
   }
   ```
3. **Strict Fallback Status Mapping:**
   - Subprocess crash: Mapped to `status: "ERROR"`, `domain_score: 50.0`.
   - Subprocess timeout: Mapped to `status: "DATA_UNAVAILABLE"`, `domain_score: 0.0`.
   - Schema validation failure: Mapped to `status: "ERROR"`, `domain_score: 50.0`.
   In all failure modes, the orchestrator continues cleanly, missing-data penalties are enforced, and the failure is prominently reported in the executive summary.

---

## 6. Execution State Machine

The orchestrator operates as a formal, deterministic finite state machine (FSM):

| Current State | Transition Trigger | Next State | Action Taken |
| :--- | :--- | :--- | :--- |
| `IDLE` | CLI invocation with `--repo-root` | `PREFLIGHT` | Generate `audit_run_id`, capture baseline Git status. |
| `PREFLIGHT` | Git working tree clean | `DISCOVERY` | Discover repository scope, routes, and sitemaps. |
| `PREFLIGHT` | Git dirty on tracked files | `ABORTED` | Halt with exit code 1; refuse execution on mutated code. |
| `DISCOVERY` | Scope verified | `DISPATCH_PARALLEL` | Spawn worker processes for Specialists 1–9. |
| `DISPATCH_PARALLEL` | All S1–S9 processes finished | `DISPATCH_SEQUENTIAL` | Pass aggregated S1–S9 findings to Specialist 10. |
| `DISPATCH_SEQUENTIAL` | Specialist 10 finished | `DEDUPLICATION` | Fingerprint and deduplicate findings across domains. |
| `DEDUPLICATION` | Findings deduplicated | `SCORING` | Compute domain scores, apply caps, compute composite score. |
| `SCORING` | Composite score calculated | `REPORTING` | Render markdown dashboard and write JSON evidence ledgers. |
| `REPORTING` | Reports written to disk | `POST_VERIFY` | Re-assert Git working tree integrity. |
| `POST_VERIFY` | Git assertion passes | `COMPLETED` | Return exit code 0 (or 1 if critical regression detected). |
| `POST_VERIFY` | Git assertion fails | `GOVERNANCE_VIOLATION`| Log critical security violation; report mutated paths. |

---

## 7. Storage, Artifact & Evidence File Hierarchy

All Phase 2 audit artifacts reside strictly under `reports/seo/` (or scratch paths), completely outside protected application directories:

```text
reports/seo/
├── AARAA_SEO_AUDIT_<audit_run_id>.md     # Human-readable executive audit report
├── AARAA_SEO_LATEST.md                   # Symlink or pointer to most recent audit report
├── seo_baseline.json                     # Golden regression baseline
└── runs/
    └── <audit_run_id>/
        ├── audit_metadata.json           # Session metadata, git commit, timestamp, flags
        ├── evidence_ledger.json          # Consolidated normalized findings across all 10 domains
        ├── audit_summary.json            # Final composite scores, domain breakdowns, and cap reasons
        └── raw/
            ├── s01_seo-technical.json    # Raw output payload from Specialist 1
            ├── s02_seo-cwv.json          # Raw output payload from Specialist 2
            ├── s03_seo-content.json      # Raw output payload from Specialist 3
            ├── s04_seo-schema.json       # Raw output payload from Specialist 4
            ├── s05_seo-geo.json          # Raw output payload from Specialist 5
            ├── s06_seo-local.json        # Raw output payload from Specialist 6
            ├── s07_seo-sitemap.json      # Raw output payload from Specialist 7
            ├── s08_seo-images.json       # Raw output payload from Specialist 8
            ├── s09_seo-links.json        # Raw output payload from Specialist 9
            └── s10_seo-regression.json   # Raw output payload from Specialist 10
```

---

## 8. Governance Compliance & Boundary Safeguards

1. **Zero Production Mutation:** The orchestrator writes only to `reports/seo/` and conversation scratch directories. Modification of `app/`, `components/`, `lib/`, `public/`, `data/`, manifests, lockfiles, or configs is strictly blocked.
2. **Untrusted Data Boundary:** All extracted HTML text, page titles, comments, or external sitemap strings are isolated within `<UNTRUSTED_AUDIT_DATA>` tags via `wrap_untrusted()` prior to presentation to any agent or synthesis model.
3. **Phase 2 Implementation Stop Rule:** This document defines architecture and execution blueprints only. No multi-agent orchestrator code, worker harnesses, or specialists 2–10 may be created until authorized under Milestone Phase 2A.
