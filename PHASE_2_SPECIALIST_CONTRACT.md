# Phase 2 Specialist Contract Specification
## Universal Input/Output Standard & Schema Compatibility Guide

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Environment:** Google Antigravity on Windows 11  
**Architecture Document:** `PHASE_2_SPECIALIST_CONTRACT.md`  
**Status:** SPECIFICATION ONLY (Architecture Planning — Implementation Not Authorized)  
**Controlling Policy:** `.agents/rules/seo-governance.md` (Version 1.1.0)  
**Validated Pilot Baseline:** `.agents/agents/seo-technical.md` & `scripts/audit_technical_seo.py` (v1.1.0)

---

## 1. Executive Summary & Core Principles

To enable scalable multi-agent auditing without tight coupling, all ten specialist agents in the AARAA SEO Intelligence Platform adhere to a **strict, universal input/output contract**. 

This contract is **100% backward-compatible** with the Phase 1 pilot implementation (`seo-technical` v1.1.0). Any specialist output that passes the Phase 1.2 acceptance criteria automatically satisfies the Phase 2 orchestrator input requirements.

### Non-Negotiable Contract Invariants:
1. **Mathematical Determinism:** Every specialist calculates `raw_domain_score` via explicit severity deductions and applies the **70.0/100 missing-data cap** when `DATA_UNAVAILABLE` occurs.
2. **Mandatory 5-Point Evidence Provenance:** Every finding must provide `provenance`, `audit_timestamp` (timezone-aware UTC ISO 8601), `audit_method`, `confidence`, and `verification_status`.
3. **Structured Falsifiability:** Every finding must define `first_principle`, `falsifiability_check`, and `remediation_recommendation`.
4. **Passive Untrusted-Data Isolation:** Content extracted from raw HTML or external pages must be sanitized and wrapped in `<UNTRUSTED_AUDIT_DATA>` boundaries.

---

## 2. Standard Specialist Input Contract (`specialist_input.json`)

When the orchestrator invokes a specialist, it supplies a standard configuration JSON object (either via CLI parameters or stdin/file):

```json
{
  "audit_run_id": "AUDIT-20261128-A1B2C3D4",
  "specialist_id": "seo-technical",
  "repo_root": "D:/Web_Projects/aaraa-infrastructure-nextjs",
  "base_url": "https://www.aaraainfrastructure.com",
  "execution_mode": "READ_ONLY",
  "scope": {
    "routes": [
      "/",
      "/services",
      "/completed-projects",
      "/careers",
      "/about",
      "/contact-us"
    ],
    "sitemap_path": "public/sitemap.xml",
    "robots_path": "public/robots.txt",
    "cached_html_path": "legacy-pages/index.html"
  },
  "baseline_reference": "reports/seo/seo_baseline.json",
  "timeout_seconds": 30.0,
  "options": {
    "pretty": true,
    "simulate": null
  }
}
```

### Input Field Specifications:

| Field Name | Type | Mandatory | Description |
| :--- | :---: | :---: | :--- |
| `audit_run_id` | String | Yes | Unique session identifier for tracking and correlation across logs. |
| `specialist_id` | String | Yes | Unique identifier of the target specialist (e.g. `seo-cwv`, `seo-schema`). |
| `repo_root` | String | Yes | Absolute or canonical path to the Next.js project root. |
| `base_url` | String | Yes | Authoritative production domain (`https://www.aaraainfrastructure.com`). |
| `execution_mode` | String | Yes | Must be `"READ_ONLY"`. Any write attempts are governance violations. |
| `scope` | Object | Yes | Concrete file paths and route targets discovered during pre-flight. |
| `baseline_reference` | String | Optional | Path to historical baseline JSON (mandatory only for `seo-regression`). |
| `timeout_seconds` | Float | Yes | Maximum permitted execution time before circuit breaker triggers (default: 30.0). |

---

## 3. Standard Specialist Output Contract (`specialist_output.json`)

Every specialist emits a standard JSON payload that strictly satisfies the Phase 1.2 schema:

