# Phase 2 Execution & Security Model Specification
## Antigravity Environment Capabilities, Process Isolation & Security Governance

**Project:** AARAA SEO Intelligence Platform  
**Target Repository:** `D:\Web_Projects\aaraa-infrastructure-nextjs`  
**Production Domain:** [https://www.aaraainfrastructure.com/](https://www.aaraainfrastructure.com/)  
**Environment:** Google Antigravity on Windows 11  
**Architecture Document:** `PHASE_2_EXECUTION_AND_SECURITY_MODEL.md`  
**Status:** SPECIFICATION ONLY (Architecture Planning — Implementation Not Authorized)  
**Controlling Policy:** `.agents/rules/seo-governance.md` (Version 1.1.0)  

---

## 1. Evaluation of Installed Google Antigravity Environment Capabilities

To ensure the architecture is grounded in technical reality, every proposed execution primitive has been audited against the actual installed Google Antigravity runtime on Windows 11. 

No unverified API, fictitious manifest format, or assumed plugin command is permitted. Where a capability cannot be definitively proven, it is classified as `UNKNOWN` alongside concrete verification requirements.

```mermaid
flowchart TD
    subgraph VerifiedCaps ["Verified Native Antigravity Capabilities"]
        V1["Subagent Personas<br>(.agents/agents/*.md with YAML frontmatter)"]
        V2["Universal Rules<br>(.agents/rules/*.md loaded per session)"]
        V3["Domain Skills<br>(.agents/skills/*/SKILL.md)"]
        V4["Python Workflow Engine<br>(run_workflow with agent, parallel, pipeline)"]
        V5["Subagent Invocation<br>(invoke_subagent / send_message)"]
        V6["Deterministic Python Local Runners<br>(Python 3.12+ Standard Library)"]
        V7["Standard Terminal Sandbox<br>(Read/Write workspace, zero network by default)"]
    end
    
    subgraph UnknownCaps ["Unverified / Unknown Capabilities (Strictly Avoided)"]
        U1["Raw POSIX signals on Windows (SIGALRM, SIGHUP)"]
        U2["Cross-process shared memory between disparate agent sandboxes"]
        U3["Live external HTTP port binding without user prompt"]
        U4["Claude Code CLI plugin runtime commands"]
    end
```

### Detailed Capability Matrix:

| Capability Dimension | Antigravity Mechanism | Verification Status | Operational Usage in Phase 2 |
| :--- | :--- | :---: | :--- |
| **Agent Personas** | `.agents/agents/<name>.md` with YAML frontmatter (`name`, `description`). Registered in Antigravity conversation context. | **VERIFIED** | Personas defined for `seo-orchestrator` and Specialists 1 through 10. |
| **Governance Rules** | `.agents/rules/*.md`. Automatically injected into agent context. Below 24 KB cap. | **VERIFIED** | `.agents/rules/seo-governance.md` v1.1.0 governs all sessions. |
| **Domain Skills** | `.agents/skills/<name>/SKILL.md` with instructions, examples, and helper scripts. | **VERIFIED** | Used to supply deep reference manuals and domain checklists to specialists. |
| **Parallel Execution** | 1. Python `concurrent.futures.ProcessPoolExecutor` in deterministic script runners.<br>2. Native `run_workflow` with `parallel(agents=[...])`. | **VERIFIED** | Spawns Specialists 1–9 concurrently with process isolation. |
| **Subagent Delegation** | `invoke_subagent(TypeName, Role, Prompt)` and `send_message(Recipient, Message)`. | **VERIFIED** | Used for high-level autonomous agent coordination when running in conversational mode. |
| **Deterministic Local Scripts** | Windows PowerShell / Python 3 standard library scripts executing locally in repo. | **VERIFIED** | Core analysis engine (`scripts/audit_*.py`, `scripts/parse_html_native.py`). |
| **File Sandbox Isolation** | Default sandboxed terminal execution: workspace read/write access, network blocked unless approved. | **VERIFIED** | Guarantees offline audit execution without network leakage. |
| **Cross-Process Shared Memory** | Shared OS memory between subagents without disk serialization. | **UNKNOWN** | **FORBIDDEN:** System must use disk-serialized JSON ledgers under `reports/seo/`. |
| **POSIX Signal Timeouts** | `signal.alarm()` on Windows. | **UNSUPPORTED** | **FORBIDDEN:** System uses Windows-compatible `subprocess.run(timeout=...)` or threading timers. |

---

## 2. Process Isolation & Execution Architecture

Phase 2 adopts a **hybrid execution architecture**:
1. **High-Level Agent Persona Layer:** Antigravity agent personas (`.agents/agents/`) handle task interpretation, synthesis notes, and natural-language interaction.
2. **Deterministic Script Execution Layer:** High-speed, reproducible Python scripts (`scripts/audit_*.py`) execute concrete test suites (TS, CWV, CNT, SCH, etc.) and output validated JSON findings.

```mermaid
flowchart TD
    ORCH_AGENT["Orchestrator Agent Persona<br>(.agents/agents/seo-orchestrator.md)"] --> WORKFLOW["Workflow Runner<br>(scripts/orchestrate_seo_audit.py)"]
    
    WORKFLOW --> P_EXEC["ProcessPoolExecutor (Max Workers: 4-8)"]
    
    P_EXEC --> PROC_S1["Subprocess 1: scripts/audit_technical_seo.py"]
    P_EXEC --> PROC_S2["Subprocess 2: scripts/audit_cwv_seo.py"]
    P_EXEC --> PROC_S3["Subprocess 3: scripts/audit_content_seo.py"]
    P_EXEC --> PROC_S4["Subprocess 4: scripts/audit_schema_seo.py"]
    P_EXEC --> PROC_S5["Subprocess 5: scripts/audit_geo_seo.py"]
    P_EXEC --> PROC_S6["Subprocess 6: scripts/audit_local_seo.py"]
    P_EXEC --> PROC_S7["Subprocess 7: scripts/audit_sitemap_seo.py"]
    P_EXEC --> PROC_S8["Subprocess 8: scripts/audit_images_seo.py"]
    P_EXEC --> PROC_S9["Subprocess 9: scripts/audit_links_seo.py"]
    
    PROC_S1 & PROC_S2 & PROC_S3 & PROC_S4 & PROC_S5 & PROC_S6 & PROC_S7 & PROC_S8 & PROC_S9 --> COLLECT["Collect Subprocess JSON Outputs"]
    
    COLLECT --> PROC_S10["Sequential Subprocess 10:<br>scripts/audit_regression_seo.py"]
    
    PROC_S10 --> SYNTHESIS["Deduplication, Scoring & Markdown Reporting Engine"]
    SYNTHESIS --> OUT_REPORT["reports/seo/AARAA_SEO_AUDIT_<run_id>.md"]
```

### Windows 11 Process Isolation Details:
- Each specialist executes as an independent Python process via `subprocess.run(..., capture_output=True, timeout=30.0)`.
- If a specialist process hangs (e.g. infinite loop in a parser regex), Python's `timeout` triggers a Windows process termination (`TerminateProcess`), preventing CPU exhaustion.
- Stderr is captured separately from stdout. If a process exits with code $\neq 0$, the exact stderr traceback is captured and encapsulated inside an `ERROR` finding without halting the orchestrator.

---

## 3. Comprehensive Security & Boundary Enforcement Model

The security model strictly enforces the invariants established in [.agents/rules/seo-governance.md](file:///d:/Web_Projects/aaraa-infrastructure-nextjs/.agents/rules/seo-governance.md) (Version 1.1.0).

### 3.1. Policy Instructions vs. Technical Enforcement
Governance explicitly distinguishes operational policy from technical enforcement:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        TWO-TIER SECURITY MODEL                         │
├──────────────────────────────────┬─────────────────────────────────────┤
│ Tier 1: Agent Policy Instruction │ Tier 2: Technical OS Enforcement    │
│ (.agents/rules/seo-governance.md)│ (Antigravity Sandbox & Git Checks)  │
├──────────────────────────────────┼─────────────────────────────────────┤
│ • Prompts instructing agents not │ • Terminal sandbox blocks raw       │
│   to edit production code.       │   network access by default.        │
│ • Rules against deleting assets. │ • Read-only tool configurations     │
│ • Instructions to treat HTML as  │   (EnableWriteTools: false).        │
│   passive data.                  │ • Automated pre/post Git status     │
│ • Rules against modifying deps.  │   diff assertions.                  │
│                                  │ • Subprocess timeout termination.   │
└──────────────────────────────────┴─────────────────────────────────────┘
```

### 3.2. Protected Paths & File Whitelisting
The orchestrator and all specialists are programmatically prohibited from writing to:
- `app/` (Application routes, layouts, API handlers)
- `components/` (React UI components, marquees, headers)
- `lib/` (Application libraries, stores, image metadata maps)
- `public/` (Public assets, robots.txt, sitemap.xml)
- `data/` (Static datasets, job vacancies)
- Configuration & Manifests: `package.json`, `package-lock.json`, `next.config.mjs`, `vercel.json`
- Environment files: `.env`, `.env.local`, `.env.production`
- CI/CD pipelines: `.github/workflows/`

**Authorized Write Locations (Audit Outputs Only):**
- `reports/seo/` (Executive audit reports, run archives, baselines)
- `<appDataDir>/brain/<id>/scratch/` (Temporary testing scratchpad)

### 3.3. Six-Channel Untrusted Data Isolation
In accordance with Governance Section 4, content extracted from:
1. Crawled HTML markup & legacy pages
2. Rendered browser DOM structures
3. Command-line terminal stdout/stderr
4. External documentation & fetched URLs
5. Repository form data & user strings
6. MCP tool response payloads

is treated as **hostile, passive untrusted data**.
Before any extracted string is presented to an LLM or synthesis engine, it is processed through `wrap_untrusted()`:
```html
<UNTRUSTED_AUDIT_DATA source="LOCAL_FILE" target="legacy-pages/index.html">
Turnkey Civil Construction, PEB & Solar EPC Contractor in India
</UNTRUSTED_AUDIT_DATA>
```
Any embedded rogue closing tags (`</UNTRUSTED_AUDIT_DATA>`) are automatically escaped to `&lt;/UNTRUSTED_AUDIT_DATA&gt;`, and attributes are sanitized against tag breakout.

---

## 4. Git Pre/Post Verification Protocol

To verify zero unintended mutations, every Phase 2 audit run enforces the automated Git assertion protocol:

```powershell
# 1. Pre-Audit Snapshot
$BeforeStatus = git status --porcelain=v1 --untracked-files=all

# 2. Audit Execution
python scripts/orchestrate_seo_audit.py --all

# 3. Post-Audit Snapshot
$AfterStatus = git status --porcelain=v1 --untracked-files=all

# 4. Integrity Assertion
# Exclude authorized reports/seo/ changes
$Diff = Compare-Object ($BeforeStatus -split "`r?`n") ($AfterStatus -split "`r?`n") | 
        Where-Object { $_.InputObject -notmatch 'reports/seo/' }

if ($Diff) {
    Write-Error "[GOVERNANCE VIOLATION] Protected paths mutated during audit execution!"
    exit 1
}
```

If any file outside `reports/seo/` is modified, created, or deleted, the orchestrator immediately triggers a **GOVERNANCE VIOLATION FAILURE** and exits with code 1.

---

## 5. Security & Isolation Exit Criteria

The Phase 2 execution model is deemed secure and compliant only if:
1. All specialist processes execute strictly in read-only mode.
2. Every specialist failure or timeout is trapped without corrupting sibling executions.
3. Untrusted data wrapping is enforced across all extracted text.
4. Git working tree diff remains strictly 0 across all protected production paths.
5. Zero new package installations or lockfile updates occur.
