# AARAA SEO Intelligence: Master System Architecture

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** `https://www.aaraainfrastructure.com/`  
**Architectural Baseline:** Google Antigravity Native Multi-Agent System (Decoupled from Claude Code runtime)  
**Author:** Principal SEO Systems Architect & Google Antigravity Engineer  
**Date:** November 26, 2026  
**Status:** SPECIFICATION ONLY (Read-Only Architectural Blueprint — No Production Code Modified)  

---

## 1. Executive Mission & System Purpose

The mission of **AARAA SEO Intelligence** is to establish an autonomous, native Google Antigravity multi-agent system that continuously audits, evaluates, governs, and safeguards the search engine optimization, AI search citability (GEO/AEO), and technical performance of AARAA Infrastructure.

Rather than running ad-hoc manual audits or importing unverified Claude Code execution scripts, this system provides:
1. **Antigravity-Native Decoupled Architecture:** Replaces Claude Code's interactive slash-command model (`/seo ...`) and proprietary `Task` runner with Antigravity skills (`.agents/skills/`), declarative agent manifests (`.agents/agents/`), immutable governance rules (`.agents/rules/`), and dynamic workflows (`run_workflow`).
2. **Dual-Surface Auditing Engine:** Concurrently audits both **Static Source Code** (Next.js 15 App Router routing tables, dynamic metadata generators, sitemap generation routes, image metadata maps) and **Rendered Live Website Output** (`https://www.aaraainfrastructure.com/`).
3. **Ten Specialized SEO Domains:** Dispatches dedicated, purpose-built specialist subagents across Technical SEO, Core Web Vitals, E-E-A-T, Schema.org, AI Search (GEO), Local SEO, Sitemap/Indexation, Image SEO, Internal Linking, and SEO Regression Monitoring.
4. **Verifiable Zero-Write Guarantees:** Structurally isolates audit agents into read-only sandboxes, technically separating diagnosis from implementation, preventing unauthorized mutations to production routes, canonical URLs, or media assets.
5. **Empirical Evidence & Mathematical Scoring:** Mandates that every deduction or finding links to concrete source lines or HTTP evidence. Missing data is strictly categorized as `DATA_UNAVAILABLE` rather than assumed passing.

---

## 2. Evaluation Review & Correction of Prior Assumptions

A thorough review of the five preliminary evaluation documents (`CLAUDE_SEO_SOURCE_AUDIT.md`, `AGY_COMPATIBILITY_MATRIX.md`, `AARAA_SEO_AGENT_ARCHITECTURE.md`, `SECURITY_AND_DEPENDENCY_REVIEW.md`, and `IMPLEMENTATION_PLAN.md`) revealed valuable core findings as well as several unverified assumptions that are explicitly corrected in this Master Architecture:

| Prior Assumption / Finding | Status | Empirical Finding & Architectural Correction |
| :--- | :---: | :--- |
| **MIT License Compatibility** | **Validated** | `AgriciDaniel/claude-seo` is MIT-licensed; pure SEO knowledge, prompts, and methodology can be adapted legally. |
| **Sitemap URL Volume** | **Corrected** | Prior docs noted 417 lines in `public/sitemap.xml` and inferred 417 URLs. **Evidence:** `public/sitemap.xml` contains exactly **69 static `<url>` blocks**. Combined with `app/sitemap-jobs.xml` (4 static career URLs + 7 active job URLs from `data/local_jobs.json`), the true indexable sitemap total is exactly **80 canonical URLs**. |
| **Antigravity Slash Command Parity** | **Corrected** | Antigravity does **not** dynamically register arbitrary third-party slash commands (e.g. `/seo audit`) into its host UI bar. Execution is triggered via progressive disclosure skills matching user intent, or programmatic workflows. |
| **Subagent Auto-Discovery via `.agents/agents/`** | **Corrected** | Antigravity discovers skills via `.agents/skills/<name>/SKILL.md` and rules via `AGENTS.md` / `.agents/rules/*.md`. Custom subagents are defined programmatically via `define_subagent`, instantiated via `invoke_subagent`, or orchestrated via Python dynamic scripts (`run_workflow`). Declarative files under `.agents/agents/` serve as canonical template specifications read by the orchestrator. |
| **Python Dependency Availability (`bs4`)** | **Corrected** | `scripts/parse_html.py` from Claude SEO requires `beautifulsoup4`. Host Python 3.13.14 lacks `bs4`. To avoid installing unverified external packages, AARAA SEO Intelligence utilizes a native, zero-dependency parser (`scripts/parse_html_native.py`) built strictly on Python's standard `html.parser` and `urllib.parse`. |
| **Zero-Write Guarantee Claims** | **Corrected** | Prior docs asserted "Zero-Code Mutation Guarantee" without technical enforcement. This architecture enforces zero-write via tool exclusion (omitting `edit_file`, `write_file`, and mutating commands from audit agents) and automated pre/post Git status assertion. |

