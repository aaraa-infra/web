# Antigravity (AGY) Compatibility Matrix & Delta Analysis

**Subject:** Architectural and Capability Mapping between Claude SEO and Google Antigravity  
**Target Platform:** AARAA Infrastructure Next.js Platform (`https://www.aaraainfrastructure.com/`)  
**Evaluator:** Senior SEO Systems Architect  
**Date:** November 25, 2026  
**Status:** Architectural Verification & Compatibility Mapping  

---

## 1. Platform Comparison: Claude Code vs. Google Antigravity

| Architectural Dimension | Claude Code Framework | Google Antigravity (AGY 2.0 / CLI) | AGY Adaptation Strategy |
| :--- | :--- | :--- | :--- |
| **Command Model** | Proprietary plugin slash commands (`/seo audit`, `/seo technical`, etc.) | System slash commands only (`/goal`, `/plan`, etc.); skills activated via natural language intent and progressive disclosure. | **Skill Intent Triggers**: Map all commands to skill frontmatter trigger phrases and declarative keywords. |
| **Skill Loading** | Automatic directory loading from `~/.claude/skills/` | Progressive disclosure from `.agents/skills/<name>/SKILL.md` (only metadata injected until invoked). | **Structure as `.agents/skills/`**: Format each sub-skill with standard YAML frontmatter and `references/` subfolders. |
| **Subagent Execution** | Claude `Task` tool spawning subagents with prompt-based handoff | `invoke_subagent` / `define_subagent` native tool calls, or Python orchestration via `run_workflow`. | **Dynamic Workflows**: Orchestrate parallel audit subagents using `run_workflow` primitives (`agent`, `parallel`, `pipeline`). |
| **Model Assignment** | Anthropic Claude 3.5 Sonnet / Claude 3.5 Opus | Gemini 3.8 / Pro / Flash / Flash-Lite (`model: inherit`, `pro`, `flash`, `flash_lite`) | **Gemini Tiering**: Map Opus synthesis to `Gemini Pro`, Sonnet technical audits to `Gemini Pro/Flash`, and crawl tasks to `Flash-Lite`. |
| **Rules Architecture** | `CLAUDE.md` in repository root | Hierarchical `AGENTS.md`, `GEMINI.md`, and `.agents/rules/*.md` (24KB / 20k token limits). | **Rule Decomposition**: Place high-priority SEO safety and architecture rules in `AGENTS.md` and `.agents/rules/`. |
| **Terminal Sandbox** | Unrestricted local shell or terminal | Standard Sandbox Mode (isolated filesystem & no network by default) vs. Bypass Sandbox Mode. | **Read-Only Local Audits**: Inspect local files sandboxed; use Bypass Sandbox or native tools strictly when probing live endpoints. |
| **MCP Integration** | `.mcp.json` or plugin-declared MCP servers | Native MCP integration via `call_mcp_tool`, `list_resources`, `mcp_config.json`. | **AGY Native MCP**: Connect external SEO tools (DataForSEO, Chrome DevTools, Lighthouse) through AGY MCP servers. |

---

## 2. Feature-by-Feature Compatibility Matrix

### 2.1. Core Orchestration & Commands

| Capability / Command | Claude SEO Implementation | AGY Support Status | AGY Native Equivalent / Bridge |
| :--- | :--- | :--- | :--- |
| `/seo audit <url>` | Spawns 7-15 subagents in parallel | **Compatible (Adapted)** | Dynamic AGY workflow (`run_workflow`) using `parallel([auditors], fn)` |
| `/seo page <url>` | Deep single-page analysis | **Compatible (Adapted)** | Skill `seo-page` invoked directly via user prompt |
| `/seo technical <url>` | 9-category technical SEO audit | **Compatible (Native)** | Skill `seo-technical` with references to local code and live URL |
| `/seo content <url>` | QRG E-E-A-T analysis | **Compatible (Native)** | Skill `seo-content` analyzing page text & entity signals |
| `/seo schema <url>` | Schema.org validator & generator | **Compatible (Native)** | Skill `seo-schema` validating JSON-LD in `legacy-page.js` & `careers-seo.js` |
| `/seo geo <url>` | AI search visibility & citation check | **Compatible (Native)** | Skill `seo-geo` analyzing citation readiness and `llms.txt` |
| `/seo local <url>` | Local SEO & GBP analysis | **Compatible (Native)** | Skill `seo-local` evaluating Chennai & South India service areas |
| `/seo images <url>` | Image SEO & CLS audit | **Compatible (Native)** | Skill `seo-images` auditing `lib/image-metadata-map.json` & HTML tags |
| `/seo sitemap <url>` | Sitemap XML validation | **Compatible (Native)** | Skill `seo-sitemap` evaluating `public/sitemap.xml` & `sitemap-jobs.xml` |
| `/seo drift <cmd>` | SEO baseline & regression tracking | **Compatible (Adapted)** | Skill `seo-drift` comparing Git diffs or saved snapshots |
| `/seo backlinks <url>` | External link profile audit | **Compatible (Adapted)** | Skill `seo-backlinks` using Python scripts or web search verification |
| `/seo maps <cmd>` | Geo-grid & GBP intelligence | **Requires MCP** | Requires DataForSEO or Google Maps MCP integration |
| `/seo google <cmd>` | GSC, PageSpeed, CrUX APIs | **Requires Auth** | Requires Google Service Account credentials / Search Console API |

---

## 3. Specialized SEO Domain Compatibility for AARAA Infrastructure