```json
{
  "specialist_id": "seo-technical",
  "specialist_version": "1.1.0",
  "audit_run_id": "AUDIT-20261128-A1B2C3D4",
  "domain": "Technical SEO & App Router Architecture",
  "status": "COMPLETED",
  "raw_domain_score": 100.0,
  "domain_score": 100.0,
  "score_cap_applied": false,
  "score_cap_reason": null,
  "checks_completed": 5,
  "checks_unavailable": 0,
  "checks_errored": 0,
  "execution_duration_ms": 142.5,
  "evidence_count": 1,
  "critical_count": 0,
  "high_count": 0,
  "medium_count": 0,
  "low_count": 0,
  "findings": [
    {
      "finding_id": "TECH-HDR-CSPREPORTONLY",
      "title": "Content-Security-Policy operates in Report-Only mode",
      "provenance": {
        "specialist_id": "seo-technical",
        "script": "scripts/audit_technical_seo.py",
        "script_version": "1.1.0",
        "test_id": "TS-04"
      },
      "audit_timestamp": "2026-11-28T12:07:39.447749+00:00",
      "audit_method": "STATIC_SOURCE_ANALYSIS",
      "confidence": "HIGH",
      "confidence_reason": "The relevant source file and configuration were directly inspected.",
      "verification_status": "VERIFIED",
      "severity": "INFORMATIONAL",
      "affected_target": "next.config.mjs",
      "evidence": {
        "source_type": "STATIC_CODE",
        "location": "next.config.mjs:31",
        "observed_value": "Content-Security-Policy-Report-Only declared",
        "expected_value": "Report-Only acceptable during verification; enforce after validation"
      },
      "first_principle": "Report-Only CSP safely tests directive compliance without breaking third-party tags.",
      "falsifiability_check": "Verify key in headers array.",
      "remediation_recommendation": "Review violation reports in Clarity/GTM before transitioning to enforcing header."
    }
  ],
  "synthesis_notes": {
    "perceive": "Inspected Next.js 15 App Router routing tables, layout metadata, redirect rules, and robots.txt.",
    "analyze": "Evaluated 5 technical test suites across 5 checks. Found 1 observations.",
    "validate": "Computed raw domain score 100.0/100 and final domain score 100.0/100. Status: COMPLETED.",
    "act": "Maintain continuous regression monitoring on next.config.mjs and app/[[...slug]]/page.js."
  }
}
```

### 3.1. Permitted Status Values:
- `COMPLETED`: All test suites evaluated with verified evidence.
- `DATA_UNAVAILABLE`: One or more data points could not be measured (maximum domain score strictly capped at 70.0).
- `ERROR`: Unhandled exception or execution crash (passing score strictly forbidden; score capped at 50.0 or 0.0).

### 3.2. Mandatory Severity Deductions:
Per `SEO_SCORING_FRAMEWORK.md`, point deductions applied against the 100.0 base score:
- `CRITICAL`: **-30.0 pts** (Range: 25 to 40 pts)
- `HIGH`: **-15.0 pts** (Range: 15 to 20 pts)
- `MEDIUM`: **-7.0 pts** (Range: 5 to 10 pts)
- `LOW`: **-3.0 pts** (Range: 2 to 4 pts)
- `INFORMATIONAL`: **0.0 pts**

---

## 4. Ten Specialist Domain Specifications & Test Suite Mappings

All ten specialists in Phase 2 follow the deterministic test suite structure proven by Specialist 1:

```mermaid
flowchart LR
    subgraph Specialists ["Ten Deterministic Audit Specialists"]
        S1["S1: seo-technical<br>(TS-01 to TS-05)"]
        S2["S2: seo-cwv<br>(CWV-01 to CWV-04)"]
        S3["S3: seo-content<br>(CNT-01 to CNT-04)"]
        S4["S4: seo-schema<br>(SCH-01 to SCH-04)"]
        S5["S5: seo-geo<br>(GEO-01 to GEO-04)"]
        S6["S6: seo-local<br>(LOC-01 to LOC-04)"]
        S7["S7: seo-sitemap<br>(SIT-01 to SIT-04)"]
        S8["S8: seo-images<br>(IMG-01 to IMG-04)"]
        S9["S9: seo-links<br>(LNK-01 to LNK-04)"]
        S10["S10: seo-regression<br>(REG-01 to REG-04)"]
    end
```

