# Security, Sandbox, and Dependency Review

**Target System:** AARAA Infrastructure Next.js Platform (`https://www.aaraainfrastructure.com/`)  
**Evaluation:** Integration of Claude SEO capabilities into Google Antigravity  
**Author:** Senior SEO Systems Architect  
**Date:** November 25, 2026  
**Status:** READ-ONLY Security Assessment  

---

## 1. Executive Security Summary

Integrating an automated, multi-agent SEO auditing framework into a commercial production repository requires rigorous controls over network access, execution sandboxing, external dependencies, credential storage, and prompt injection risks.

This review evaluates the security posture of `AgriciDaniel/claude-seo`, the execution constraints of Google Antigravity's **Terminal Sandbox**, and the specific security architecture of **AARAA Infrastructure** (including its strict Content Security Policy, headers, and zero-write governance).

**Key Findings:**
1. **Network Safety:** Claude SEO's `scripts/url_safety.py` provides state-of-the-art SSRF and DNS-rebinding protection. It is safe for Antigravity adoption when network calls are required.
2. **Sandbox Alignment:** Local static analysis (auditing Next.js code, metadata maps, sitemaps, and redirects) can run entirely in **Standard Sandbox Mode (BypassSandbox: false)** with zero network exposure. Live domain probes run as single isolated calls.
3. **Dependency Constraints:** Host Python 3.13.14 lacks `beautifulsoup4`. To prevent installation of unverified external packages, a lightweight, zero-dependency HTML parser using standard library `html.parser` is recommended.
4. **Credential Security:** Google Search Console (GSC) and PageSpeed API integrations must use external environment variables or user-level credential stores—never committing keys or service account tokens to the git repository.
5. **Zero Production Risk:** Auditing subagents operate strictly in read-only mode, with no write tools granted for production source files.

---

## 2. Threat Modeling & Attack Surface Analysis

| Threat Vector | Description | Severity | Mitigation in Antigravity Architecture |
| :--- | :--- | :---: | :--- |
| **Server-Side Request Forgery (SSRF)** | Crawl scripts tricked into requesting internal LAN services, localhost, or router interfaces. | **High** | Enforce `url_safety.py` validation. Reject all non-routable IPs (RFC 1918, RFC 5735, RFC 3927) and cloud metadata addresses (`169.254.169.254`). |
| **DNS Rebinding Attack** | Malicious DNS server returning a valid public IP initially, then swapping to `127.0.0.1` upon connection. | **High** | Pre-resolve DNS with `socket.getaddrinfo`, validate every returned A/AAAA record, and pin connection socket to validated IP. |
| **Sandbox Boundary Escape** | Arbitrary shell script execution attempting to modify files outside workspace or escape sandbox. | **High** | Run execution inside Antigravity Standard Sandbox Mode (no elevated permissions, no host filesystem access). |
| **Indirect Prompt Injection** | Malicious text injected into crawled external web pages designed to hijack agent instructions. | **Medium** | Treat all fetched HTML content as untrusted input. Parse structured data via deterministic extractors before passing to LLM context. |
| **Credential / Secret Leakage** | Hardcoding Google API keys, OAuth tokens, or Search Console service account JSON files into git. | **High** | Enforce `.gitignore` exclusion. Use `google_auth.py` with environment variables or external user-held files (`~/.config/gsc/`). |
| **Accidental Production Code Tampering** | Audit agent altering Next.js code, overwriting canonicals, or deleting sitemap entries. | **Critical** | Read-Only agent mandate. No write tools (`edit_file`, `write_file`) granted to auditing subagents during audit execution. |

---

## 3. Network Safety & SSRF Defense Layer

The repository contains `scripts/url_safety.py`, which implements a defense-in-depth approach against SSRF and DNS rebinding:

```
User-Supplied URL (e.g. https://www.aaraainfrastructure.com)
                          │
                          ▼
            [ validate_url_strict(url) ]
                          │
         ┌────────────────┴────────────────┐
         ▼                                 ▼
   Scheme Check                     DNS Pre-Resolution
 (Only http/https allowed)       (socket.getaddrinfo)
         │                                 │
         ▼                                 ▼
Rejects: file://, ftp://,          Evaluate Resolved IPs
data:, gopher://, etc.            against is_safe_ip(ip)
                                           │
         ┌─────────────────────────────────┴──────────────────────────────┐
         ▼                                                                ▼
    [ BLOCKED ]                                                      [ ALLOWED ]
- Loopback (127.0.0.0/8, ::1)                                   Public Routable IPv4/IPv6
- Private RFC 1918 (10/8, 172.16/12, 192.168/16)                          │
- Link-Local RFC 3927 (169.254.0.0/16, fe80::/10)                         ▼
- Cloud Metadata (169.254.169.254, metadata.google.internal)     Pinned Socket Connection
- Multicast & Reserved (224/4, 240/4)                            (safe_requests_get / session)
```

### Key Security Safeguards:
1. **Canonical Host Header Preservation**: The HTTP `Host` header and TLS Server Name Indication (SNI) retain the original domain name, preventing virtual host confusion, while the underlying socket connects strictly to the pre-verified IP.
2. **Redirect Validation**: Every step in a redirect chain (`301`, `302`, `307`, `308`) is intercepted and re-validated through `validate_url_strict()` before following.
3. **No External Proxy Bypasses**: The module does not attempt to bypass proxies or disable certificate verification (`verify=True` is strictly enforced).

