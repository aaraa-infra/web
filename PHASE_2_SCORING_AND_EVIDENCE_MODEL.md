# Phase 2 Scoring & Evidence Model Specification
## Mathematical Scoring Formulas, Missing-Data Deductions & Unified Evidence Ledger

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Environment:** Google Antigravity on Windows 11  
**Architecture Document:** `PHASE_2_SCORING_AND_EVIDENCE_MODEL.md`  
**Status:** SPECIFICATION ONLY (Architecture Planning — Implementation Not Authorized)  
**Authoritative Reference:** `SEO_SCORING_FRAMEWORK.md`  
**Controlling Governance:** `.agents/rules/seo-governance.md` (Version 1.1.0)  

---

## 1. Executive Summary & Scoring Governance

A core vulnerability in conventional SEO tools is score inflation: unmeasured metrics silently pass, missing credentials yield false positives, and failed tests default to 100%.

The AARAA SEO Intelligence Platform enforces a **strict, deterministic mathematical scoring framework** grounded in `SEO_SCORING_FRAMEWORK.md`. In Phase 2:
1. Every domain score begins at 100.0 and is reduced strictly via verified evidence deductions.
2. Any domain with `DATA_UNAVAILABLE` is capped at a **maximum of 70.0/100**.
3. Any domain that encounters an execution `ERROR` is capped at a **maximum of 50.0/100** and marked `status: ERROR`.
4. If an entire domain is unavailable, it receives **0.0/100**.
5. Critical regressions (Specialist 10) trigger a **Master Quality Gate Multiplier ($M_{\text{gate}} = 0.00$)**, forcing the composite health score to 0 regardless of other points.
6. A unified evidence ledger records all findings, eliminates cross-specialist duplicates via deterministic fingerprinting, and maintains audit provenance.

---

## 2. Mathematical Scoring Formulas

### 2.1. Domain Score Calculation ($\text{Domain Score}_i$)
For each of the ten specialist domains $i \in \{1, \dots, 10\}$:

$$\text{Raw Domain Score}_i = \max\left(0.0, \; 100.0 - \sum_{k=1}^{n_i} D_{i,k}\right)$$

Where:
- $n_i$ is the total count of verified findings in domain $i$.
- $D_{i,k}$ is the severity point deduction for the $k$-th finding.

#### Severity Deduction Schedule:
- **`CRITICAL`:** $D_{i,k} = 30.0 \text{ pts}$ (Catastrophic indexation barrier, canonical hijack, severe misconfiguration).
- **`HIGH`:** $D_{i,k} = 15.0 \text{ pts}$ (Significant ranking barrier, missing core schema, broken redirects).
- **`MEDIUM`:** $D_{i,k} = 7.0 \text{ pts}$ (Sub-optimal hygiene, font shift risk, missing secondary headers).
- **`LOW`:** $D_{i,k} = 3.0 \text{ pts}$ (Cosmetic divergence, non-critical markup variance).
- **`INFORMATIONAL`:** $D_{i,k} = 0.0 \text{ pts}$ (Architectural observation, verified standard confirmation).

#### Missing-Data & Failure Capping State Machine:

$$\text{Domain Score}_i = 
\begin{cases}
0.0 & \text{if total checks executed in domain } i = 0 \\
0.0 & \text{if all checks in domain } i \text{ are DATA\_UNAVAILABLE} \\
\min(\text{Raw Domain Score}_i, \; 50.0) & \text{if one or more checks encountered ERROR} \\
\min(\text{Raw Domain Score}_i, \; 70.0) & \text{if one or more checks returned DATA\_UNAVAILABLE} \\
\text{Raw Domain Score}_i & \text{if all checks completed successfully}
\end{cases}$$

---

### 2.2. Composite AARAA SEO Health Score

The composite score evaluates the complete website health by weighting the ten domain scores and applying the regression gate multiplier:

$$\text{AARAA SEO Health Score} = M_{\text{gate}} \times \sum_{i=1}^{9} \left( \text{Domain Score}_i \times w_i \right)$$

Where:
- $w_i$ is the authorized weight for domain $i$, with $\sum_{i=1}^{9} w_i = 1.00$ ($100\%$).
- $M_{\text{gate}}$ is the Master Quality Gate Multiplier evaluated by Specialist 10 (`seo-regression`):
  $$M_{\text{gate}} = 
  \begin{cases}
  1.00 & \text{if zero Critical Regressions detected (Pass)} \\
  0.00 & \text{if one or more Critical Regressions detected (Failed Gate)}
  \end{cases}$$

### 2.3. Authoritative Domain Weight Distribution ($w_i$)
In exact compliance with `SEO_SCORING_FRAMEWORK.md`:

| Domain ($i$) | Specialist Domain Title | Domain Identifier | Weight ($w_i$) | Maximum Weighted Contribution |
| :---: | :--- | :--- | :---: | :---: |
| **1** | Technical SEO & App Router Architecture | `seo-technical` | **0.20** | 20.0 pts |
| **2** | Core Web Vitals & Performance | `seo-cwv` | **0.15** | 15.0 pts |
| **3** | Content Quality & E-E-A-T | `seo-content` | **0.15** | 15.0 pts |
| **4** | Structured Data & Schema | `seo-schema` | **0.10** | 10.0 pts |
| **5** | AI Search / GEO / AEO Readiness | `seo-geo` | **0.10** | 10.0 pts |
| **6** | Local & Regional SEO | `seo-local` | **0.10** | 10.0 pts |
| **7** | Sitemap & Indexability | `seo-sitemap` | **0.10** | 10.0 pts |
| **8** | Image SEO | `seo-images` | **0.05** | 5.0 pts |
| **9** | Internal Linking & Architecture | `seo-links` | **0.05** | 5.0 pts |
| **10**| Regression Monitoring & Quality Gate | `seo-regression` | **Gate Multiplier** | Multiplier ($M_{\text{gate}} \in \{0.0, 1.0\}$) |
| **Total** | | | **1.00** | **100.0 pts** |

---

## 3. Unified Evidence Architecture & Deduplication Engine

In a ten-specialist system, distinct specialists frequently discover the same underlying flaw. For instance:
- `seo-technical` flags `legacy-pages/index.html` missing a canonical tag.
- `seo-sitemap` flags `legacy-pages/index.html` as an uncanonicalized sitemap URL.

Without deduplication, the project would suffer double-penalties for the same physical issue. The Phase 2 Orchestrator implements a **Deterministic Finding Deduplication Engine**.

```mermaid
flowchart TD
    F_IN["Raw Findings from Specialists 1-9"] --> HASH["Generate Deterministic Fingerprint:<br>hash(affected_target + normalized_issue_type + location)"]
    
    HASH --> BUCKET{"Fingerprint Collision Detected?"}
    
    BUCKET -->|New Fingerprint| ADD["Add Finding to Evidence Ledger"]
    BUCKET -->|Duplicate Fingerprint| MERGE["Deduplication Resolver:<br>1. Retain Highest Severity<br>2. Combine Specialist Provenance<br>3. Merge Evidence Locations<br>4. Prevent Double Point Deduction"]
    
    ADD --> LEDGER["Unified Evidence Ledger<br>(reports/seo/runs/<run_id>/evidence_ledger.json)"]
    MERGE --> LEDGER
```

### 3.1. Deterministic Finding Fingerprint Hashing
Every finding is fingerprinted using a SHA-256 hash of its normalized core attributes:

```python
import hashlib

def compute_finding_fingerprint(
    affected_target: str,
    issue_category: str,
    location: str
) -> str:
    norm_target = affected_target.strip().lower()
    norm_cat = issue_category.strip().upper()
    norm_loc = location.split(":")[0].strip().lower() # file path without line variance
    
    raw = f"{norm_target}|{norm_cat}|{norm_loc}"
    return hashlib.sha256(raw.encode('utf-8')).hexdigest()[:16]
```