### Detailed Domain Breakdown:

#### 1. Specialist 1: Technical SEO (`seo-technical`) — Validated Pilot
- **Target Files:** `app/layout.js`, `app/[[...slug]]/page.js`, `next.config.mjs`, `public/robots.txt`
- **Test Suites:**
  - `TS-01`: App Router layout metadataBase, clean canonical resolution, doorway safeguards.
  - `TS-02`: Robots.txt crawler directives, sensitive route disallows, sitemap references.
  - `TS-03`: Static HTML DOM extraction & syntax validity via `parse_html_native.py`.
  - `TS-04`: HTTP security headers (CSP Report-Only, X-Frame-Options, HSTS).
  - `TS-05`: Permanent 301 legacy redirects (120+ rules).

#### 2. Specialist 2: Core Web Vitals & Performance (`seo-cwv`)
- **Target Files:** `app/layout.js`, `public/image-metadata-map.json`, font declarations
- **Test Suites:**
  - `CWV-01`: Critical Google Font preloads (`preload as="style"` for `Outfit`, `Montserrat`).
  - `CWV-02`: Third-party tracking scripts deferred on first interaction or idle timeout.
  - `CWV-03`: Layout Shift (CLS) prevention: explicit image width/height attributes in markup.
  - `CWV-04`: LCP image prioritization: `fetchpriority="high"` on hero carousel elements.

#### 3. Specialist 3: Content Quality & E-E-A-T (`seo-content`)
- **Target Files:** `lib/company-info.js`, `legacy-pages/`, `app/careers/`
- **Test Suites:**
  - `CNT-01`: Dynamic homepage title verification (`getHomepageSeoTitle()`, 2012 foundation year).
  - `CNT-02`: Credibility & trust signals: presence of GST, CIN, physical office addresses, leadership bios.
  - `CNT-03`: Content depth & heading hierarchy: presence of single H1 and sequential H2-H4 structure.
  - `CNT-04`: Thin content detection: minimum word count thresholds across service pages (> 500 words).

#### 4. Specialist 4: Structured Data & Schema (`seo-schema`)
- **Target Files:** `app/layout.js`, `legacy-pages/index.html`, `app/careers/jobs/[jobSlug]/`
- **Test Suites:**
  - `SCH-01`: `Organization` / `LocalBusiness` JSON-LD syntax and entity resolution.
  - `SCH-02`: `JobPosting` schema validation across dynamic careers and GET internship postings.
  - `SCH-03`: BreadcrumbList schema on multi-tier service and blog pages.
  - `SCH-04`: Schema syntax integrity: zero JSON decode errors or missing required schema.org fields.

#### 5. Specialist 5: AI Search / GEO / AEO (`seo-geo`)
- **Target Files:** `public/robots.txt`, `public/llms.txt`, `legacy-pages/index.html`
- **Test Suites:**
  - `GEO-01`: AI crawler permissions: explicit allowance for `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`.
  - `GEO-02`: Answer-first content structure: concise summary lead paragraph (< 60 words) on core pages.
  - `GEO-03`: Entity citation readiness: presence of authoritative statistics, project capacity numbers (e.g. 180 MWp, 400 MLD).
  - `GEO-04`: AI discoverability index: presence and formatting of `/llms.txt` and `/llms-full.txt`.

#### 6. Specialist 6: Local & Regional SEO (`seo-local`)
- **Target Files:** `app/[[...slug]]/page.js`, `components/`, `data/locations/`
- **Test Suites:**
  - `LOC-01`: Chennai corporate hub NAP consistency (Name, Address, Phone) across footer and schema.
  - `LOC-02`: Doorway page safeguard enforcement (`noindex, follow` on programmatic location routes).
  - `LOC-03`: Geo-coordinates and service-area declarations in schema markup.
  - `LOC-04`: Regional keyword mapping across South Indian industrial corridors (Tamil Nadu, Karnataka, AP).