---

## 3. High-Level System Architecture Diagram

```mermaid
flowchart TD
    subgraph Trigger ["1. Trigger Layer"]
        UserIntent["User Request / CLI / CI Schedule<br>('Audit AARAA SEO', 'Check Canonicals')"]
    end

    subgraph Governance ["2. Governance & Constraints Layer (.agents/rules/)"]
        Rules["AGENTS.md & .agents/rules/<br>• seo-governance.md (Immutable Canonicals & Zero-Write)<br>• sandbox-safety.md (SSRF & Isolated Execution)"]
    end

    subgraph MasterEngine ["3. Master Orchestration Layer (.agents/workflows/)"]
        Orchestrator["Master SEO Orchestrator<br>(aaraa_seo_audit.py via run_workflow)<br>Model: Gemini 3.8 / Pro"]
        BaselineStore["Approved SEO Baseline<br>(data/seo_baseline.json)"]
    end

    subgraph SpecialistFleet ["4. Specialist Subagent Fleet (Read-Only Sandboxed)"]
        direction TB
        S1["Technical SEO Specialist<br>(Next.js 15 App Router, 301s, CSP, HTTP Headers)"]
        S2["Core Web Vitals Specialist<br>(LCP Preloads, CLS Immunity, INP Analytics)"]
        S3["Content & E-E-A-T Specialist<br>(Civil/EPC Authority, QRG Criteria, Experience)"]
        S4["Schema & JSON-LD Specialist<br>(LocalBusiness, Org, JobPosting, Breadcrumbs)"]
        S5["AI Search / GEO Specialist<br>(LLM Citability, Answer-First, llms.txt, Robots)"]
        S6["Local & Regional Specialist<br>(Chennai Hub, Industrial Corridors, Location Doorway Guard)"]
        S7["Sitemap & Indexing Specialist<br>(sitemap.xml, sitemap-jobs.xml, robots.txt)"]
        S8["Image SEO Specialist<br>(1,042 Mapped Assets, Alt Text, CLS Attributes)"]
        S9["Internal Linking Specialist<br>(Silo Architecture, Zero Dead-End Pages)"]
        S10["SEO Regression Monitor<br>(Git Diff, Metadata Tampering, Drift Detection)"]
    end

    subgraph AuditSurfaces ["5. Dual-Surface Audit Targets"]
        StaticCode["Static Source Surface<br>• app/[[...slug]]/page.js<br>• app/layout.js<br>• next.config.mjs<br>• lib/image-metadata-map.json (1,042 assets)<br>• public/sitemap.xml (69 URLs)<br>• app/sitemap-jobs.xml (11 URLs)"]
        LiveProd["Rendered Live Surface<br>• https://www.aaraainfrastructure.com/<br>• Pinned DNS Socket (url_safety.py)<br>• Real HTTP Edge Headers & Caching"]
    end

    subgraph OutputLayer ["6. Synthesis & Reporting Layer"]
        Synthesizer["10-Principle Synthesis Engine<br>(PERCEIVE → ANALYZE → VALIDATE → ACT)"]
        JSONOutput["Structured JSON Artifact<br>(docs/seo/reports/audit-[timestamp].json)"]
        MDReport["Consolidated Markdown Report<br>(docs/seo/reports/SEO_AUDIT_[timestamp].md)"]
    end

    Trigger --> Governance
    Governance --> MasterEngine
    MasterEngine --> Orchestrator
    BaselineStore -.-> Orchestrator
    Orchestrator --> SpecialistFleet
    SpecialistFleet --> AuditSurfaces
    AuditSurfaces --> SpecialistFleet
    SpecialistFleet --> Synthesizer
    Synthesizer --> JSONOutput
    Synthesizer --> MDReport
```

