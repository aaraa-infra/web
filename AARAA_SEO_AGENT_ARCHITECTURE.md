# AARAA SEO Agent System Architecture (Antigravity-Native)

**Target System:** AARAA Infrastructure Next.js Platform (`https://www.aaraainfrastructure.com/`)  
**Architecture Version:** 2.0.0 (Google Antigravity Native)  
**Author:** Senior SEO Systems Architect  
**Date:** November 25, 2026  
**Status:** Architectural Specification & Blueprint  

---

## 1. System Vision & Objectives

The **AARAA Antigravity SEO Agent System** is a unified, multi-agent SEO governance and auditing framework designed specifically for AARAA Infrastructure. It combines the rigorous analytical depth and 10-principle synthesis framework of Claude SEO with the multi-agent orchestration, progressive disclosure, and sandboxed execution capabilities of Google Antigravity.

### Core Objectives:
1. **Preserve Production Integrity**: Operate under a strict zero-write, read-only principle across all Next.js production files, metadata generators, routing tables, and image assets.
2. **Comprehensive Specialist Coverage**: Deliver deep automated auditing across 10 specialized SEO domains (Technical, CWV, E-E-A-T, Schema, GEO/AEO, Local, Sitemaps, Images, Internal Linking, and Regression Monitoring).
3. **Hybrid Code & Live Auditing**: Evaluate both the **source-of-truth implementation** (Next.js 15 App Router code, metadata configs, redirects) and the **live client-facing output** (`https://www.aaraainfrastructure.com`).
4. **Antigravity-Native Modularity**: Structure all capabilities into `.agents/skills/`, `.agents/workflows/`, `.agents/rules/`, and native Gemini subagents.

---

## 2. Antigravity System Architecture Diagram

```mermaid
graph TD
    User["User Request / Intent<br>('Audit AARAA SEO' or '/seo audit')"] --> AGYCore["Google Antigravity Coordinator<br>(Gemini 3.8 / Pro)"]
    
    subgraph Governance ["Governance & Rules Layer (.agents/rules/)"]
        Rules["AGENTS.md & .agents/rules/<br>- SEO Integrity Guardrails<br>- Canonical Preservation Rules<br>- Sandboxed Execution Policies"]
    end
    
    AGYCore --> Governance
    
    subgraph Orchestrator ["Orchestration Engine (.agents/workflows/)"]
        Workflow["Dynamic Workflow: aaraa_seo_audit.py<br>(run_workflow with parallel fan-out)"]
    end
    
    AGYCore --> Workflow
    
    subgraph Specialists ["Specialist Subagents (Gemini Tiered)"]
        A1["1. Technical SEO Agent<br>(Status 200, Canonicals, 301s, CSP)"]
        A2["2. CWV & Performance Agent<br>(LCP, CLS, INP, Fonts, Preloads)"]
        A3["3. Content & E-E-A-T Agent<br>(EPC/Civil Authority, QRG, Thin Content)"]
        A4["4. Schema & JSON-LD Agent<br>(Org, LocalBusiness, JobPosting)"]
        A5["5. AI Search / GEO Agent<br>(LLM Visibility, llms.txt, Citations)"]
        A6["6. Local & Regional SEO Agent<br>(Chennai Hub, Industrial Corridors, NAP)"]
        A7["7. Sitemap & Indexing Agent<br>(sitemap.xml, sitemap-jobs.xml, robots.txt)"]
        A8["8. Image SEO Agent<br>(Alt Text, Width/Height, WebP, CLS)"]
        A9["9. Internal Link Agent<br>(Silo Architecture, Dead Ends, Outlinks)"]
        A10["10. SEO Regression Agent<br>(Drift Monitoring, Git Diff Baseline)"]
    end
    
    Workflow --> Specialists
    
    subgraph TargetAudit ["AARAA Infrastructure Target Layers"]
        StaticCode["Static Source Audit<br>- app/[[...slug]]/page.js<br>- app/layout.js<br>- next.config.mjs<br>- lib/image-metadata-map.json<br>- public/sitemap.xml"]
        LiveProd["Live Domain Audit<br>- https://www.aaraainfrastructure.com<br>- Clean URL Verification<br>- Real Server Response Headers"]
    end
    
    Specialists --> TargetAudit
    
    subgraph Synthesis ["Synthesis & Action Plan"]
        Synthesizer["10-Principle Synthesis Engine<br>(PERCEIVE → ANALYZE → VALIDATE → ACT)"]
        Report["Unified SEO Health Score (0-100)<br>+ Prioritized Action Matrix<br>+ Evidence & Falsifiability Log"]
    end
    
    Specialists --> Synthesizer
    Synthesizer --> Report
```

---

## 3. Directory Structure & Component Organization

To natively fit Antigravity's discovery mechanism, the SEO agent capability is organized as follows:

```
aaraa-infrastructure-nextjs/
├── .agents/
│   ├── rules/
│   │   ├── seo-governance.md          # Immutable rules protecting canonicals, sitemaps, metadata
│   │   └── sandbox-safety.md          # SSRF prevention and sandboxed execution boundaries
│   ├── skills/
│   │   ├── seo/                       # Primary entry point & routing skill
│   │   │   ├── SKILL.md               # Progressive disclosure triggers & command router
│   │   │   └── references/            # 10-principle thinking framework & methodology
│   │   ├── seo-technical/             # Specialist technical SEO skill
│   │   ├── seo-content/               # Specialist E-E-A-T & content quality skill
│   │   ├── seo-schema/                # Specialist structured data & JSON-LD skill
│   │   ├── seo-geo/                   # Specialist Generative Engine Optimization skill
│   │   ├── seo-local/                 # Specialist local & service area SEO skill
│   │   ├── seo-images/                # Specialist image SEO & layout shift skill
│   │   ├── seo-sitemap/               # Specialist XML sitemap & indexability skill
│   │   ├── seo-drift/                 # Specialist regression & drift monitoring skill
│   │   ├── no-outlinks-audit/         # Specialist dead-end page discovery skill
│   │   └── orphan-pages-internal-linking-opportunities/ # Specialist interlinking skill
│   └── workflows/
│       ├── aaraa_seo_full_audit.py    # Python dynamic workflow for parallel multi-agent audit
│       └── aaraa_seo_regression.py    # CI/CD metadata & canonical regression checker
├── scripts/                           # Validated Python execution scripts
│   ├── url_safety.py                  # SSRF & DNS-pinning gateway (v2.0 hardened)
│   ├── fetch_page.py                  # DNS-pinned HTTP fetcher
│   └── parse_html.py                  # Safe HTML extractor (with fallback parser)
```

---

## 4. The 10 Specialist SEO Capabilities (AARAA Tailored)

### 4.1. Technical SEO Specialist
- **Mission:** Verify crawlability, indexability, canonical URL hygiene, HTTP status codes, redirect chains, and security headers.
- **AARAA Specifics:**
  - Audit `app/[[...slug]]/page.js` to ensure every dynamic slug cleanly resolves to its single canonical URL with no `.html` extensions.
  - Verify that all 120+ legacy redirect rules in `next.config.mjs` return HTTP 301 Permanent Redirects.
  - Audit `next.config.mjs` security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and CSP Report-Only).

### 4.2. Core Web Vitals and Lighthouse Specialist
- **Mission:** Measure and guarantee visual stability, fast loading, and responsiveness across mobile and desktop.
- **AARAA Specifics:**
  - Audit `enrichImages()` in `lib/legacy-page.js` to verify all hero images receive `fetchpriority="high"` and `loading="eager"`.
  - Ensure all below-the-fold images maintain `loading="lazy"` and `decoding="async"`.
  - Validate that `lib/image-metadata-map.json` injects explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).
  - Inspect the non-blocking deferred analytics architecture in `app/layout.js` (GA4, GTM, FB Pixel, Clarity) to ensure zero INP degradation.

### 4.3. Content and E-E-A-T Specialist
- **Mission:** Evaluate technical depth, trustworthiness, experience, and authority based on Google Search Quality Rater Guidelines (QRG).
- **AARAA Specifics:**
  - Audit EPC, PEB, Renewable Energy, and Civil Engineering content pages for verifiable expertise signals.
  - Verify integration of real credentials: Foundation year (2012 / 14+ years), ISO certifications, BOAT apprenticeship partnership, completed project metrics.
  - Flag keyword stuffing, orphan headings, thin programmatic text, or AI-generated filler.

### 4.4. Schema and JSON-LD Specialist
- **Mission:** Ensure complete, error-free Schema.org structured data to unlock Google Rich Results.
- **AARAA Specifics:**
  - Validate `Organization` and `LocalBusiness` schema for AARAA Infrastructure.
  - Validate rich `JobPosting` schema in `app/careers/` generated by `lib/careers-seo.js`.
  - Validate `BreadcrumbList` schema on multi-tier service and blog pages.
  - Verify that JSON-LD blocks are syntactically valid and contain no broken nested references.

### 4.5. AI Search / GEO / AEO Specialist
- **Mission:** Maximize brand citation visibility across generative AI search engines (ChatGPT, Google AI Overviews, Perplexity, Claude, Gemini).
- **AARAA Specifics:**
  - Audit answer-first formatting: Ensure key questions (e.g. "Who is the leading PEB contractor in Chennai?") are directly answered in the first 60 words of relevant landing pages.
  - Verify `public/robots.txt` explicitly allows `OAI-SearchBot` and other legitimate AI crawlers.
  - Assess potential for `llms.txt` and `llms-full.txt` implementation summarizing company services, core locations, and engineering capabilities.

### 4.6. Local and Location-Based SEO Specialist
- **Mission:** Govern local search visibility, Google Business Profile (GBP) alignment, and multi-location landing page SEO.
- **AARAA Specifics:**
  - Protect local authority in Chennai, Sriperumbudur, Oragadam, Gummidipoondi, Coimbatore, and regional South India projects.
  - Audit the `noindex, follow` safeguard on programmatic location landing pages (`/location/`) in `app/[[...slug]]/page.js` to prevent duplicate/doorway page penalties.
  - Validate Name, Address, Phone (NAP) consistency across the website footer, contact pages, and schema.