| SEO Domain | AARAA Specific Requirement | Claude SEO Mechanism | AGY Native Realization | Compatibility Rating |
| :--- | :--- | :--- | :--- | :--- |
| **1. Technical SEO** | Next.js 15 App Router routing, canonical URLs, 301 redirects, security headers. | Remote HTTP header & DOM crawl via `fetch_page.py`. | **Hybrid Audit**: Direct static analysis of Next.js source code (`next.config.mjs`, `app/[[...slug]]/page.js`) + live HTTP verification. | **100% Native** |
| **2. Core Web Vitals & Lighthouse** | LCP hero image preload, CLS prevention, INP optimization via deferred analytics. | CrUX API queries + Lighthouse DOM analysis. | **Static + Synthetic**: Check `enrichImages()` in `lib/legacy-page.js` for width/height/fetchpriority + `chrome-devtools-plugin` MCP. | **95% Native** |
| **3. Content & E-E-A-T** | Construction, PEB, EPC, Renewable Energy authority signals, ISO/BOAT credentials. | 10-principle synthesis + QRG content rules. | Direct analysis of project portfolios, case studies, and engineering accreditations using `seo-content`. | **100% Native** |
| **4. Schema & JSON-LD** | `Organization`, `LocalBusiness`, `GeneralContractor`, `JobPosting`, `BreadcrumbList`. | Schema parser & validator via `parse_html.py`. | Native validation of JSON-LD in `layout.js`, `careers-seo.js`, and HTML templates against Schema.org specs. | **100% Native** |
| **5. AI Search / GEO / AEO** | Visibility in ChatGPT, Claude, Perplexity, Gemini; `llms.txt` discovery. | Platform citability scoring and citation density. | Evaluation via `seo-geo` + `llms-txt-checker` to optimize content structure for LLM extractability. | **100% Native** |
| **6. Local & Location SEO** | Chennai headquarters, industrial belts (Sriperumbudur, Gummidipoondi, Oragadam), South India. | GBP audit & NAP consistency scraper. | Audit location pages, check `noindex, follow` safeguard on location directory to prevent thin-content penalties. | **100% Native** |
| **7. Sitemap & Indexing** | Main `sitemap.xml` (417 URLs) + dynamic `sitemap-jobs.xml`, `robots.txt` alignment. | Sitemap scraper & URL status checker. | Scripted parsing of `public/sitemap.xml` and Next.js dynamic sitemap routes to verify 200 OK status codes and no orphaned URLs. | **100% Native** |
| **8. Image SEO** | Watermarked assets, image alt text, dimension attributes, CLS immunity. | Image tag inspection & SERP rank check. | Verification of `lib/image-metadata-map.json`, image fallback error guards in `layout.js`, and hero preloads. | **100% Native** |
| **9. Internal Linking** | Silo architecture between EPC, PEB, Solar, Blog, and Careers. | Link graph analysis via Common Crawl / DOM links. | In-workspace execution of `no-outlinks-audit` and `orphan-pages-internal-linking-opportunities` skills. | **100% Native** |
| **10. SEO Regression Monitoring** | Continuous CI/CD verification that Next.js builds do not break meta/canonicals. | SQLite/JSON baseline diffing in `seo-drift`. | Git pre-commit or post-build hook running automated metadata regression checks against baseline snapshot. | **100% Native** |

---

## 4. Identified Friction Points & Structural Gaps

### 4.1. The Slash Command Gap
- **Friction:** In Claude Code, the user types `/seo audit https://www.aaraainfrastructure.com`. In Google Antigravity, custom plugin slash commands are not user-executable shortcuts in the chat bar unless native to the platform.
- **Solution:** Configure `argument-hint` and comprehensive trigger phrases in `.agents/skills/seo/SKILL.md`. When the user asks "Run an SEO audit on AARAA Infrastructure" or "/seo audit", Antigravity's progressive disclosure mechanism recognizes the intent and loads the skill seamlessly.

### 4.2. Host Python Dependencies (`beautifulsoup4`)
- **Friction:** `scripts/parse_html.py` explicitly requires `beautifulsoup4`. The host Python environment currently throws `ModuleNotFoundError: No module named 'bs4'`.
- **Solution:** 
  1. Provide a lightweight, zero-dependency HTML parser in Python using the built-in `html.parser` library for core tags.
  2. Or create a project-isolated virtual environment if the user approves package installation.
  3. Alternatively, leverage Node.js scripts (since Node.js is already running Next.js) using built-in regex/DOM parsers.

### 4.3. Sandbox Network Isolation
- **Friction:** Antigravity runs commands in Standard Sandbox Mode (isolated filesystem, no network). Outbound HTTP requests from Python scripts require explicit handling.
- **Solution:** 
  1. For repository-internal audits (Next.js code, sitemap files, metadata mapping), keep execution 100% inside the Standard Sandbox (BypassSandbox: false). This guarantees zero network dependencies and maximum speed.
  2. For external verification of live production endpoints (`https://www.aaraainfrastructure.com`), execute single isolated network probes or use AGY's browser subagent.

---

## 5. Summary Scorecard

| Category | Native AGY Compatibility | Effort to Integrate | Risk Level |
| :--- | :---: | :---: | :---: |
| **Skills & Knowledge References** | **100%** | Minimal (Standardize Markdown & Frontmatter) | Zero |
| **Multi-Agent Orchestration** | **95%** | Moderate (Implement dynamic `run_workflow` script) | Low |
| **Local Code & Static Audit** | **100%** | Minimal (Read Next.js files directly in sandbox) | Zero |
| **Live Network Fetching & Crawl** | **85%** | Moderate (Handle sandbox & SSRF safety) | Low |
| **Google Search Console & APIs** | **80%** | Moderate (Configure service account credentials) | Low |
| **Overall Antigravity Readiness** | **92%** | **Ready for Architecture & Staged Rollout** | **Low** |