---

## 4. Architectural Component Separation

The repository organizes Antigravity artifacts into dedicated, single-responsibility directories:

```
aaraa-infrastructure-nextjs/
├── .agents/
│   ├── rules/                         # Immutable constraints & safety policies
│   │   ├── seo-governance.md          # Zero-write boundaries, canonical integrity rules
│   │   └── sandbox-safety.md          # SSRF prevention, network isolation boundaries
│   ├── skills/                        # Progressive disclosure capability definitions
│   │   ├── seo/                       # Primary gateway skill & intent router
│   │   │   ├── SKILL.md               # User-invokable entry point
│   │   │   └── references/            # 10-principle synthesis methodology
│   │   ├── seo-technical/             # Specialist technical SEO documentation & checks
│   │   ├── seo-cwv/                   # Specialist Core Web Vitals documentation & checks
│   │   ├── seo-content/               # Specialist E-E-A-T and QRG content standards
│   │   ├── seo-schema/                # Specialist Schema.org JSON-LD definitions
│   │   ├── seo-geo/                   # Specialist Generative Engine Optimization guide
│   │   ├── seo-local/                 # Specialist Local SEO & regional targeting guide
│   │   ├── seo-sitemap/               # Specialist XML sitemap validation runbooks
│   │   ├── seo-images/                # Specialist Image SEO & layout shift guide
│   │   ├── seo-links/                 # Specialist Internal linking & silo guidelines
│   │   └── seo-regression/            # Specialist drift monitoring runbook
│   ├── agents/                        # Declarative Agent Specifications (Templates)
│   │   ├── orchestrator.agent.md      # Master Orchestrator prompt & contracts
│   │   ├── technical.agent.md         # Technical SEO Specialist specification
│   │   ├── cwv.agent.md               # Core Web Vitals Specialist specification
│   │   ├── content.agent.md           # Content & E-E-A-T Specialist specification
│   │   ├── schema.agent.md            # Schema & JSON-LD Specialist specification
│   │   ├── geo.agent.md               # AI Search / GEO Specialist specification
│   │   ├── local.agent.md             # Local & Regional Specialist specification
│   │   ├── sitemap.agent.md           # Sitemap & Indexing Specialist specification
│   │   ├── images.agent.md            # Image SEO Specialist specification
│   │   ├── links.agent.md             # Internal Linking Specialist specification
│   │   └── regression.agent.md        # Regression Monitor Specialist specification
│   └── workflows/                     # Executable dynamic Python workflows
│       ├── aaraa_seo_full_audit.py    # Master parallel fan-out & synthesis workflow
│       └── aaraa_seo_regression.py    # Pre-deployment / CI baseline diffing workflow
├── scripts/                           # Validated Python execution utilities
│   ├── url_safety.py                  # Canonical SSRF & DNS-pinning gateway
│   ├── parse_html_native.py           # Zero-dependency Python standard-library parser
│   └── diff_seo_baseline.py           # JSON baseline comparison utility
├── data/
│   ├── seo_baseline.json              # Approved Golden SEO Baseline (Canonicals, Meta)
│   └── local_jobs.json                # Source of truth for dynamic job opening schema
└── docs/seo/reports/                  # Historical immutable audit reports (JSON & MD)
```

---

## 5. Dual-Surface Auditing Model