### 3.2. Deduplication Resolution Rules:
1. **Highest Severity Wins:** If Specialist A flags an issue as `HIGH` (-15) and Specialist B flags it as `MEDIUM` (-7), the deduplicated finding is recorded as `HIGH` (-15).
2. **Provenance Union:** The deduplicated finding records both originators in a `co_provenance` array.
3. **Single Deduction:** Points are deducted exactly once from the domain carrying the highest weight, preventing arithmetic score distortion.

---

## 4. Unified Evidence Ledger Schema (`evidence_ledger.json`)

The orchestrator serializes the complete, deduplicated audit record to `reports/seo/runs/<audit_run_id>/evidence_ledger.json`:

```json
{
  "audit_run_id": "AUDIT-20261128-A1B2C3D4",
  "audit_timestamp": "2026-11-28T12:07:39.447749+00:00",
  "git_commit": "a1b2c3d4e5f6...",
  "git_branch": "main",
  "composite_health_score": 97.5,
  "raw_composite_score": 97.5,
  "regression_gate_multiplier": 1.0,
  "regression_gate_status": "PASS",
  "domain_scores": {
    "seo-technical": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.20},
    "seo-cwv": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.15},
    "seo-content": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.15},
    "seo-schema": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.10},
    "seo-geo": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.10},
    "seo-local": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.10},
    "seo-sitemap": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.10},
    "seo-images": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.05},
    "seo-links": {"score": 100.0, "raw": 100.0, "status": "COMPLETED", "weight": 0.05},
    "seo-regression": {"status": "COMPLETED", "gate_multiplier": 1.0}
  },
  "summary_counts": {
    "total_findings": 1,
    "deduplicated_findings": 1,
    "critical_count": 0,
    "high_count": 0,
    "medium_count": 0,
    "low_count": 0,
    "informational_count": 1,
    "checks_completed": 45,
    "checks_unavailable": 0,
    "checks_errored": 0
  },
  "findings": [
    {
      "fingerprint": "8f3a9e2d1c4b7a6f",
      "finding_id": "TECH-HDR-CSPREPORTONLY",
      "title": "Content-Security-Policy operates in Report-Only mode",
      "severity": "INFORMATIONAL",
      "deduction_pts": 0.0,
      "affected_target": "next.config.mjs",
      "primary_specialist": "seo-technical",
      "co_provenance": ["seo-technical"],
      "audit_method": "STATIC_SOURCE_ANALYSIS",
      "confidence": "HIGH",
      "verification_status": "VERIFIED",
      "evidence": {
        "source_type": "STATIC_CODE",
        "location": "next.config.mjs:31",
        "observed_value": "Content-Security-Policy-Report-Only declared",
        "expected_value": "Report-Only acceptable during verification"
      },
      "first_principle": "Report-Only CSP safely tests directive compliance without breaking third-party tags.",
      "falsifiability_check": "Verify key in headers array.",
      "remediation_recommendation": "Review violation reports in Clarity/GTM before transitioning to enforcing header."
    }
  ]
}
```

---

## 5. Regression Monitoring & Golden Baseline Diffing

Specialist 10 compares the active `evidence_ledger.json` against `reports/seo/seo_baseline.json`:
1. **Baseline Ingestion:** Loads historical baseline findings and domain scores.
2. **Regression Detection:**
   - Detects if any previous `INFORMATIONAL` or resolved finding has reappeared as `CRITICAL` or `HIGH`.
   - Detects if canonical URLs or `metadataBase` configurations were removed.
3. **Score Drift Tracking:** If any individual domain drops by $> 5.0$ points, an alert is triggered in the executive report.
4. **Gate Overriding:** If any `CRITICAL` regression is confirmed, $M_{\text{gate}}$ evaluates to `0.00`, setting the composite health score to `0.0`.
