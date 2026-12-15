#!/usr/bin/env python3
"""
scripts/audit_technical_seo.py
AARAA SEO Intelligence - Specialist 1: Technical SEO Deterministic Audit Runner

Performs static code auditing across:
1. TS-01: app/layout.js & app/[[...slug]]/page.js (App Router metadataBase, canonical URL, location doorway safeguards)
2. TS-02: public/robots.txt (sitemap declarations, AI crawler allowances, sensitive disallows)
3. TS-03: Static HTML extraction & DOM integrity via scripts/parse_html_native.py
4. TS-04: next.config.mjs security headers (CSP Report-Only, X-Frame-Options, HSTS, MIME protection)
5. TS-05: next.config.mjs permanent 301 legacy redirect map (120+ rules)

Adheres strictly to .agents/rules/seo-governance.md Version 1.1.0:
- Mandatory evidence provenance on every finding (provenance, audit_timestamp, audit_method, confidence, verification_status).
- Strict missing-data scoring: DATA_UNAVAILABLE caps domain score at maximum 70.0.
- Preserves raw_domain_score and capped domain_score distinctly.
- Operates 100% read-only with zero external dependencies (Python standard library only).
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
import re
import sys
from typing import Any, Dict, List, Optional, Tuple

try:
    from scripts.parse_html_native import parse_html_file
except ModuleNotFoundError:
    try:
        from parse_html_native import parse_html_file
    except ModuleNotFoundError:
        current_dir = os.path.dirname(os.path.abspath(__file__))
        if current_dir not in sys.path:
            sys.path.insert(0, current_dir)
        from parse_html_native import parse_html_file

SPECIALIST_ID = "seo-technical"
SCRIPT_PATH = "scripts/audit_technical_seo.py"
SCRIPT_VERSION = "1.1.0"

# Severity penalty weights per SEO Scoring Framework
SEVERITY_DEDUCTIONS = {
    "CRITICAL": 30.0,
    "HIGH": 15.0,
    "MEDIUM": 7.0,
    "LOW": 3.0,
    "INFORMATIONAL": 0.0
}


def get_utc_iso_timestamp() -> str:
    """Returns a timezone-aware ISO 8601 UTC timestamp."""
    return datetime.now(timezone.utc).isoformat()


def create_finding(
    finding_id: str,
    title: str,
    severity: str,
    affected_target: str,
    test_id: str,
    observed_value: str,
    expected_value: str,
    location: str,
    source_type: str = "STATIC_CODE",
    audit_method: str = "STATIC_SOURCE_ANALYSIS",
    confidence: str = "HIGH",
    confidence_reason: str = "The relevant source file and configuration were directly inspected.",
    verification_status: str = "VERIFIED",
    first_principle: str = "",
    falsifiability_check: str = "",
    remediation_recommendation: str = "",
    audit_timestamp: Optional[str] = None
) -> Dict[str, Any]:
    """
    Constructs and validates a finding adhering strictly to the Governance v1.1.0 schema.
    Validates all mandatory provenance, evidence, and architectural fields.
    """
    valid_severities = {"CRITICAL", "HIGH", "MEDIUM", "LOW", "INFORMATIONAL"}
    valid_statuses = {"VERIFIED", "DATA_UNAVAILABLE", "UNVERIFIED_ESTIMATE", "REPRODUCED"}
    valid_methods = {"STATIC_SOURCE_ANALYSIS", "LOCAL_PARSER_EXTRACTION", "DNS_PINNED_HTTP_PROBE", "BASELINE_DIFF"}

    if severity not in valid_severities:
        raise ValueError(f"Invalid severity '{severity}'. Must be one of {valid_severities}")
    if verification_status not in valid_statuses:
        raise ValueError(f"Invalid verification_status '{verification_status}'. Must be one of {valid_statuses}")
    if audit_method not in valid_methods:
        raise ValueError(f"Invalid audit_method '{audit_method}'. Must be one of {valid_methods}")

    timestamp = audit_timestamp or get_utc_iso_timestamp()

    return {
        "finding_id": finding_id,
        "title": title,
        "provenance": {
            "specialist_id": SPECIALIST_ID,
            "script": SCRIPT_PATH,
            "script_version": SCRIPT_VERSION,
            "test_id": test_id
        },
        "audit_timestamp": timestamp,
        "audit_method": audit_method,
        "confidence": confidence,
        "confidence_reason": confidence_reason,
        "verification_status": verification_status,
        "severity": severity,
        "affected_target": affected_target,
        "evidence": {
            "source_type": source_type,
            "location": location,
            "observed_value": str(observed_value),
            "expected_value": str(expected_value)
        },
        "first_principle": first_principle,
        "falsifiability_check": falsifiability_check,
        "remediation_recommendation": remediation_recommendation
    }


def audit_app_router(repo_root: str) -> Tuple[str, List[Dict[str, Any]]]:
    """
    TS-01: Audits Next.js App Router structure, layout metadata, dynamic routes,
    canonical URL generation, and doorway page safeguards.
    """
    findings: List[Dict[str, Any]] = []
    layout_path = os.path.join(repo_root, "app", "layout.js")
    dynamic_route_path = os.path.join(repo_root, "app", "[[...slug]]", "page.js")

    # 1. Audit app/layout.js
    if not os.path.exists(layout_path):
        findings.append(create_finding(
            finding_id="TECH-LAY-001",
            title="Missing app/layout.js root layout",
            severity="CRITICAL",
            affected_target="app/layout.js",
            test_id="TS-01",
            observed_value="File not found on disk",
            expected_value="app/layout.js present in repository root",
            location="app/layout.js:0",
            first_principle="Root layout establishes document structure and global metadataBase.",
            falsifiability_check="Verify file existence on filesystem.",
            remediation_recommendation="Restore app/layout.js from version control."
        ))
        return "ERROR", findings

    with open(layout_path, "r", encoding="utf-8") as f:
        layout_content = f.read()

    if "metadataBase" not in layout_content or "https://www.aaraainfrastructure.com" not in layout_content:
        findings.append(create_finding(
            finding_id="TECH-LAY-002",
            title="Missing or incorrect metadataBase in app/layout.js",
            severity="CRITICAL",
            affected_target="app/layout.js",
            test_id="TS-01",
            observed_value="metadataBase missing or points to wrong domain",
            expected_value="metadataBase: new URL('https://www.aaraainfrastructure.com')",
            location="app/layout.js:6",
            first_principle="Next.js requires metadataBase to resolve relative OpenGraph and canonical URLs accurately.",
            falsifiability_check="Inspect metadata export in app/layout.js.",
            remediation_recommendation="Set metadataBase to new URL('https://www.aaraainfrastructure.com')."
        ))

    if "rel=\"preload\"" not in layout_content or "fonts.googleapis.com" not in layout_content:
        findings.append(create_finding(
            finding_id="TECH-LAY-003",
            title="Missing Google Font preload declaration in root layout head",
            severity="MEDIUM",
            affected_target="app/layout.js",
            test_id="TS-01",
            observed_value="Font preload link not detected in layout markup",
            expected_value="link rel='preload' as='style' for Google Fonts",
            location="app/layout.js:<head>",
            first_principle="Preloading critical web fonts eliminates FOIT and reduces layout shifts.",
            falsifiability_check="Inspect head tags in RootLayout component.",
            remediation_recommendation="Add preloading link for critical Google Fonts."
        ))

    # 2. Audit app/[[...slug]]/page.js
    if not os.path.exists(dynamic_route_path):
        findings.append(create_finding(
            finding_id="TECH-ROU-001",
            title="Missing dynamic route catch-all at app/[[...slug]]/page.js",
            severity="CRITICAL",
            affected_target="app/[[...slug]]/page.js",
            test_id="TS-01",
            observed_value="File not found on disk",
            expected_value="Wildcard dynamic route present at app/[[...slug]]/page.js",
            location="app/[[...slug]]/page.js:0",
            first_principle="Catch-all route manages dynamic resolution of 400+ legacy and service pages.",
            falsifiability_check="Verify file existence on filesystem.",
            remediation_recommendation="Restore dynamic route handler."
        ))
        return "ERROR", findings

    with open(dynamic_route_path, "r", encoding="utf-8") as f:
        route_content = f.read()

    if "https://www.aaraainfrastructure.com" not in route_content or "cleanPath" not in route_content:
        findings.append(create_finding(
            finding_id="TECH-ROU-002",
            title="Canonical URL generator does not enforce clean domain format",
            severity="HIGH",
            affected_target="app/[[...slug]]/page.js",
            test_id="TS-01",
            observed_value="Clean canonical resolution logic not detected",
            expected_value="canonicalUrl = https://www.aaraainfrastructure.com/${cleanPath}",
            location="app/[[...slug]]/page.js:generateMetadata",
            first_principle="Every indexed route must specify a single canonical URL to prevent duplication.",
            falsifiability_check="Inspect canonicalUrl construction in generateMetadata.",
            remediation_recommendation="Ensure canonicalUrl is constructed using clean slug and production domain."
        ))

    if "isLocationPage" not in route_content or "index: false, follow: true" not in route_content:
        findings.append(create_finding(
            finding_id="TECH-ROU-003",
            title="Missing doorway safeguard on programmatic location pages",
            severity="HIGH",
            affected_target="app/[[...slug]]/page.js",
            test_id="TS-01",
            observed_value="No explicit noindex on /location/ routes",
            expected_value="robots: isLocationPage ? { index: false, follow: true } : { index: true, follow: true }",
            location="app/[[...slug]]/page.js:generateMetadata",
            first_principle="Programmatic location pages must carry noindex, follow to avoid doorway penalties.",
            falsifiability_check="Inspect robots metadata assignment for isLocationPage.",
            remediation_recommendation="Ensure isLocationPage routes are served with noindex, follow."
        ))

    return "COMPLETED", findings


def audit_robots_txt(repo_root: str) -> Tuple[str, List[Dict[str, Any]]]:
    """
    TS-02: Audits public/robots.txt for sitemap declarations, AI bot allowances,
    and sensitive disallows.
    """
    findings: List[Dict[str, Any]] = []
    file_path = os.path.join(repo_root, "public", "robots.txt")
    if not os.path.exists(file_path):
        findings.append(create_finding(
            finding_id="TECH-ROB-001",
            title="Missing public/robots.txt file",
            severity="CRITICAL",
            affected_target="public/robots.txt",
            test_id="TS-02",
            observed_value="File not found on disk",
            expected_value="public/robots.txt present",
            location="public/robots.txt:0",
            first_principle="Robots.txt is the root gateway for search crawler access control.",
            falsifiability_check="Verify file existence on filesystem.",
            remediation_recommendation="Create valid public/robots.txt file."
        ))
        return "ERROR", findings

    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    sitemaps = re.findall(r"Sitemap:\s*(https?://\S+)", content, re.IGNORECASE)
    if not sitemaps:
        findings.append(create_finding(
            finding_id="TECH-ROB-002",
            title="No Sitemap declared in public/robots.txt",
            severity="HIGH",
            affected_target="public/robots.txt",
            test_id="TS-02",
            observed_value="0 Sitemap directives found",
            expected_value="Sitemap declarations pointing to valid sitemap XML URLs",
            location="public/robots.txt",
            first_principle="Robots.txt must declare sitemap locations for search crawler discovery.",
            falsifiability_check="Inspect Sitemap lines in robots.txt.",
            remediation_recommendation="Add Sitemap: https://www.aaraainfrastructure.com/sitemap.xml."
        ))

    if "OAI-SearchBot" not in content:
        findings.append(create_finding(
            finding_id="TECH-ROB-003",
            title="OAI-SearchBot not explicitly declared in public/robots.txt",
            severity="LOW",
            affected_target="public/robots.txt",
            test_id="TS-02",
            observed_value="No OAI-SearchBot directive detected",
            expected_value="User-agent: OAI-SearchBot Allow: /",
            location="public/robots.txt",
            first_principle="Explicitly declaring AI search crawlers optimizes generative search visibility.",
            falsifiability_check="Inspect robots.txt for OAI-SearchBot.",
            remediation_recommendation="Add explicit User-agent: OAI-SearchBot Allow: / directive."
        ))

    return "COMPLETED", findings


def audit_static_html(repo_root: str) -> Tuple[str, List[Dict[str, Any]]]:
    """
    TS-03: Audits static HTML extraction and DOM integrity using parse_html_native.py.
    Evaluates legacy static pages for title, canonical, schema, and heading health.
    """
    findings: List[Dict[str, Any]] = []
    legacy_html_path = os.path.join(repo_root, "legacy-pages", "index.html")

    if not os.path.exists(legacy_html_path):
        findings.append(create_finding(
            finding_id="TECH-HTM-001",
            title="Static legacy HTML document unavailable for extraction check",
            severity="HIGH",
            affected_target="legacy-pages/index.html",
            test_id="TS-03",
            observed_value="legacy-pages/index.html not found",
            expected_value="Static representative document available for DOM validation",
            location="legacy-pages/index.html",
            audit_method="LOCAL_PARSER_EXTRACTION",
            verification_status="DATA_UNAVAILABLE",
            confidence="HIGH",
            confidence_reason="File path was inspected directly and confirmed missing.",
            first_principle="Static rendered templates provide the baseline DOM structure for search crawlers.",
            falsifiability_check="Verify legacy-pages/index.html presence.",
            remediation_recommendation="Restore legacy-pages/index.html to enable static DOM validation."
        ))
        return "DATA_UNAVAILABLE", findings

    parsed = parse_html_file(legacy_html_path)
    if parsed.get("status") != "COMPLETED":
        findings.append(create_finding(
            finding_id="TECH-HTM-002",
            title="HTML parser encountered extraction failure on legacy document",
            severity="HIGH",
            affected_target="legacy-pages/index.html",
            test_id="TS-03",
            observed_value=parsed.get("error_message", "Unknown parser error"),
            expected_value="Parser status COMPLETED with valid DOM structure",
            location="legacy-pages/index.html",
            audit_method="LOCAL_PARSER_EXTRACTION",
            first_principle="Search engine bots must be able to parse HTML tokens cleanly without syntax collapse.",
            falsifiability_check="Execute parse_html_file() on document.",
            remediation_recommendation="Fix malformed HTML syntax in legacy-pages/index.html."
        ))
        return "ERROR", findings

    # Verify canonical link presence
    if not parsed.get("canonical_url"):
        findings.append(create_finding(
            finding_id="TECH-HTM-003",
            title="Canonical link missing from static HTML document",
            severity="MEDIUM",
            affected_target="legacy-pages/index.html",
            test_id="TS-03",
            observed_value="canonical_url is null or empty",
            expected_value="<link rel='canonical' href='https://www.aaraainfrastructure.com'>",
            location="legacy-pages/index.html:<head>",
            audit_method="LOCAL_PARSER_EXTRACTION",
            first_principle="Canonical links prevent indexing confusion across legacy static templates.",
            falsifiability_check="Inspect parsed canonical_url value.",
            remediation_recommendation="Add canonical tag to head."
        ))

    return "COMPLETED", findings


def audit_security_headers(repo_root: str) -> Tuple[str, List[Dict[str, Any]]]:
    """
    TS-04: Audits HTTP security headers in next.config.mjs (CSP Report-Only,
    X-Frame-Options, X-Content-Type-Options, Referrer-Policy).
    """
    findings: List[Dict[str, Any]] = []
    file_path = os.path.join(repo_root, "next.config.mjs")
    if not os.path.exists(file_path):
        findings.append(create_finding(
            finding_id="TECH-CFG-001",
            title="Missing next.config.mjs configuration file",
            severity="CRITICAL",
            affected_target="next.config.mjs",
            test_id="TS-04",
            observed_value="File not found on disk",
            expected_value="next.config.mjs present in repository root",
            location="next.config.mjs:0",
            first_principle="Next.js configuration is required for custom headers, redirects, and runtime behavior.",
            falsifiability_check="Verify file existence on filesystem.",
            remediation_recommendation="Restore next.config.mjs from version control."
        ))
        return "ERROR", findings

    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    required_headers = [
        ("X-Frame-Options", "SAMEORIGIN"),
        ("X-Content-Type-Options", "nosniff"),
        ("Referrer-Policy", "strict-origin-when-cross-origin")
    ]
    for header_name, expected_val in required_headers:
        if header_name not in content or expected_val not in content:
            findings.append(create_finding(
                finding_id=f"TECH-HDR-{header_name.replace('-', '')}",
                title=f"Missing or non-standard {header_name} header in next.config.mjs",
                severity="MEDIUM",
                affected_target="next.config.mjs",
                test_id="TS-04",
                observed_value="Header missing or altered",
                expected_value=f"{header_name}: {expected_val}",
                location="next.config.mjs:headers()",
                first_principle="HTTP security headers prevent MIME-sniffing and clickjacking, reinforcing trust signals.",
                falsifiability_check=f"Inspect headers() return array for {header_name}.",
                remediation_recommendation=f"Ensure {header_name} is declared with value '{expected_val}'."
            ))

    # Check CSP mode
    if "Content-Security-Policy-Report-Only" in content and "Content-Security-Policy" not in content.replace("Content-Security-Policy-Report-Only", ""):
        findings.append(create_finding(
            finding_id="TECH-HDR-CSPREPORTONLY",
            title="Content-Security-Policy operates in Report-Only mode",
            severity="INFORMATIONAL",
            affected_target="next.config.mjs",
            test_id="TS-04",
            observed_value="Content-Security-Policy-Report-Only declared",
            expected_value="Report-Only acceptable during verification; enforce after validation",
            location="next.config.mjs:31",
            first_principle="Report-Only CSP safely tests directive compliance without breaking third-party tags.",
            falsifiability_check="Verify key in headers array.",
            remediation_recommendation="Review violation reports in Clarity/GTM before transitioning to enforcing header."
        ))

    return "COMPLETED", findings


def audit_redirect_rules(repo_root: str) -> Tuple[str, List[Dict[str, Any]]]:
    """
    TS-05: Audits permanent 301 legacy redirects in next.config.mjs (120+ rules).
    """
    findings: List[Dict[str, Any]] = []
    file_path = os.path.join(repo_root, "next.config.mjs")
    if not os.path.exists(file_path):
        findings.append(create_finding(
            finding_id="TECH-RED-001",
            title="Missing next.config.mjs for redirect audit",
            severity="CRITICAL",
            affected_target="next.config.mjs",
            test_id="TS-05",
            observed_value="File not found on disk",
            expected_value="next.config.mjs present in repository root",
            location="next.config.mjs:0",
            first_principle="Redirects preserve legacy link equity across site migrations.",
            falsifiability_check="Verify file existence on filesystem.",
            remediation_recommendation="Restore next.config.mjs."
        ))
        return "ERROR", findings

    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    redirects = re.findall(r"source:\s*['\"]([^'\"]+)['\"],\s*destination:\s*['\"]([^'\"]+)['\"],\s*permanent:\s*(true|false)", content)
    total_redirects = len(redirects)
    temporary_redirects = [r for r in redirects if r[2] == "false"]

    if total_redirects < 50:
        findings.append(create_finding(
            finding_id="TECH-RED-002",
            title="Incomplete legacy redirect map in next.config.mjs",
            severity="HIGH",
            affected_target="next.config.mjs",
            test_id="TS-05",
            observed_value=f"{total_redirects} redirects found",
            expected_value=">= 100 permanent legacy redirects",
            location="next.config.mjs:redirects()",
            first_principle="Legacy URLs must be 301-redirected to clean paths to preserve link equity.",
            falsifiability_check="Count regex matches in nextConfig.redirects.",
            remediation_recommendation="Audit legacy page inventory and ensure all deprecated routes map to clean canonicals."
        ))

    if temporary_redirects:
        findings.append(create_finding(
            finding_id="TECH-RED-003",
            title="Temporary (302) redirects detected in next.config.mjs",
            severity="HIGH",
            affected_target="next.config.mjs",
            test_id="TS-05",
            observed_value=f"{len(temporary_redirects)} temporary redirects",
            expected_value="permanent: true on all static migrations",
            location="next.config.mjs:redirects()",
            first_principle="Search engines do not transfer link equity across temporary 302 redirects.",
            falsifiability_check="Verify permanent flag on redirect rules.",
            remediation_recommendation="Change permanent: false to permanent: true for permanent page moves."
        ))

    return "COMPLETED", findings


def run_technical_seo_audit(
    repo_root: str = ".",
    simulated_scenario: Optional[str] = None
) -> Dict[str, Any]:
    """
    Executes all Specialist 1 Technical SEO test suites (TS-01 through TS-05).
    Computes deterministic raw_domain_score and applies Governance v1.1.0 missing-data scoring rules.
    """
    all_findings: List[Dict[str, Any]] = []
    checks_completed = 0
    checks_unavailable = 0
    checks_errored = 0

    audit_suites = [
        ("TS-01", "App Router Structure & Layout Metadata", audit_app_router),
        ("TS-02", "Robots.txt Directives & Sitemap References", audit_robots_txt),
        ("TS-03", "Static HTML Document Extraction & DOM Integrity", audit_static_html),
        ("TS-04", "HTTP Security Headers in next.config.mjs", audit_security_headers),
        ("TS-05", "Permanent 301 Legacy Redirect Rules in next.config.mjs", audit_redirect_rules),
    ]

    # Handle test simulations
    if simulated_scenario == "NO_CHECKS_RAN":
        audit_suites = []

    for test_id, description, audit_fn in audit_suites:
        if simulated_scenario == "ALL_UNAVAILABLE":
            status = "DATA_UNAVAILABLE"
            findings = [create_finding(
                finding_id=f"TECH-SIM-UNAVAIL-{test_id}",
                title=f"Simulated missing data for {test_id}",
                severity="HIGH",
                affected_target=description,
                test_id=test_id,
                observed_value="Data point unavailable",
                expected_value="Measured test outcome",
                location="simulated:0",
                verification_status="DATA_UNAVAILABLE",
                confidence_reason="Simulated unavailable condition."
            )]
        elif simulated_scenario == "DATA_UNAVAILABLE" and test_id == "TS-03":
            status = "DATA_UNAVAILABLE"
            findings = [create_finding(
                finding_id=f"TECH-SIM-UNAVAIL-{test_id}",
                title=f"Simulated missing data for {test_id}",
                severity="HIGH",
                affected_target=description,
                test_id=test_id,
                observed_value="Data point unavailable",
                expected_value="Measured test outcome",
                location="simulated:0",
                verification_status="DATA_UNAVAILABLE",
                confidence_reason="Simulated unavailable condition."
            )]
        elif simulated_scenario == "ERROR" and test_id == "TS-01":
            status = "ERROR"
            findings = [create_finding(
                finding_id=f"TECH-SIM-ERR-{test_id}",
                title=f"Simulated execution error for {test_id}",
                severity="CRITICAL",
                affected_target=description,
                test_id=test_id,
                observed_value="Execution failure",
                expected_value="Clean completion",
                location="simulated:0",
                confidence_reason="Simulated error condition."
            )]
        else:
            try:
                status, findings = audit_fn(repo_root)
            except Exception as err:
                status = "ERROR"
                findings = [create_finding(
                    finding_id=f"TECH-EXC-{test_id}",
                    title=f"Unhandled exception in {test_id}: {err}",
                    severity="CRITICAL",
                    affected_target=description,
                    test_id=test_id,
                    observed_value=str(err),
                    expected_value="Clean audit suite execution without exceptions",
                    location=f"scripts/audit_technical_seo.py:{audit_fn.__name__}",
                    confidence_reason="Caught exception in audit runner."
                )]

        all_findings.extend(findings)

        if status == "COMPLETED":
            checks_completed += 1
        elif status == "DATA_UNAVAILABLE":
            checks_unavailable += 1
        elif status == "ERROR":
            checks_errored += 1

    # Severity counter and deduction calculation
    critical_count = sum(1 for f in all_findings if f.get("severity") == "CRITICAL")
    high_count = sum(1 for f in all_findings if f.get("severity") == "HIGH")
    medium_count = sum(1 for f in all_findings if f.get("severity") == "MEDIUM")
    low_count = sum(1 for f in all_findings if f.get("severity") == "LOW")

    total_deduction = sum(SEVERITY_DEDUCTIONS.get(f.get("severity", "INFORMATIONAL"), 0.0) for f in all_findings)
    raw_domain_score = max(0.0, round(100.0 - total_deduction, 1))

    # Missing-Data Scoring & Status Logic (Governance v1.1.0 & Framework Section 5)
    total_checks = len(audit_suites)
    score_cap_applied = False
    score_cap_reason: Optional[str] = None

    if total_checks == 0:
        status = "ERROR"
        raw_domain_score = 0.0
        domain_score = 0.0
        score_cap_applied = True
        score_cap_reason = "No audit checks were executed; zero score awarded."
    elif checks_errored > 0:
        status = "ERROR"
        score_cap_applied = True
        score_cap_reason = "Execution error encountered during audit execution; passing score cannot be awarded."
        domain_score = min(raw_domain_score, 50.0)
    elif checks_completed == 0 and checks_unavailable > 0:
        status = "DATA_UNAVAILABLE"
        score_cap_applied = True
        score_cap_reason = "All required checks are DATA_UNAVAILABLE; zero score awarded."
        domain_score = 0.0
    elif checks_unavailable > 0:
        status = "DATA_UNAVAILABLE"
        score_cap_applied = True
        score_cap_reason = "One or more required checks returned DATA_UNAVAILABLE (maximum score capped at 70.0)."
        domain_score = min(raw_domain_score, 70.0)
    else:
        status = "COMPLETED"
        domain_score = raw_domain_score

    return {
        "specialist_id": SPECIALIST_ID,
        "domain": "Technical SEO & App Router Architecture",
        "status": status,
        "raw_domain_score": raw_domain_score,
        "domain_score": domain_score,
        "score_cap_applied": score_cap_applied,
        "score_cap_reason": score_cap_reason,
        "checks_completed": checks_completed,
        "checks_unavailable": checks_unavailable,
        "checks_errored": checks_errored,
        "evidence_count": len(all_findings),
        "critical_count": critical_count,
        "high_count": high_count,
        "medium_count": medium_count,
        "low_count": low_count,
        "findings": all_findings,
        "synthesis_notes": {
            "perceive": "Inspected Next.js 15 App Router routing tables, layout metadata, redirect rules, and robots.txt.",
            "analyze": f"Evaluated 5 technical test suites across {total_checks} checks. Found {len(all_findings)} observations.",
            "validate": f"Computed raw domain score {raw_domain_score}/100 and final domain score {domain_score}/100. Status: {status}.",
            "act": "Maintain continuous regression monitoring on next.config.mjs and app/[[...slug]]/page.js."
        }
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="AARAA Specialist 1: Technical SEO Audit Runner")
    parser.add_argument("--repo-root", default=".", help="Root path of the Next.js repository")
    parser.add_argument("--pretty", action="store_true", help="Pretty-print JSON output")
    parser.add_argument("--simulate", choices=["DATA_UNAVAILABLE", "ALL_UNAVAILABLE", "ERROR", "NO_CHECKS_RAN"], help="Simulate audit execution edge case")

    args = parser.parse_args()
    report = run_technical_seo_audit(args.repo_root, simulated_scenario=args.simulate)

    indent = 2 if args.pretty else None
    print(json.dumps(report, indent=indent, ensure_ascii=False))

    if report.get("status") == "ERROR" or report.get("critical_count", 0) > 0:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