A critical limitation of traditional SEO tools is auditing only the rendered client page, remaining blind to the underlying code mechanisms. Conversely, static linters miss edge CDN headers, live TLS handshakes, and actual server response codes.

AARAA SEO Intelligence implements a **Dual-Surface Model**:

```
                       ┌──────────────────────────────────────────────┐
                       │           Master SEO Orchestrator            │
                       └──────────────────────┬───────────────────────┘
                                              │
                    ┌─────────────────────────┴─────────────────────────┐
                    ▼                                                   ▼
     [ Surface A: Static Source Code ]                   [ Surface B: Rendered Live Output ]
     ---------------------------------                   -----------------------------------
     • Standard Sandbox Mode (Isolated)                  • Controlled Bypass Sandbox Mode
     • Zero Network Latency                              • SSRF-Hardened (url_safety.py)
     • Direct Code Analysis:                             • Target: https://www.aaraainfrastructure.com/
       - Dynamic routes: app/[[...slug]]/page.js         • Live Edge Verification:
       - Layout & Fonts: app/layout.js                     - HTTP Status (200, 301, 404)
       - Redirects: next.config.mjs (120+ rules)           - Response headers (CSP, HSTS, X-Frame)
       - Image Map: lib/image-metadata-map.json            - Time to First Byte (TTFB)
       - Sitemaps: public/sitemap.xml (69 URLs)            - Live DOM rendering & hydrate state
       - Dynamic Jobs: app/sitemap-jobs.xml (11 URLs)      - Canonical tag validation in live head
```

### Surface A Execution Invariants:
- Executes 100% within Antigravity Standard Sandbox Mode (`BypassSandbox: false`).
- Operates under read-only file permissions.
- Inspects code architecture, logic branches, and data structures directly.

### Surface B Execution Invariants:
- Executes single, dedicated network probes via `scripts/url_safety.py`.
- Rejects loopback, private RFC 1918, link-local, and cloud metadata addresses (`169.254.169.254`).
- Validates DNS before connection and pins socket to public IP, preventing DNS rebinding.

---

