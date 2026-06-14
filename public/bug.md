# Security Vulnerability Audit Report: devux.in


---

## 📊 Executive Summary

This report documents a comprehensive security audit of the devux.in portfolio website. While the project demonstrates high-quality design and modern development practices (Next.js 16, React 19, Tailwind CSS v4), several critical and high-severity security vulnerabilities were identified in the source code and infrastructure configuration.

### Risk Distribution
- **Critical:** 2
- **High:** 4
- **Medium:** 6
- **Low:** 4
- **Info:** 4
- **Total Findings:** 20

---

## 🔴 Critical Severity Findings

### VULN-001: dangerouslySetInnerHTML in Root Layout (XSS Vector)
*   **File:** `src/app/layout.tsx`
*   **Description:** The root layout uses `dangerouslySetInnerHTML` to inject an inline script that checks `sessionStorage`. 
*   **Impact:** Using this pattern is a dangerous practice. If any dynamic or user-controlled data is ever interpolated into this script string, it creates an immediate Cross-Site Scripting (XSS) vulnerability.
*   **Recommendation:** Use the Next.js `<Script>` component with `strategy="beforeInteractive"` instead of raw HTML injection.

### VULN-002: YouTube Iframe Injection — Unsanitized URL Construction
*   **File:** `src/app/work/[slug]/CaseStudyClient.tsx`
*   **Description:** The `VideoCover` component constructs iframe `src` attributes by directly interpolating `videoUrl` from a data file without validation.
*   **Impact:** If the data source is ever moved to a CMS or API where an attacker could influence the `videoUrl`, they could inject arbitrary URLs (including `javascript:` URIs) to perform phishing or bypass SOP.
*   **Recommendation:** Extract only the YouTube ID and construct the URL using a hardcoded base path. Add the `sandbox` attribute to all iframes.

---

## 🟠 High Severity Findings

### VULN-003: Missing Security Headers (CSP, HSTS, X-Frame-Options)
*   **File:** `next.config.ts`
*   **Description:** The application lacks all standard security headers. There is no Content Security Policy (CSP), no HSTS enforcement, and no clickjacking protection.
*   **Impact:** Vulnerability to clickjacking, MITM downgrades, and unrestricted execution of injected scripts.
*   **Recommendation:** Implement `headers` in `next.config.ts` to include CSP, `X-Frame-Options: DENY`, and `Strict-Transport-Security`.

### VULN-004: External Links Missing rel="noopener noreferrer"
*   **File:** `src/components/Navbar.tsx` & `CaseStudyClient.tsx`
*   **Description:** Multiple external links (Resume, Behance, Live Sites) use `target="_blank"` without `rel="noopener noreferrer"`.
*   **Impact:** Vulnerability to **Reverse Tabnabbing**, where a malicious destination page can redirect the original portfolio tab to a phishing site via `window.opener`.
*   **Recommendation:** Ensure all external links include `rel="noopener noreferrer"`.

### VULN-005: Publicly Accessible Resume with PII
*   **File:** `public/Dev_Shrimali_March_2026.pdf`
*   **Description:** The resume is served as a static asset at a predictable URL and contains full Personal Identifiable Information (PII).
*   **Impact:** Trivially harvestable by bots for spam, identity theft, or social engineering.
*   **Recommendation:** Gate the download behind a simple interaction or use a controlled sharing service (e.g., DocSend).

### VULN-006: No HTTPS Enforcement
*   **Description:** The site is accessible via `http://devux.in` without an automatic redirect to HTTPS.
*   **Impact:** Traffic is unencrypted and susceptible to interception and tampering.
*   **Recommendation:** Force HTTPS redirection at the DNS/Vercel configuration level.

---

## 🟡 Medium Severity Findings

| ID | Title | Description |
|:---|:---|:---|
| VULN-007 | Unvalidated Route Params | `[slug]` is used directly in data lookups without format validation (Regex). |
| VULN-008 | Missing Iframe Sandbox | YouTube iframes lack the `sandbox` attribute, allowing too much permission. |
| VULN-009 | Dynamic Script Injection | YouTube API is loaded via `document.createElement` without SRI hashes. |
| VULN-010 | Clickjacking Vulnerability | Site can be framed by any domain due to lack of `frame-ancestors` CSP. |
| VULN-011 | Insecure State Management | `sessionStorage` is used for application logic that can be easily manipulated. |
| VULN-012 | Excessive Iframe Permissions | `allow="clipboard-write"` is granted to iframes unnecessarily. |

---

## 🔵 Low Severity Findings

- **VULN-013: Massive Asset Exposure:** Brand logos in `public/brand-logos/` are ~3.5MB each. This allows for trivial bandwidth exhaustion (DoS) and indicates lack of image optimization.
- **VULN-014: Package Name Mismatch:** `package.json` identifies the project as `"help-of-gc"`. This can lead to **Dependency Confusion** attacks if that name is claimed on npm.
- **VULN-015: suppressHydrationWarning:** Used on the `<html>` tag, which silences warnings that could otherwise indicate DOM tampering.
- **VULN-016: Missing robots.txt/security.txt:** No standardized way for researchers to report vulnerabilities or for crawlers to respect boundaries.

---

## 🛠 Remediation Roadmap

### 1. Immediate Actions (Next 24 Hours)
- Replace `dangerouslySetInnerHTML` in `layout.tsx`.
- Update `next.config.ts` with a strict Content Security Policy.
- Add `rel="noopener noreferrer"` to all links in `Navbar.tsx`.

### 2. Short-Term Fixes (Next 7 Days)
- Optimize all images using Next.js `<Image>` component and compress static assets.
- Add `sandbox` attribute to all `<iframe>` tags.
- Implement Zod validation for dynamic route parameters.

### 3. Long-Term Maintenance
- Implement Subresource Integrity (SRI) for all external scripts.
- Setup a `security.txt` file for responsible disclosure.
- Fix file naming and metadata in `package.json`.