#### 7. Specialist 7: Sitemap & Indexability (`seo-sitemap`)
- **Target Files:** `public/sitemap.xml`, `app/sitemap.js`, `app/careers/`
- **Test Suites:**
  - `SIT-01`: Static XML sitemap format compliance, valid XML encoding, zero 404/redirect URLs.
  - `SIT-02`: URL inventory count verification: exactly 69 verified canonical URLs in static sitemap.
  - `SIT-03`: Dynamic jobs sitemap generation (`/careers/sitemap.xml`) for active postings.
  - `SIT-04`: Indexing directives: zero contradictory `noindex` tags on sitemap-listed canonical routes.

#### 8. Specialist 8: Image SEO (`seo-images`)
- **Target Files:** `public/image-metadata-map.json`, `public/images/`, `legacy-pages/`
- **Test Suites:**
  - `IMG-01`: Alt text completeness: zero empty or missing `alt` attributes on content images.
  - `IMG-02`: Alt text descriptive quality: prohibition of generic filenames (e.g. `IMG_1234.jpg`) as alt text.
  - `IMG-03`: Modern format adoption: WebP/AVIF asset utilization across gallery and hero components.
  - `IMG-04`: Responsive sizing & dimension declarations (`width`, `height`) on all rendered `<img>` elements.

#### 9. Specialist 9: Internal Linking (`seo-links`)
- **Target Files:** `legacy-pages/`, `app/[[...slug]]/page.js`, navigation components
- **Test Suites:**
  - `LNK-01`: Dead-end page detection: every content page must link out to at least 2 relevant internal URLs.
  - `LNK-02`: Silo link architecture: service pages must cross-link to relevant EPC project case studies.
  - `LNK-03`: Anchor text quality: elimination of non-descriptive anchor text (`click here`, `read more`).
  - `LNK-04`: Broken internal link verification: zero links pointing to 404 routes or invalid anchors.

#### 10. Specialist 10: Regression Monitoring (`seo-regression`) — Quality Gate
- **Target Files:** `reports/seo/seo_baseline.json`, aggregated outputs of Specialists 1–9
- **Test Suites:**
  - `REG-01`: Critical SEO regression detection (accidental `noindex`, canonical hijack, missing `metadataBase`).
  - `REG-02`: Score drift monitoring: flags any domain whose score decreased by > 5.0 points from baseline.
  - `REG-03`: New unresolved findings detection: isolates newly introduced findings absent from baseline.
  - `REG-04`: Master Quality Gate evaluation: enforces $M_{\text{gate}} = 1.00$ (Pass) or $M_{\text{gate}} = 0.00$ (Critical Fail).

---

## 5. Contract Migration & Version Compatibility Strategy

### 5.1. Zero-Breaking-Change Guarantee
Specialist 1 (`seo-technical` v1.1.0) serves as the reference implementation. The contract ensures that:
1. All Phase 1 finding IDs (`TECH-LAY-001`, `TECH-HDR-CSPREPORTONLY`, etc.) remain permanently supported.
2. The orchestrator accepts both single-specialist runs and full 10-domain runs using the identical JSON deserialization pipeline.
3. Adding Specialists 2 through 10 requires zero modifications to `seo-technical` or existing governance rules.

### 5.2. Schema Validation Assertion
Before accepting any specialist result, the orchestrator validates the payload using a deterministic schema assertion function:
```python
def validate_specialist_output(payload: Dict[str, Any]) -> Tuple[bool, Optional[str]]:
    required_top_keys = [
        "specialist_id", "domain", "status", "raw_domain_score",
        "domain_score", "score_cap_applied", "checks_completed",
        "checks_unavailable", "checks_errored", "findings"
    ]
    for k in required_top_keys:
        if k not in payload:
            return False, f"Missing required top-level key: '{k}'"
    
    for f in payload.get("findings", []):
        for req in ["finding_id", "provenance", "audit_timestamp", "severity", "evidence"]:
            if req not in f:
                return False, f"Finding {f.get('finding_id', 'unknown')} missing required key: '{req}'"
    return True, None
```
If validation fails, the orchestrator triggers the circuit breaker, logs the violation, and sets `status: "ERROR"` without terminating.
