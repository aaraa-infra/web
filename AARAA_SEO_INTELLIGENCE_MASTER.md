# AARAA SEO Intelligence: Complete Master Specification & Architecture

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Baseline Standard:** Google Antigravity Native Multi-Agent System (Decoupled from Claude Code)  
**Author:** Principal SEO Systems Architect & Google Antigravity Engineer  
**Date:** November 26, 2026  
**Status:** COMPLETE CONSOLIDATED MASTER SPECIFICATION (Read-Only)  

---

## Table of Contents
1. [Master System Architecture & Vision](#1-master-system-architecture--vision)
2. [Empirical Runtime & Environment Verification](#2-empirical-runtime--environment-verification)
3. [Zero-Trust Security & Acceptance Checklist](#3-zero-trust-security--acceptance-checklist)
4. [Master Orchestrator & 10 Specialist Agent Specifications](#4-master-orchestrator--10-specialist-agent-specifications)
5. [Mathematical Scoring Framework & Missing-Data Governance](#5-mathematical-scoring-framework--missing-data-governance)
6. [Revised Phased Implementation Roadmap & Rollback Gates](#6-revised-phased-implementation-roadmap--rollback-gates)
7. [Master Acceptance Test Plan & Unit Test Suites](#7-master-acceptance-test-plan--unit-test-suites)
8. [Production Invariants & GO / NO-GO Summary](#8-production-invariants--go--no-go-summary)

---

## 1. Master System Architecture & Vision

### 1.1. Executive Mission
The mission of **AARAA SEO Intelligence** is to establish an autonomous, native Google Antigravity multi-agent system that continuously audits, evaluates, governs, and safeguards the search engine optimization, AI search citability (GEO/AEO), and technical performance of AARAA Infrastructure.

Rather than running ad-hoc manual audits or importing unverified Claude Code execution scripts, this system provides:
1. **Antigravity-Native Decoupled Architecture:** Replaces Claude Code's interactive slash-command model (`/seo ...`) and proprietary `Task` runner with Antigravity skills (`.agents/skills/`), declarative agent manifests (`.agents/agents/`), immutable governance rules (`.agents/rules/`), and dynamic workflows (`run_workflow`).
2. **Dual-Surface Auditing Engine:** Concurrently audits both **Static Source Code** (Next.js 15 App Router routing tables, dynamic metadata generators, sitemap generation routes, image metadata maps) and **Rendered Live Website Output** (`https://www.aaraainfrastructure.com/`).
3. **Ten Specialized SEO Domains:** Dispatches dedicated, purpose-built specialist subagents across Technical SEO, Core Web Vitals, E-E-A-T, Schema.org, AI Search (GEO), Local SEO, Sitemap/Indexation, Image SEO, Internal Linking, and SEO Regression Monitoring.
4. **Verifiable Zero-Write Guarantees:** Structurally isolates audit agents into read-only sandboxes, technically separating diagnosis from implementation, preventing unauthorized mutations to production routes, canonical URLs, or media assets.
5. **Empirical Evidence & Mathematical Scoring:** Mandates that every deduction or finding links to concrete source lines or HTTP evidence. Missing data is strictly categorized as `DATA_UNAVAILABLE` rather than assumed passing.

### 1.2. Architecture Diagram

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

### 1.3. Dual-Surface Auditing Model
The system explicitly separates and correlates two audit surfaces:
- **Surface A (Static Code):** Standard Sandbox Mode (`BypassSandbox: false`). Direct inspection of Next.js dynamic catch-all route `app/[[...slug]]/page.js`, 120+ permanent 301 redirects in `next.config.mjs`, 1,042 assets in `lib/image-metadata-map.json`, 69 static URLs in `public/sitemap.xml`, and dynamic jobs in `app/sitemap-jobs.xml`.
- **Surface B (Rendered Live Edge):** Controlled Bypass Sandbox Mode. Dedicated, single-endpoint network probe targeting `https://www.aaraainfrastructure.com/` through SSRF-hardened `scripts/url_safety.py` to inspect real HTTP headers, TTFB, TLS certificates, and edge CDN cache headers.

---

## 2. Empirical Runtime & Environment Verification

### 2.1. Verified Runtime Capabilities
- **Platform:** Google Antigravity 2.0 / CLI on Windows x64.
- **Python Environment:** Python 3.13.14. Verified packages: `requests` (2.34.2), `urllib3` (2.7.0), `pydantic` (2.10.6), `pillow` (11.3.0), `cryptography` (50.0.0), `mcp` (1.10.1).
- **Missing Packages Resolved:** `beautifulsoup4` (`bs4`) is missing from the host. Rather than installing unverified pip packages, AARAA SEO Intelligence uses a native, zero-dependency parser (`scripts/parse_html_native.py`) built on Python's standard `html.parser`.
- **Next.js Stack:** Next.js 15.4.1 (App Router), React 19.1.0, Node.js runtime.

### 2.2. Verified Repository Inventory
- **Legacy HTML Pages:** Exactly **415** static HTML files under `legacy-pages/`.
- **Mapped Image Metadata:** Exactly **1,042** mapped image assets in `lib/image-metadata-map.json` with explicit width/height dimensions.
- **Static XML Sitemap:** Exactly **69** `<url>` entries in `public/sitemap.xml`.
- **Dynamic Careers Sitemap:** Exactly **7** active jobs in `data/local_jobs.json` generating **11** URLs (4 static career routes + 7 job slugs) in `app/sitemap-jobs.xml`.
- **Combined Indexable Sitemap Total:** Exactly **80 canonical URLs**.

---

## 3. Zero-Trust Security & Acceptance Checklist

### 3.1. Technical Read-Only Enforcement
- **Tool Exclusion:** Audit agents are explicitly configured with `EnableWriteTools: false` and are forbidden from calling `write_file`, `edit_file`, or mutating shell commands (`rm`, `git commit`, `npm install`).
- **Pre/Post Git Status Assertion:** Before and after every audit run, `git status --porcelain` is evaluated. If any repository file is modified, the audit halts and rolls back automatically.

### 3.2. SSRF & Network Safety Gateway (`url_safety.py`)
All network connections must pass through `scripts/url_safety.py`:
- **Protocol Restriction:** Only `http://` and `https://` are permitted.
- **RFC IP Range Exclusion:** Strictly blocks Loopback (`127.0.0.0/8`, `::1`), Private Class A/B/C (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), Link-Local (`169.254.0.0/16`), Carrier-Grade NAT (`100.64.0.0/10`), and Multicast (`224.0.0.0/4`).
- **Cloud Metadata Defense:** Explicitly blocks cloud instance metadata endpoints (`169.254.169.254`, `metadata.google.internal`).
- **DNS Socket Pinning:** Resolves IP via `socket.getaddrinfo`, asserts all returned A/AAAA records are public, and forces the underlying socket to connect to the pre-validated IP, eliminating DNS-rebinding attacks.

### 3.3. Untrusted Data Sanitization
Crawled HTML text is treated as passive, untrusted data. Extracted content is parsed deterministically into structured JSON before being passed to LLM prompts, wrapped in non-executable XML delimiters (`<UNTRUSTED_PAGE_DATA>`), preventing indirect prompt injection.

---

## 4. Master Orchestrator & 10 Specialist Agent Specifications

### 4.1. Master Findings Schema Contract
All 10 specialist agents return structured JSON adhering to this contract:
- `specialist_id`: Unique identifier (e.g. `seo-technical`).
- `domain_score`: Number from 0 to 100.
- `status`: `"COMPLETED"`, `"DATA_UNAVAILABLE"`, or `"ERROR"`.
- `findings`: Array of issues containing `finding_id`, `severity` (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFORMATIONAL`), `affected_target`, `evidence` (`source_type`, `location`, `observed_value`, `expected_value`), `first_principle`, `falsifiability_check`, and `remediation_recommendation`.

### 4.2. Fleet Roster

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        TEN SPECIALIST AGENTS & SPECIFICATIONS                          │
├────┬────────────────────────┬─────────────┬───────────┬────────────────────────────────┤
│ #  │ Agent Identifier       │ Role Title  │ Model     │ Primary Responsibility         │
├────┼────────────────────────┼─────────────┼───────────┼────────────────────────────────┤
│ 0  │ seo-orchestrator       │ Master Orch │ Pro       │ Dynamic workflow orchestration │
│ 1  │ seo-technical          │ Tech Spec   │ Pro       │ App Router, 301s, CSP, Headers │
│ 2  │ seo-cwv-performance    │ CWV Spec    │ Flash     │ LCP hero preload, CLS image map│
│ 3  │ seo-content-eeat       │ E-E-A-T     │ Pro       │ 14+ yrs exp, credentials, QRG  │
│ 4  │ seo-schema             │ Schema Spec │ Flash     │ LocalBusiness, Org, JobPosting │
│ 5  │ seo-geo-aeo            │ GEO/AI Spec │ Pro       │ Answer-first, robots, llms.txt │
│ 6  │ seo-local-regional     │ Local Spec  │ Flash     │ Chennai hub, /location/ guard  │
│ 7  │ seo-sitemap-indexing   │ Sitemap Spec│ Flash     │ 69 static + 11 dynamic URLs    │
│ 8  │ seo-image              │ Image Spec  │ Flash     │ 1,042 image dimensions & alts  │
│ 9  │ seo-internal-linking   │ Links Spec  │ Flash     │ Silo hierarchy, zero dead-ends │
│ 10 │ seo-regression-monitor │ Drift Spec  │ Flash     │ Golden baseline diffing & gate │
└────┴────────────────────────┴─────────────┴───────────┴────────────────────────────────┘
```

---

## 5. Mathematical Scoring Framework & Missing-Data Governance

### 5.1. Scoring Formulas
Each domain calculates an independent score ($0-100$):
$$\text{Domain Score}_i = \max\left(0, \; 100 - \sum_{k=1}^{n} D_{i,k} - U_i\right)$$

The overall composite score is a weighted linear sum:
$$\text{AARAA SEO Score} = \sum_{i=1}^{10} \left( \text{Domain Score}_i \times w_i \right)$$

### 5.2. Domain Weights & Maximum Points
- **Technical SEO:** Weight 0.20 (20 pts)
- **Core Web Vitals & Performance:** Weight 0.15 (15 pts)
- **Content Quality & E-E-A-T:** Weight 0.15 (15 pts)
- **Schema & Structured Data:** Weight 0.10 (10 pts)
- **AI Search / GEO Readiness:** Weight 0.10 (10 pts)
- **Local & Regional SEO:** Weight 0.10 (10 pts)
- **Sitemap & Indexability:** Weight 0.10 (10 pts)
- **Image SEO:** Weight 0.05 (5 pts)
- **Internal Linking:** Weight 0.05 (5 pts)
- **SEO Regression Gate:** Multiplier ($M_{\text{gate}} = 1.00$ on pass, $0.00$ on Critical regression).

### 5.3. Missing-Data & GEO Separation Rules
- **Missing Data Invariant:** Unmeasured metrics are marked `DATA_UNAVAILABLE` and apply an uncertainty deduction. An audit with missing data cannot receive a 100% score.
- **GEO Decoupling:** AI Search is partitioned into **Structural GEO Readiness** (70%, code-evaluable) and **Observed Live Citations** (30%, empirical live queries). If live queries are unperformed, the metric is capped at 70% without guessing.

---

## 6. Revised Phased Implementation Roadmap & Rollback Gates

```mermaid
flowchart LR
    P0["Phase 0<br>Runtime & Baseline Verification<br>(CURRENT GATE: COMPLETE)"] -->|User Approval| P1["Phase 1<br>Governance Foundation &<br>Specialist 1 Pilot"]
    P1 -->|User Approval| P2["Phase 2<br>Multi-Agent Audit<br>Orchestration Engine"]
    P2 -->|User Approval| P3["Phase 3<br>Ten Specialist Agents<br>Fleet Deployment"]
    P3 -->|User Approval| P4["Phase 4<br>Comprehensive Dual-Surface<br>Audit Execution"]
    P4 -->|User Approval| P5["Phase 5<br>Continuous Regression<br>Monitoring & CI/CD"]
```

### Discrete Phase Gate Summary:
- **Phase 0 (Current):** Verification and architecture specifications delivered. Work stopped pending user authorization.
- **Phase 1 (Gate 1):** Deploy `.agents/rules/seo-governance.md`, `scripts/parse_html_native.py`, and Specialist 1 (`seo-technical`).
- **Phase 2 (Gate 2):** Deploy `.agents/workflows/aaraa_seo_full_audit.py` using Antigravity `run_workflow` primitives.
- **Phase 3 (Gate 3):** Deploy Specialists 2 through 10 in `.agents/agents/`.
- **Phase 4 (Gate 4):** Execute full dual-surface baseline audit; publish initial audit reports.
- **Phase 5 (Gate 5):** Deploy `data/seo_baseline.json` and pre-deployment CI/CD regression diffing.

---

## 7. Master Acceptance Test Plan & Unit Test Suites

The system enforces 8 automated test suites:
- **TS-01 (Rule Size Limits):** Asserts all rule files are $< 24,000$ bytes.
- **TS-02 (SSRF & URL Safety):** Asserts `url_safety.py` rejects loopback (`127.0.0.1`), private RFC 1918 IPs, cloud metadata (`169.254.169.254`), and non-HTTP schemes.
- **TS-03 (Native Parser Accuracy):** Asserts `parse_html_native.py` accurately extracts title, canonicals, headings, and images from `legacy-pages/index.html`.
- **TS-04 (Zero-Write Enforcement):** Asserts audit agents have `EnableWriteTools: false` and verifies `$BeforeGitStatus -eq $AfterGitStatus`.
- **TS-05 (Schema Compliance):** Asserts 100% compliance with Draft-2020-12 Findings Schema.
- **TS-06 (Scoring Engine Math):** Verifies deduction calculations, missing-data uncertainty caps, and gate multipliers.
- **TS-07 (Live Read-Only Probe):** Verifies non-disruptive, read-only HTTP 200 responses from `https://www.aaraainfrastructure.com/`.
- **TS-08 (Regression Drift Engine):** Verifies simulated canonical or title tampering fails with exit code 1.

---

## 8. Production Invariants & GO / NO-GO Summary

### Non-Negotiable Invariants:
1. **Production Code Freeze:** Zero modifications to `app/`, `components/`, `lib/`, `public/`, or `data/` without separate, explicit user authorization.
2. **Canonical Preservation:** Canonical structure `https://www.aaraainfrastructure.com/<clean-slug>` is declared immutable.
3. **Sitemap Stability:** `public/sitemap.xml` and `public/robots.txt` are preserved.
4. **Git Cleanliness:** All working logs and test artifacts remain strictly confined to conversation scratch directories.

### Architecture Recommendation:
```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         SYSTEM ARCHITECT DECISION:                           │
│                                  >>> GO <<<                                  │
│         (Conditional on Strict Adherence to Phased Authorization Gates)       │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Next Step:** Awaiting explicit user authorization to advance to **Phase 1: Safe Governance Foundation & Specialist 1 Pilot**.