### 4.7. Sitemap and Indexing Specialist
- **Mission:** Monitor XML sitemap health, index bloat, crawl budget efficiency, and URL discovery.
- **AARAA Specifics:**
  - Audit `public/sitemap.xml` (417 URLs) to verify that every URL is 200 OK, canonical, non-redirecting, and non-blocked by robots.txt.
  - Audit dynamic `app/sitemap-jobs.xml/route.js` for active career listings.
  - Audit `public/robots.txt` to confirm exclusion of internal utility directories (`/wp-admin/`, `/admin-dashboard`, `/aaraa-forms/`, `/forms/`, `/chat.html`, `/gpt.html`).

### 4.8. Image SEO Specialist
- **Mission:** Guarantee image discoverability in Google Images SERP while preserving fast load times.
- **AARAA Specifics:**
  - Audit image filenames, descriptive alt text attributes, and fallback handling via `ux-frustration-prevention-guard` in `app/layout.js`.
  - Verify watermarked asset handling (`/image-watermarked/`) and resolution mapping in `lib/image-metadata-map.json`.
  - Check that no broken image links exist across project galleries and case studies.

### 4.9. Internal Linking Specialist
- **Mission:** Optimize internal link equity distribution, topical cluster coherence, and eliminate dead ends.
- **AARAA Specifics:**
  - Execute `no-outlinks-audit` across all blog and service pages to ensure zero dead-end pages.
  - Execute `orphan-pages-internal-linking-opportunities` to construct keyword-backed contextual internal links between related EPC, Solar, and PEB pages.
  - Verify breadcrumb hierarchy from homepage → service category → project case study.

### 4.10. SEO Regression Monitoring Specialist
- **Mission:** Continuous drift monitoring across code changes and Next.js builds.
- **AARAA Specifics:**
  - Capture an immutable baseline snapshot of all canonical URLs, page titles, meta descriptions, and robots tags.
  - Provide an automated regression check script (`scripts/post_build_audit.py` or workflow) to verify that no code deployment introduces accidental `noindex` tags, changes canonicals, or alters URL structures.

---

## 5. Subagent Swarm & Workflow Orchestration

Audits are orchestrated via an Antigravity dynamic workflow using Python primitives:

```python
# Conceptual Workflow: aaraa_seo_full_audit.py
async def main():
    phase("1. Initialize Audit Context & Grounding")
    log("Grounding against AARAA Infrastructure Next.js architecture...")
    
    phase("2. Parallel Specialist Fan-Out")
    specialist_tasks = [
        {"role": "Technical SEO Auditor", "scope": "technical"},
        {"role": "Core Web Vitals Auditor", "scope": "cwv"},
        {"role": "Content & E-E-A-T Auditor", "scope": "content"},
        {"role": "Schema & JSON-LD Auditor", "scope": "schema"},
        {"role": "AI Search (GEO) Auditor", "scope": "geo"},
        {"role": "Local SEO Auditor", "scope": "local"},
        {"role": "Sitemap & Indexing Auditor", "scope": "sitemap"},
        {"role": "Image SEO Auditor", "scope": "images"},
        {"role": "Internal Linking Auditor", "scope": "links"},
        {"role": "SEO Regression Auditor", "scope": "drift"}
    ]
    
    # Concurrent execution across all 10 specialist domains
    results = await parallel(specialist_tasks, lambda task: agent(
        prompt=f"Perform read-only audit for {task['scope']} on AARAA Infrastructure.",
        role=task['role'],
        model="pro",
        schema={"type": "object", "properties": {"findings": {"type": "array"}}}
    ))
    
    phase("3. Synthesis & Prioritization")
    # Synthesis walks PERCEIVE -> ANALYZE -> VALIDATE -> ACT
    final_report = await agent(
        prompt=f"Synthesize specialist findings into AARAA SEO Health Score and Action Plan: {results}",
        role="SEO Master Synthesizer",
        model="pro"
    )
    log("AARAA SEO Audit completed successfully.")
```

---

## 6. Immutable Safeguards for Existing AARAA Architecture

To protect production stability, the SEO agent architecture strictly complies with the following boundaries:

1. **Zero-Code Mutation Guarantee**: Auditing subagents operate strictly in read-only mode. No subagent is granted tools or permissions to write to Next.js routes, components, or configuration files during an audit.
2. **Canonical URL Protection**: The canonical URL generator in `app/[[...slug]]/page.js` is declared an immutable system asset. No SEO agent may propose changing the canonical domain, protocol, or clean URL format.
3. **Sitemap & Robots Protection**: `public/sitemap.xml`, `app/sitemap-jobs.xml`, and `public/robots.txt` cannot be modified or overwritten by automated audit routines.
4. **Metadata Preservation**: Dynamic page titles generated via `lib/company-info.js` (e.g. "14+ Years EPC & Civil Construction") and metadata configurations in `app/layout.js` are preserved without regression.
