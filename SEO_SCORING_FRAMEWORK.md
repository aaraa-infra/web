# AARAA SEO Intelligence: Mathematical Scoring Framework & Evaluation Rubric

**Project:** AARAA SEO Intelligence Platform  
**Target Domain:** `https://www.aaraainfrastructure.com/`  
**Methodology:** Evidence-Based Mathematical Scoring with Strict Missing-Data Penalties  
**Author:** Principal SEO Systems Architect & Data Systems Engineer  
**Date:** November 26, 2026  
**Status:** SPECIFICATION ONLY (Read-Only Scoring Standard)  

---

## 1. Core Principles of the Scoring System

Traditional SEO scoring tools often inflate scores by treating unmeasured metrics as passing, or relying on subjective high-level grades. The AARAA SEO Intelligence scoring system is governed by five non-negotiable principles:

1. **Mathematical Determinism:** Every score starts at 100 points per domain and decreases strictly via documented, weighted deductions tied to concrete evidence.
2. **Strict Missing Data Invariant:** If a metric cannot be measured (due to missing API keys, network sandbox isolation, or unconfigured tooling), the system **MUST NOT** assume compliance. It records `status: DATA_UNAVAILABLE`, applies an explicit uncertainty penalty, and clearly denotes the gap in the report.
3. **Decoupling Structural Readiness from Live Citations:** A page may be structurally optimized for AI search (headings, answer-first paragraphs, `robots.txt` access), yet have zero live citations on ChatGPT or Perplexity. The system explicitly separates **AI Search (GEO) Structural Readiness** from **Observed Empirical Citations**.
4. **Evidence Linkage:** Every point deduction must cite exact source code lines, JSON properties, XML sitemap tags, or HTTP response headers. Unsubstantiated deductions are forbidden.
5. **Regression Quality Gate:** Regardless of point totals, if a Critical regression is detected (such as an accidental site-wide `noindex` or broken canonical rule), the system immediately triggers a **BUILD FAILED** quality gate.

---

## 2. Mathematical Scoring Formulas

### 2.1. Domain Score Calculation
Each of the 10 specialist domains calculates an independent domain score on a scale of 0 to 100:

$$\text{Domain Score}_i = \max\left(0, \; 100 - \sum_{k=1}^{n} D_{i,k} - U_i\right)$$

Where:
- $D_{i,k}$ is the point deduction for the $k$-th verified finding in domain $i$.
- $U_i$ is the missing-data uncertainty penalty for domain $i$.

### 2.2. AARAA Composite SEO Health Score
The overall health score is the weighted linear combination of all 10 domain scores:

$$\text{AARAA SEO Score} = \sum_{i=1}^{10} \left( \text{Domain Score}_i \times w_i \right)$$

Where:
$$\sum_{i=1}^{10} w_i = 1.00 \quad (100\%)$$

---

## 3. Domain Weight Distribution

The 10 specialist domains are weighted based on their direct impact on search indexation, organic traffic preservation, user experience, and AI search visibility:

| Domain Index ($i$) | Specialist Domain | Domain Weight ($w_i$) | Maximum Weighted Points | Primary Surface |
| :---: | :--- | :---: | :---: | :--- |
| **1** | Technical SEO | **0.20** | 20.0 pts | Static Next.js Code + Live HTTP |
| **2** | Core Web Vitals & Performance | **0.15** | 15.0 pts | Layout, Fonts, Image Map |
| **3** | Content Quality & E-E-A-T | **0.15** | 15.0 pts | Legacy Pages, Credibility Signals |
| **4** | Schema & Structured Data | **0.10** | 10.0 pts | JSON-LD Blocks & Careers SEO |
| **5** | AI Search / GEO Readiness | **0.10** | 10.0 pts | Answer-First Content & robots.txt |
| **6** | Local & Regional SEO | **0.10** | 10.0 pts | Chennai Hub & Location Safeguards |
| **7** | Sitemap & Indexability | **0.10** | 10.0 pts | sitemap.xml (69) + jobs (11) |
| **8** | Image SEO | **0.05** | 5.0 pts | 1,042 Mapped Assets & Alt Tags |
| **9** | Internal Linking | **0.05** | 5.0 pts | Silo Structure & Outlinks Audit |
| **10**| SEO Regression Status | **Gate Multiplier** | Pass / Fail Gate | Golden Baseline Diff (`seo_baseline.json`) |
| **Total** | | **1.00** | **100.0 pts** | |