## 6. The 10 Specialist SEO Capabilities (AARAA Tailored)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 TEN SPECIALIST DOMAINS                                 │
├──────────────────────────┬─────────────────────────────┬───────────────────────────────┤
│ Domain                   │ Primary Audit Surface       │ Core Verification Target      │
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 1. Technical SEO         │ Static Code + Live HTTP     │ App Router canonicals, 301    │
│                          │                             │ redirects, CSP Report-Only    │
│ 2. Core Web Vitals       │ Static Map + DevTools       │ Explicit image dimensions     │
│                          │                             │ (1,042 assets), LCP preload   │
│ 3. Content & E-E-A-T     │ Static Text + Headings      │ 14+ yrs experience, ISO/BOAT  │
│                          │                             │ credentials, zero thin pages  │
│ 4. Schema & JSON-LD      │ Static JSX + Live DOM       │ Organization, LocalBusiness,  │
│                          │                             │ JobPosting, BreadcrumbList    │
│ 5. AI Search (GEO/AEO)   │ Static Copy + robots.txt    │ Answer-first copy, OAI bot    │
│                          │                             │ permissions, llms.txt ready   │
│ 6. Local & Regional SEO  │ Source Config + Schema      │ Chennai & industrial belts;   │
│                          │                             │ /location/ doorway safeguard  │
│ 7. Sitemap & Indexing    │ sitemap.xml + route.js      │ 69 static + 11 dynamic URLs;  │
│                          │                             │ zero 404s, robots exclusions  │
│ 8. Image SEO             │ Image Map + Layout          │ Alt texts, CLS prevention,    │
│                          │                             │ logo fallback error guards    │
│ 9. Internal Linking      │ Static Links + Content      │ Silo integrity, zero dead-end │
│                          │                             │ pages, contextual anchors     │
│ 10. SEO Regression       │ Git Diff vs. Baseline       │ Automated drift detection on  │
│                          │                             │ titles, descriptions, canonicals│
└──────────────────────────┴─────────────────────────────┴───────────────────────────────┘
```

---

## 7. Evidence-Based Scoring & Severity Classification

To prevent subjective or inflated scores, the system strictly calculates domain scores using mathematical deduction formulas based on verified evidence:

$$\text{Domain Score} = \max\left(0, \, 100 - \sum \text{Deductions}\right)$$

$$\text{AARAA Composite SEO Score} = \sum_{i=1}^{10} \left( \text{Domain Score}_i \times \text{Weight}_i \right)$$

### Domain Weight Allocation:
1. **Technical SEO:** 20%
2. **Core Web Vitals & Performance:** 15%
3. **Content Quality & E-E-A-T:** 15%
4. **Schema & JSON-LD:** 10%
5. **AI Search (GEO/AEO) Readiness:** 10%
6. **Local & Regional SEO:** 10%
7. **Sitemap & Indexability:** 10%
8. **Image SEO:** 5%
9. **Internal Linking:** 5%
10. **SEO Regression Status:** Monitored as a Pass/Fail Quality Gate multiplier.

### Severity Classification Matrix:

| Severity Level | Definition | Impact on Domain Score | Action Timeline |
| :--- | :--- | :---: | :--- |
| **Critical** | Major indexing barrier, broken canonical, 5xx server error, or severe security flaw. | **-25 to -40 pts** | Immediate blocker; must fix before release. |
| **High** | Significant performance defect, missing primary schema, broken internal links, redirect loop. | **-15 to -20 pts** | High-priority sprint item (within 48 hours). |
| **Medium** | Sub-optimal meta length, missing image alt text, unoptimized heading hierarchy, missing FAQ schema. | **-5 to -10 pts** | Scheduled enhancement. |
| **Low** | Minor formatting discrepancy, non-critical font display setting, subtle keyword density variance. | **-2 to -4 pts** | Backlog item. |
| **Informational** | Architectural observation, competitive context, or best-practice suggestion without direct penalty. | **0 pts** | Reference only. |

### Strict Missing Data Invariant:
If a metric cannot be measured due to lack of network, absent third-party API credentials, or disabled tooling, the agent **MUST NOT** default to a passing score. It must record `"status": "DATA_UNAVAILABLE"`, apply a designated neutral uncertainty cap, and explicitly report the absence of evidence in the audit summary.

---

## 8. Historical Baselines & Report Governance

To track progress over time and prevent regressions:
1. **Approved Golden Baseline (`data/seo_baseline.json`):** Stores an immutable snapshot of all approved canonical URLs, homepage dynamic title algorithms, meta descriptions, and schema blocks.
2. **Historical Audit Store (`docs/seo/reports/`):** Each full audit generates two permanent artifacts:
   - `audit-YYYY-MM-DD-HHmm.json`: Machine-readable structured dataset adhering to the Master Findings Schema.
   - `SEO_AUDIT_YYYY-MM-DD-HHmm.md`: Human-readable executive summary, domain scorecards, evidence citations, and prioritized action plan.
3. **Pre-Deployment Regression Hook:** Before deploying code changes, a lightweight regression workflow compares the current staging output against `data/seo_baseline.json`. If canonicals are altered or unintended `noindex` tags appear, the CI build halts with a non-zero exit code.

---

## 9. Immutable Production Protection Invariants

The AARAA SEO Intelligence system enforces these non-negotiable boundaries:
1. **Zero-Code Mutation:** Auditing agents possess zero file-editing capabilities. Any proposed SEO enhancement is formatted as a standalone RFC / Pull Request suggestion and requires explicit manual engineer approval.
2. **Canonical Invariance:** The canonical format `https://www.aaraainfrastructure.com/<clean-slug>` is declared an immutable standard. No agent may alter this structure or reintroduce `.html` suffixes.
3. **Asset Protection:** No images, legacy templates, stylesheets, or fonts can be moved, deleted, or converted by automated audit agents.
4. **Sitemap Stability:** `public/sitemap.xml` and `public/robots.txt` can only be updated through approved, version-controlled scripts with manual review.