---

## 4. Antigravity Terminal Sandbox Alignment

Google Antigravity enforces strict isolation rules for command execution:

### 4.1. Standard Sandbox Mode (BypassSandbox: false)
- **Environment:** Full read/write within workspace (`d:\Web_Projects\aaraa-infrastructure-nextjs\`) and artifact directory. No network access. No access to host files outside workspace.
- **Audit Usage:** **100% of static codebase audits run here.**
  - Reading `app/layout.js`, `app/[[...slug]]/page.js`, and `next.config.mjs`.
  - Checking `public/sitemap.xml` and `public/robots.txt`.
  - Inspecting `lib/image-metadata-map.json` and legacy HTML templates.
  - Comparing SEO diffs against stored baselines.
  - **Advantage:** Maximum execution speed, zero prompt interruptions for user approval, and zero risk of network exfiltration.

### 4.2. Bypass Sandbox Mode (BypassSandbox: true)
- **Environment:** Allows outbound network access. Requires explicit user approval for each command shape.
- **Audit Usage:** Limited strictly to:
  - Fetching the live production domain (`https://www.aaraainfrastructure.com`) to verify real HTTP response headers and edge CDN caching.
  - Authenticating with Google Search Console or PageSpeed Insights APIs (if requested by user).
- **Rule:** Never chain preparation steps or local parsing with network commands. Only the single command requiring network runs outside the sandbox.

---

## 5. Dependency & Runtime Evaluation

### 5.1. Host Python Environment Analysis
- **Python Version:** `Python 3.13.14` (Fully supported by Claude SEO scripts, which target 3.11 - 3.14).
- **Installed Packages Available:**
  - `requests` (2.34.2) — Available for HTTP fetching.
  - `urllib3` (2.7.0) — Available for low-level connection pooling.
  - `cryptography` (50.0.0) — Available for cryptographic checks.
  - `pillow` (11.3.0) — Available for image dimension/format inspection.
  - `pydantic` (2.10.6) — Available for schema validation.
  - `mcp` (1.10.1) — Available for MCP server communication.
- **Missing Packages Identified:**
  - `beautifulsoup4` (`bs4`) — **Not installed.**
  - `lxml` — **Not installed.**
  - `playwright` / `patchright` — **Not installed.**
  - `weasyprint` — **Not installed.**

### 5.2. Mitigation Strategy for Missing Dependencies
Rather than executing unverified `pip install` commands on the host machine:
1. **Native Standard-Library Fallback**: Implement `scripts/parse_html_native.py` using Python's built-in `html.parser`. The Python `HTMLParser` standard library is capable of extracting `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<meta name="robots">`, `<h1>`-`<h6>`, `<img>` attributes (`src`, `alt`, `width`, `height`, `loading`, `fetchpriority`), and `<script type="application/ld+json">` without any external packages.
2. **Node.js Sub-Runner**: Since Node.js is already running Next.js in the workspace, lightweight Node.js scripts can also be used to evaluate DOM structures if needed.
3. **Zero Host Pollution**: No global pip packages are modified or installed without explicit user authorization.

---

## 6. Credential & Secret Governance

| Service | Credential Type | Storage Rule | Access Scope |
| :--- | :--- | :--- | :--- |
| **Google Search Console** | Service Account JSON / OAuth Client | Store in `.env.local` (git-ignored) or pass via CLI flag. Never commit to repo. | Read-only access to Search Analytics and URL Inspection. |
| **Google PageSpeed Insights** | API Key | Store in `.env.local` or AGY global config. | Read-only querying of CrUX field data and synthetic audits. |
| **DataForSEO (Optional)** | API Login & Password | Store in MCP server environment configuration. | Read-only SERP and backlink querying. |
| **Production Server SSH / Cloud** | Deploy Keys | **Strictly Forbidden from Audit System.** | Audit agents have zero deployment access. |

---

## 7. Content Security Policy (CSP) & Security Header Compatibility

AARAA Infrastructure implements strict production security headers in `next.config.mjs`:
- `X-Frame-Options: SAMEORIGIN` (prevents clickjacking)
- `X-Content-Type-Options: nosniff` (prevents MIME confusion)
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy-Report-Only` (safeguards external analytics scripts while reporting violations)

**Compatibility Finding:**  
The Antigravity SEO auditing system runs externally to the client browser and Next.js request lifecycle. It does not inject inline scripts, frames, or unapproved domains into the production CSP. All audit artifacts are generated in local markdown/JSON formats and do not alter production header outputs.

---

## 8. Final Security Verdict

The proposed Antigravity-native SEO auditing system for AARAA Infrastructure adheres to the highest security, sandboxing, and non-interference standards:
- **SSRF Immunity:** Guaranteed via `url_safety.py`.
- **Sandbox Boundary Preservation:** 100% of static codebase audits execute in Standard Sandbox Mode.
- **Zero Package Pollution:** Fallback native HTML parser removes external pip install dependencies.
- **Production Asset Safety:** Zero-write governance guarantees that existing Next.js routes, metadata, canonical URLs, sitemaps, and robots.txt remain completely untouched.
