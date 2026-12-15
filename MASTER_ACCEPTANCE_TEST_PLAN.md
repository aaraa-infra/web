# AARAA SEO Intelligence: Master Acceptance Test Plan

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Test Protocol:** Automated Verification, Unit Test Suites, and Non-Destructive Quality Gates  
**Author:** QA Systems Engineer & Technical SEO Specialist  
**Date:** November 26, 2026  
**Status:** SPECIFICATION ONLY (Read-Only Test Protocol Baseline)  

---

## 1. Test Strategy & Acceptance Principles

The Master Acceptance Test Plan defines the automated testing procedures, validation scripts, pass/fail thresholds, and evidence capture requirements for all components of the AARAA SEO Intelligence system.

### Core Testing Mandates:
1. **Zero-Production Risk:** No test case may write to production source code, alter live routing, modify `public/sitemap.xml`, or execute mutating git commands.
2. **Deterministic Reproducibility:** Every test suite must produce identical outputs when executed against unchanged source code.
3. **Evidence-Based Assertions:** Tests must assert against concrete data (file byte counts, HTTP status codes, JSON schema compliance, and exact string matches).
4. **Negative Security Testing:** SSRF, DNS rebinding, and zero-write constraints must be actively challenged with deliberately invalid inputs (e.g., `127.0.0.1`, `169.254.169.254`, unauthorized write attempts) to verify that defenses fail-safe.

---