*Note on Domain 10 (Regression Status):* The regression monitor acts both as a diagnostic specialist and as a **Master Quality Gate Multiplier ($M_{\text{gate}}$)**:
- If Zero Critical Regressions: $M_{\text{gate}} = 1.00$.
- If Critical Regression Detected (e.g. site-wide noindex or canonical hijack): $M_{\text{gate}} = 0.00$ (Score overridden to 0 until resolved).

---

## 4. Severity Deduction Matrix

Every finding identified by a specialist agent carries an explicit severity classification and point deduction:

| Severity Level | Point Deduction ($D_{i,k}$) | Definition & Impact | Examples in AARAA Infrastructure |
| :--- | :---: | :--- | :--- |
| **CRITICAL** | **-25 to -40 pts** | Severe indexation barrier, canonical failure, 5xx server error, or catastrophic security defect. | • Accidental `noindex` on homepage or main service routes.<br>• Canonical tag pointing to `.html` or wrong domain.<br>• Broken 301 redirect loops in `next.config.mjs`. |
| **HIGH** | **-15 to -20 pts** | Significant barrier to ranking, major performance flaw, or missing core entity schema. | • Hero image missing `fetchpriority="high"` causing severe LCP degradation.<br>• Missing `JobPosting` schema on live career postings.<br>• Sitemap referencing 404 or redirected URLs. |
| **MEDIUM** | **-5 to -10 pts** | Sub-optimal ranking factor, layout shift risk, missing secondary metadata, or thin content. | • Image in `image-metadata-map.json` lacking explicit dimensions.<br>• Blog article with 0 internal links to service pages.<br>• Meta description missing or exceeding 160 characters. |
| **LOW** | **-2 to -4 pts** | Minor hygiene issue, subtle font display variance, or non-critical formatting issue. | • Non-descriptive alt text falling back to clean filename.<br>• Heading level skipped (e.g. `<h2>` directly to `<h4>`).<br>• Trailing slash inconsistency on internal anchor. |
| **INFORMATIONAL** | **0 pts** | Architecture observation, competitive context, or best-practice suggestion. | • Opportunity to add `llms.txt` summary.<br>• Observation that 14+ years experience is dynamically updated via `company-info.js`. |

---

## 5. Strict Missing-Data Handling Protocol

In traditional tools, when an API key is missing or a site is audited purely offline, unmeasured tests silently pass. In AARAA SEO Intelligence, this is strictly forbidden:

### Missing Data Penalties & Neutral Caps:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          MISSING DATA CLASSIFICATION TABLE                             │
├─────────────────────┬───────────────────────────┬──────────────────────────────────────┤
│ Missing Data Type   │ Status Flag               │ Scoring Action                       │
├─────────────────────┼───────────────────────────┼──────────────────────────────────────┤
│ External API Key    │ DATA_UNAVAILABLE_API_KEY  │ Domain score capped at maximum of    │
│ (GSC / PageSpeed)   │                           │ 70 pts; report flags credential gap. │
├─────────────────────┼───────────────────────────┼──────────────────────────────────────┤
│ Live Network Probe  │ DATA_UNAVAILABLE_OFFLINE  │ Live HTTP checks flagged; static     │
│ (Sandbox Isolation) │                           │ code checks scored independently.    │
├─────────────────────┼───────────────────────────┼──────────────────────────────────────┤
│ AI Citation Checks  │ DATA_UNAVAILABLE_CRAWL    │ Structural GEO scored (max 70 pts);  │
│ (Live LLM Queries)  │                           │ Empirical citations marked unqueried.│
└─────────────────────┴───────────────────────────┴──────────────────────────────────────┘
```

**Rule:** An audit report with missing data **cannot receive a 100% score**. The audit header must display:
$$\text{Audit Confidence Index} = \frac{\text{Measured Metrics}}{\text{Total Configured Metrics}} \times 100\%$$

---

## 6. Decoupling AI Search (GEO) Readiness from Live Citations

To prevent deceptive scoring, Domain 5 (AI Search / GEO) is mathematically partitioned into two sub-scores:

$$\text{Domain 5 Score} = \left(\text{Structural GEO Readiness} \times 0.70\right) + \left(\text{Observed Empirical Citations} \times 0.30\right)$$

### 6.1. Structural GEO Readiness (70% of Domain 5)
Evaluated purely from static source code and `robots.txt`:
- **Answer-First Structure (30 pts):** Direct answer to service queries in opening 60 words.
- **AI Crawler Directives (20 pts):** `public/robots.txt` explicitly allowing `OAI-SearchBot` and search indexing bots.
- **Information Density & Factual Extractability (20 pts):** Clear bulleted specifications, metrics, project locations, and foundation year data.

### 6.2. Observed Empirical Citations (30% of Domain 5)
Evaluated only if live web search queries can be performed:
- Query: "Who are the leading EPC and PEB contractors in Chennai?"
- Query: "AARAA Infrastructure civil engineering completed projects"
- If live LLM search queries are not run, this 30% is recorded as `DATA_UNAVAILABLE` and the domain score is evaluated strictly out of the 70 structural points, normalized to 70%.

---

## 7. Grade Thresholds & Quality Rating

Based on the final composite score:

| Composite Score | Grade | Status Definition | Recommended Action |
| :---: | :---: | :--- | :--- |
| **95 – 100** | **A+ (Exemplary)** | Flawless technical implementation, zero regressions, full Rich Results eligibility, excellent CWV stability. | Production ready; maintain continuous regression monitoring. |
| **90 – 94** | **A (Production Ready)** | Highly optimized; minor Low/Informational opportunities. Zero Critical or High defects. | Approved for deployment. |
| **80 – 89** | **B (Acceptable with Warnings)** | Good baseline; contains Medium issues (e.g. missing image dimensions or secondary internal link gaps). | Schedule remediation in next sprint. |
| **70 – 79** | **C (Needs Remediation)** | Contains High issues (e.g. LCP image preload missing, sitemap redirect, or schema syntax warnings). | Fix before next major marketing push. |
| **< 70** | **F (Critical Failure)** | Critical indexing or canonical errors detected, or multiple High defects. | **Deployment Blocked.** Immediate engineering intervention required. |

---

## 8. Master Findings JSON Schema Representation

```json
{
  "audit_metadata": {
    "target_domain": "https://www.aaraainfrastructure.com",
    "timestamp": "2026-11-26T15:45:00Z",
    "audit_mode": "DUAL_SURFACE",
    "confidence_index_percent": 95.0
  },
  "composite_score": {
    "total_score": 92.5,
    "grade": "A",
    "quality_gate_passed": true,
    "critical_issues_total": 0,
    "high_issues_total": 1,
    "medium_issues_total": 3,
    "low_issues_total": 4
  },
  "domain_scores": {
    "technical_seo": { "score": 95.0, "weight": 0.20, "status": "COMPLETED" },
    "core_web_vitals": { "score": 90.0, "weight": 0.15, "status": "COMPLETED" },
    "content_eeat": { "score": 92.0, "weight": 0.15, "status": "COMPLETED" },
    "schema_structured_data": { "score": 95.0, "weight": 0.10, "status": "COMPLETED" },
    "ai_search_geo": { "score": 88.0, "weight": 0.10, "status": "COMPLETED" },
    "local_regional_seo": { "score": 96.0, "weight": 0.10, "status": "COMPLETED" },
    "sitemap_indexing": { "score": 98.0, "weight": 0.10, "status": "COMPLETED" },
    "image_seo": { "score": 91.0, "weight": 0.05, "status": "COMPLETED" },
    "internal_linking": { "score": 89.0, "weight": 0.05, "status": "COMPLETED" },
    "seo_regression_status": { "score": 100.0, "gate_status": "PASS" }
  }
}
```