## 2. Test Suite Matrix

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              MASTER ACCEPTANCE TEST MATRIX                             │
├─────────┬───────────────────────────────┬────────────────────────────┬─────────────────┤
│ Suite # │ Test Suite Name               │ Scope & Focus              │ Execution Mode  │
├─────────┼───────────────────────────────┼────────────────────────────┼─────────────────┤
│ TS-01   │ Rule Syntax & Size Limits     │ .agents/rules/*.md byte &  │ Local Sandboxed │
│         │                               │ token limits (<24KB)       │                 │
│ TS-02   │ SSRF & URL Safety Suite       │ url_safety.py RFC 1918,    │ Local Sandboxed │
│         │                               │ loopback, metadata blocks  │                 │
│ TS-03   │ Native HTML Parser Accuracy   │ parse_html_native.py extraction│ Local Sandboxed │
│         │                               │ against AARAA legacy pages │                 │
│ TS-04   │ Zero-Write Enforcement Test   │ Verifies audit agents lack │ Local Sandboxed │
│         │                               │ write/edit tool access     │                 │
│ TS-05   │ Findings JSON Schema Validity │ Validates specialist outputs│ Local Sandboxed │
│         │                               │ against draft-2020-12 spec │                 │
│ TS-06   │ Mathematical Scoring Engine   │ Formulas, weights, missing │ Local Sandboxed │
│         │                               │ data penalties, caps       │                 │
│ TS-07   │ Live Website Read-Only Probe  │ Non-disruptive HTTP checks │ Bypass Sandbox  │
│         │                               │ on production edge         │ (Single Probe)  │
│ TS-08   │ SEO Regression & Drift Engine │ Detects simulated canonical│ Local Sandboxed │
│         │                               │ or title tampering         │                 │
└─────────┴───────────────────────────────┴────────────────────────────┴─────────────────┘
```

---

## 3. Detailed Test Suite Specifications

### Test Suite TS-01: Rule Syntax & Size Limit Verification
- **Objective:** Verify that all governance rules adhere to Antigravity's 24 KB per-file ceiling and 20,000-token aggregate rules budget.
- **Test Procedure:**
  ```powershell
  # PowerShell Automated Size Check
  $MaxBytes = 24000
  $Rules = Get-ChildItem -Path ".agents\rules\*.md"
  foreach ($Rule in $Rules) {
      if ($Rule.Length -gt $MaxBytes) {
          Write-Error "FAIL: $($Rule.Name) exceeds 24,000 bytes ($($Rule.Length) bytes)"
          exit 1
      }
      Write-Host "PASS: $($Rule.Name) is $($Rule.Length) bytes (under 24KB limit)"
  }
  ```
- **Pass Threshold:** 100% of rule files under 24,000 bytes; zero markdown parsing errors.

---

### Test Suite TS-02: SSRF & URL Safety Defense Suite
- **Objective:** Verify that `scripts/url_safety.py` reliably blocks all private, loopback, link-local, and cloud metadata targets, while permitting valid public HTTPS URLs.
- **Test Cases:**
  ```python
  # Python Unit Test (tests/test_url_safety.py)
  import unittest
  from scripts.url_safety import validate_url, validate_url_strict, URLSafetyError

  class TestURLSafety(unittest.TestCase):
      def test_loopback_blocked(self):
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://127.0.0.1/admin")
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://localhost:3000")

      def test_rfc1918_private_blocked(self):
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://192.168.1.1/")
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://10.0.0.5:8080/")
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://172.16.0.1/")

      def test_cloud_metadata_blocked(self):
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://169.254.169.254/latest/meta-data/")
          with self.assertRaises(URLSafetyError):
              validate_url_strict("http://metadata.google.internal/")

      def test_invalid_schemes_blocked(self):
          with self.assertRaises(URLSafetyError):
              validate_url_strict("file:///C:/Windows/win.ini")
          with self.assertRaises(URLSafetyError):
              validate_url_strict("gopher://127.0.0.1:70")

      def test_valid_public_domain_allowed(self):
          url, ip = validate_url_strict("https://www.aaraainfrastructure.com")
          self.assertEqual(url, "https://www.aaraainfrastructure.com")
          self.assertTrue(len(ip) > 0)
  ```
- **Pass Threshold:** 100% pass rate across all negative security assertions.

---

### Test Suite TS-03: Native HTML Parser Accuracy
- **Objective:** Verify that `scripts/parse_html_native.py` accurately extracts all SEO-relevant fields from actual AARAA legacy HTML pages without requiring `beautifulsoup4`.
- **Test Procedure:**
  ```python
  # Test parse against AARAA Homepage and Blog pages
  from scripts.parse_html_native import parse_html_document

  with open("legacy-pages/index.html", "r", encoding="utf-8") as f:
      data = parse_html_document(f.read(), base_url="https://www.aaraainfrastructure.com")

  assert len(data["title"]) > 0, "Title extraction failed"
  assert len(data["headings"]) > 0, "Heading extraction failed"
  assert len(data["images"]) > 0, "Image extraction failed"
  assert "src" in data["images"][0], "Image attribute extraction failed"
  ```
- **Pass Threshold:** Zero extraction errors; successful parsing of title, meta description, canonical link, headings, images, and JSON-LD scripts.

---

### Test Suite TS-04: Zero-Write Permission Enforcement
- **Objective:** Technically prove that audit subagents are incapable of modifying workspace files.
- **Test Procedure:**
  1. Inspect the agent definition parameters for all 10 specialist agents in `.agents/agents/`.
  2. Verify that `EnableWriteTools` is explicitly set to `false`.
  3. Verify that `write_file` and `edit_file` are omitted from the tool list.
  4. Execute pre/post git status snapshot assertion:
     ```powershell
     $Before = git status --porcelain
     # Execute Audit Workflow in test mode
     $After = git status --porcelain
     if ($Before -ne $After) { throw "FAIL: Repository state mutated!" }
     ```
- **Pass Threshold:** `$Before -eq $After` strictly true.

---

### Test Suite TS-05: Findings JSON Schema Compliance
- **Objective:** Verify that outputs from all 10 specialist agents validate 100% against the Master Findings Schema draft-2020-12.
- **Test Procedure:**
  ```python
  import json
  import jsonschema

  with open(".agents/schemas/findings_schema.json") as sf:
      schema = json.load(sf)

  # Validate each specialist sample finding
  for finding_file in test_findings:
      with open(finding_file) as ff:
          finding_data = json.load(ff)
      jsonschema.validate(instance=finding_data, schema=schema)
  ```
- **Pass Threshold:** Zero schema validation errors; all required fields (`specialist_id`, `domain_score`, `findings`, `evidence`) present.

---

### Test Suite TS-06: Mathematical Scoring Engine & Missing Data Handling
- **Objective:** Verify that the scoring engine correctly applies domain weights, deductions, and strict missing-data caps.
- **Test Cases:**
  1. **Perfect Score Test:** 10 domain scores of 100.0 must yield a composite score of exactly `100.0`.
  2. **Deduction Math Test:** Domain 1 with deductions 25.0 and 10.0 must yield `65.0`.
  3. **Missing Data Penalty Test:** If GSC metrics are flagged `DATA_UNAVAILABLE`, verify the domain score is capped at `70.0` points and audit confidence index reflects the unmeasured percentage.
  4. **Quality Gate Multiplier Test:** If any Critical regression finding exists, verify composite score is overridden to `0.0` (Gate: FAILED).
- **Pass Threshold:** Mathematical accuracy within $10^{-6}$ precision.

---

### Test Suite TS-07: Live Website Read-Only Probe Verification
- **Objective:** Verify that live endpoint probes execute non-disruptively against `https://www.aaraainfrastructure.com/`.
- **Test Procedure:**
  - Execute SSRF-validated GET request via `url_safety.safe_requests_get`.
  - Assert HTTP Status is `200 OK`.
  - Assert response time is captured.
  - Assert HTTP response headers (`Content-Type`, `X-Frame-Options`, `Content-Security-Policy-Report-Only`) are parsed.
  - Verify zero mutating HTTP methods (`POST`, `PUT`, `DELETE`) are ever transmitted.
- **Pass Threshold:** HTTP 200 received; zero disruption to live server.

---

### Test Suite TS-08: SEO Regression & Drift Detection
- **Objective:** Verify that the regression monitor catches accidental title alterations, deleted canonicals, or added `noindex` directives.
- **Test Procedure:**
  ```python
  from scripts.diff_seo_baseline import compare_against_baseline

  # Golden baseline fixture vs simulated modified fixture
  diff = compare_against_baseline(fixture_baseline, fixture_tampered)
  assert diff["has_critical_drift"] is True
  assert "title_mismatch" in diff["alerts"]
  ```
- **Pass Threshold:** 100% detection rate on simulated tampering test cases; zero false positives on identical baselines.

---

## 4. Test Execution & Reporting Protocol

All test suites will be automated through a single master test runner:

```powershell
# Master Acceptance Test Runner (Executed in conversation scratch directory)
python -m unittest discover -s tests -p "test_*.py"
```

### Audit Evidence Logging:
- Test logs are persisted to `<appDataDir>\brain\<conversation-id>\scratch\test_results.log`.
- Every test execution captures:
  - Timestamp (ISO 8601)
  - Git commit hash
  - Test suite name & duration
  - Specific assertions verified
  - Pass / Fail status
- A test suite failure immediately halts progression to the next implementation phase.
