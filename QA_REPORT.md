# FinalTry Innovations QA Report

**Final recorded status · NOT READY FOR PRODUCTION**

This report keeps the baseline, completed QA phases, detailed evidence, and the [final release assessment](#final-release-assessment) together. Update the relevant phase in this file when recording follow-up QA. Earlier observations describe the version and environment tested at the time.

## QA setup

No numbered audit phase has started. This entry records the QA documentation setup.

| Field | Details |
| --- | --- |
| Phase number | Pending. No audit phase assigned. |
| Issues discovered | No website defects assessed during setup. |
| Issue severity | Not assessed. |
| Changes implemented | Recorded standing QA rules and created this report. |
| Modified files | `QA_INSTRUCTIONS.md`, `QA_REPORT.md` |
| Remaining issues requiring manual review | Website behavior, SEO, and production readiness remain to be assessed in their requested phases. |

| Check | Status | Result |
| --- | --- | --- |
| Documentation scope and report fields | PASS | Both files were checked against the requested rules and reporting fields. |
| Website checks | NOT TESTED | Documentation-only setup. |

## Phase 01 — Project Backup and Baseline Audit

**Scope**  
Read-only source audit, dependency and environment configuration review, Git baseline, local production validation, and backup planning. See [baseline inventory](#baseline-inventory) for the route inventory, Windows commands, and rollback procedure.

| Existing issue | Severity | Follow-up |
| --- | --- | --- |
| `.env` was tracked historically and its deletion is staged | High | Check prior credential exposure and rotate active credentials where needed. No values were inspected. |
| Existing lint command and ESLint configuration are incompatible | Medium | Repair tooling in a scoped phase. |
| Missing test script, mixed lockfiles, and five extraneous installed dependencies | Low | Confirm the supported install and test workflow. |
| Three staged assets are missing from the working tree | Low | Review staged intent before committing. No missing literal asset references were found in the scan. |

**Changes implemented**  
Added baseline documentation and recorded the audit. No application fixes or new application issues were introduced.

**Modified files**  
`QA_BASELINE.md` (created), `QA_REPORT.md` (updated).

| Check | Status | Result |
| --- | --- | --- |
| Production build and standalone TypeScript | PASS | Both exited 0. |
| Git whitespace, dependency inventory, and literal asset scan | PASS | No whitespace or missing literal asset findings. Dependency inventory has the baseline notices listed above. |
| npm lint and direct ESLint | FAIL | The old Next.js command is unavailable and ESLint 10 expects flat configuration. |
| npm test | FAIL | Missing script. Automated suite coverage is **NOT TESTED**. |
| Production route and browser smoke | PASS | 13 public endpoints returned 200. The expected 405 and 404 responses were confirmed. Eight pages at 390px, 768px, and 1440px had an H1 and no document-width overflow at load. |
| Live email delivery, clean install, visual and interaction QA | NOT TESTED | Requires safe delivery configuration or a dedicated phase. |
| Backup creation and recovery | NOT TESTED | The snapshot and rollback procedure was documented. |

**Remaining issues requiring manual review**  
Historical environment file exposure, staged asset intent, tooling standardization, and the untested checks above. No deployment was performed.

## Phase 02 — Global UI and Design Consistency Audit

**Scope**  
Measured all eight main routes in Chromium at 390px, 768px, and 1440px in Light and Dark Mode. See [spacing comparison](#spacing-comparison) for measured and recommended values.

| Issue discovered | Severity | Resolution |
| --- | --- | --- |
| Team Leadership-to-Collaboration gap measured 84px at 1440px, versus 64px between equivalent main sections on Home and About. | Low | Matched the standard 48px mobile/tablet and 64px desktop spacing on that wrapper. Verified 48 / 48 / 64 after rebuilding. |

**Modified files**  
`app/team/team-closing.module.css`, `QA_SPACING_COMPARISON.md` (created), `QA_REPORT.md`.

| Check | Status | Result |
| --- | --- | --- |
| Responsive and theme geometry | PASS | All 24 route-width combinations passed in both themes. No document-width overflow. Corrected Team spacing and shared footer alignment verified. |
| `npm.cmd run build` | PASS | Exit 0. |
| Standalone TypeScript and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint script incompatibility from Phase 01. |
| Automated suite | NOT TESTED | No test script in the project. |
| Physical devices and full interaction retesting | NOT TESTED | This phase used Chromium viewport emulation and computed layout. |

**Remaining issues requiring manual review**  
The baseline lint tooling issue remains open. Physical-device and interaction coverage, including the development-only testimonial preview, was outside this production spacing pass. No deployment was performed.

## Phase 03 — Home Page Section-by-Section QA

**Scope**  
Reviewed the Home composition and repository content sources. Chromium checks on the production Home used 320px, 390px, 768px and 1440px in both themes. Each production section was measured for bounding width, alignment, block padding and adjacent separation. All visible production outer blocks measured 0px block padding, with internal presentation handled by their own components. Every adjacent outer gap was 48px through tablet and 64px on desktop. Standard desktop content blocks measured 1152px and were centered. Hero, Industries and Process use full-width outer surfaces. No unexpected double gap or page overflow was observed. There is one H1 and each subsequent production section starts with an H2.

| Section | Result | Evidence and limitations |
| --- | --- | --- |
| 01. Hero | PASS after fix | One H1. Local Contact destination returned 200. The decorative illustration now shows a still frame with reduced motion and resumes animation in normal motion, verified in Chrome. |
| 02. About Us Short Brief | PASS | Centered section geometry and heading checked. The company story uses the existing About content and the About destination returned 200. Alternating left reveal observed. |
| 03. Services Short Brief | PASS | Six configured service anchors resolved on the Services route. Section heading and responsive spacing checked. Alternating right reveal observed. |
| 04. Industries We Serve | PASS | Full-width wrapper and H2 checked at all widths and both themes. Existing typed industry copy retained. The next alternating reveal direction was confirmed, with that header still awaiting viewport entry at the observation point. |
| 05. Our Projects Short Brief | PASS | Job Result BD, River Clothing BD and Zacai stayed in order. Mobile preview blocks followed their corresponding headers. Both website backgrounds loaded, and the Projects listing returned 200. External project destinations and full preview-animation cycles were **NOT TESTED** in this phase. |
| 06. Technology Stack | PASS | Heading, spacing and alignment checked. All 27 Home image elements decoded in the production spot check, which includes the technology logos. |
| 07. Development / Work Process | PASS | Verified the existing vertical scroll-based timeline. Reached stages advanced from one near the first stage to seven at the last; the list and H2 were retained. |
| 08. Why Choose Us | PASS | Heading, text grouping, benefit-list semantics and responsive alignment checked against the existing content. |
| 09. Client Testimonials | PASS in development | Testimonial preview is deliberately excluded from production. Development browser checks observed autoplay with the configured 3000 ms interval, mouse drag, and emulated touch swipe. The four configured original logos rendered. The illustrative disclosure matched exactly. No reviews were treated as authenticated. |
| 10. Final Call to Action | PASS | Heading, spacing and /contact destination checked. The CTA center remained hit-testable when scrolled into view at all four widths and both themes. No floating WhatsApp obstruction at those positions. |

No additional primary Home sections were found. Navbar, global footer, and floating controls are shared page chrome.

| Issue discovered | Severity | Resolution |
| --- | --- | --- |
| Decorative Hero animation continued with reduced motion enabled. | Medium | Updated the Home-only Lottie wrapper to present a still frame under reduced motion and exclude the decorative artwork from the accessibility tree. Normal motion playback was verified after the fix. |
| Existing lint command cannot run on the installed Next.js version. | Medium | Baseline issue from Phase 01. No tooling changes in this phase. |

**Modified files**  
`components/BannerPicture.tsx`, `QA_REPORT.md`.

| Check | Status | Result |
| --- | --- | --- |
| Production geometry, themes, heading hierarchy, internal destinations and CTA hit targets | PASS | Eight viewport-theme combinations. Every unique internal Home destination sampled returned 200, including all six service fragments. |
| Hero reduced motion, image decode and project background requests | PASS | Verified after rebuilding. 27 image elements decoded and both website preview backgrounds responded successfully. |
| Production build, standalone TypeScript and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js CLI incompatibility. |
| Automated project test suite | NOT TESTED | No test script. |
| Physical-device rendering, exhaustive contrast or assistive technology testing, external-site verification and full animation cycles | NOT TESTED | Browser emulation and source review were used for this phase. Asset quality was checked for successful loads and layout integrity, not pixel-level fidelity. |

**Remaining issues requiring manual review**  
Baseline lint tooling remains open. The preview has no dedicated visible pause control, per the approved carousel requirements. No deployment was performed.

## Phase 04 — About Us Page QA

**Scope**  
Compared the About source and rendered page with the approved About handover, centralized company and portfolio records, and the homepage About Brief. Checked the local production render at 320px, 390px, 768px, 1024px and 1440px in both themes.

| Section | Result | Evidence |
| --- | --- | --- |
| Hero and company introduction | PASS | One H1. Company name, 2025 founding, Cumilla roots, and product/service identity agree with company configuration and Home. The story CTA reached `#ourStory` with 24px top clearance at 390px. |
| Our Journey | PASS | Five milestones preserve the founder's Computer Science and Engineering background and return to Cumilla, Zacai's previous Google Play publication and Bengali name, the collaboration with Rifat on Job Result BD, the founding, and ongoing goals. Both screenshots decoded and had descriptive alt text. The Job Result BD fragment resolved. |
| What FinalTry Really Means | PASS | The approved resilience and starting-again message appears once as its own editorial section. |
| Mission, Vision & Values | PASS | Mission, vision, and the five approved values are present and match the handover. |
| Building Products. Delivering Solutions. | PASS | The two business categories remain concise summaries and point to Projects and Services. No duplicate catalog was found. |
| Building a Better Tomorrow for Bangladesh | PASS | All five approved ambitions remain forward-looking and support the Bangladesh-focused company vision. |
| Final CTA | PASS | The Contact and Team destinations returned HTTP 200. The page links to Team without copying member profiles or bios. |

**Issues and changes**  
No About-specific defect or conflict in the approved facts was found in the checks performed. The existing lint script incompatibility is a baseline tooling issue (medium). Only `QA_REPORT.md` was modified.

| Check | Status | Result |
| --- | --- | --- |
| Responsive layout, spacing, typography hierarchy and themes | PASS | Seven sections with one H1 and six H2s. No horizontal overflow. Section gaps were 48px at mobile/tablet and 64px at desktop. The desktop journey container was centered at 1152px at a 1440px viewport. |
| Internal links and images | PASS | All six About-body destinations returned 200, including the native story anchor and the Job Result BD project fragment. Zacai loaded with contain and Job Result BD with cover, preserving the approved treatments. |
| About metadata | PASS | Unique About title and description, canonical and Open Graph URL at `https://finaltryinnovations.com/about`, `index, follow`, share image and sitemap inclusion. One AboutPage node references the shared Organization and WebSite. |
| Production build, standalone TypeScript and `git diff --check` | PASS | All exited 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint CLI incompatibility. |
| Physical-device testing, assistive technology and full animation timing coverage | NOT TESTED | Chromium viewport emulation, rendered DOM, and source inspection were used. Company history was checked against approved repository records. |

**Remaining issues requiring manual review**  
Baseline lint tooling remains open. No About-specific change or deployment was required.

## Phase 05 — Services Page QA

**Scope**  
Reviewed the Services listing, source catalog, homepage summaries, route inventory, and production output. Chromium covered 320px, 390px, 768px, 1024px, 1440px and 1920px in Light and Dark Mode.

| Check | Status | Evidence |
| --- | --- | --- |
| Approved services and Home consistency | PASS | Exactly six articles in the approved order: Custom Software Development, Web Design & Development, Mobile App Development, E-commerce Development, UI/UX & Brand Design, and SEO & Digital Marketing. The expanded definitions inherit the same names and identifiers as Home. Reviewed descriptions for corresponding workflows, web and backend work, Flutter, storefronts, design, and organic search. |
| Layout, card balance, and illustration alignment | PASS | One column at 320px and 390px. Two columns at the tested widths from 768px up. Paired cards had equal heights and actions aligned within 1px. At 1440px the three row heights measured 825px, 865px, and 801px. All six illustrations had matching heights at each width and stayed within their cards. No horizontal overflow. |
| Hierarchy, concision and themes | PASS | One H1, two H2s, six service H3s, semantic articles and capability lists, and decorative SVGs hidden from assistive technology. The Hero, six-card catalog, and closing CTA are the three primary blocks. No redundant standalone FAQ, process, or projects section. White and navy canvas checks passed with stable card geometry across themes. |
| Catalog and CTA destinations | PASS | All eight distinct main-content links returned HTTP 200. The catalog fragment exists. All six service inquiry URLs preselected the correct option in the rendered Contact form. Home publishes links to all six existing service fragments. |
| Standalone service detail content | NOT TESTED | No individual service page routes exist in the App Router. The detail data module provides the expanded catalog copy, and the public service destinations are section anchors. |
| Metadata and structured data | PASS | Canonical and Open Graph URL are `https://finaltryinnovations.com/services`. Unique title and description, `index, follow`, sitemap inclusion and an HTTP 200 share image verified. Parsed one CollectionPage with a six-item ItemList and six Service entities matching the public anchors and shared Organization provider. No FAQPage entity. Validation was against rendered output and source. |
| Production build, TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js CLI incompatibility recorded in Phase 01. |
| Physical devices and screen reader testing | NOT TESTED | Chromium viewport emulation and DOM inspection were used. |

**Issues and changes**  
No verified Services-page defect required an application change. The existing lint tooling issue remains open (medium). Updated `QA_REPORT.md` only.

**Remaining issues requiring manual review**  
Baseline lint tooling and optional manual accessibility coverage. No deployment was performed.

## Phase 06 — Our Projects and Portfolio QA

**Scope**  
Reviewed all nine published showcases against the approved project components, portfolio data, and original assets. Measured the local production page in Chromium at 320px, 390px, 768px, 1024px, 1440px and 1920px in Light and Dark Mode. The Home preview still links to the full portfolio. The route inventory contains no separate project detail pages, no category filters, and no separate per-card logo slots. Projects are navigable by their existing anchors.

| Showcase | Original preview assets checked | Result |
| --- | --- | --- |
| Job Result BD | `jobresultbd.png`, 1240×5171, JPEG data under the existing filename | PASS. Accessible preview label and live job portal URL. |
| River Clothing BD | `river-clothing-bd-ecommerce-website.webp`, 1240×7080 | PASS. Fashion storefront asset and live URL. |
| Follixa BD | `follixa-bd-product-landing-page.webp`, 1240×3583 | PASS. Single-product landing-page preview and live URL. |
| Khunchi | `khunchi-fashion-ecommerce-website.webp`, 1240×5817 | PASS. Fashion storefront preview and live URL. |
| Islamic Marriage USA | `islamic_marriage_usa.png`, 1240×2913 | PASS. Biodata search preview and live URL. |
| Zinnia BD | `zinniabd.png`, 1920×9447 | PASS. Existing fashion storefront preview and live URL. |
| Shebalipi | Three original 1600×3200 PNGs | PASS. Prescription scan, treatment dashboard, and settings previews decoded with descriptive alt text and contain sizing. |
| Smart Contractor | Three original 1600×3200 PNGs | PASS. Dashboard, jobs, and attendance previews decoded with descriptive alt text and contain sizing. |
| Zacai | `first.png`, `second.png`, and `third.png`, each 1800×3000 | PASS. Three alt-labelled screenshots decoded with contain sizing. Browser spot check reported a responsive sample of 499×832 CSS natural dimensions. |

| Verification | Status | Evidence |
| --- | --- | --- |
| Showcase hierarchy, spacing and responsiveness | PASS | One H1 and nine project H2s. Titles precede previews at stacked widths, and previews precede features. Preview sizes matched across projects on mobile and tablet, with heights adapting to the approved desktop rows. Project gaps measured 48px at 320/390px, 54px at 768px, and 64px from 1024px. No document-width overflow in either theme. |
| Assets, preview frames and loading | PASS | All six website images returned HTTP 200 and had accessible image labels. The nine phone previews decoded. All three mobile showcases retain the shared three-position frame layout, with each app's original image proportions. Inspected Next Image lazy-loading behavior in source and decoded the images explicitly in the browser audit. No source assets modified. |
| Internal navigation and external URLs | PASS | Verified the Hero's `#ourProjects` and Contact destinations, the nine published article IDs, and the Home portfolio link. All six external destinations returned HTTP 200 on direct GET. The Job Result BD, Khunchi, and Islamic Marriage USA homepage content was corroborated. Checkout, accounts, and other third-party workflows were not exercised. |
| Metadata | PASS | Unique Projects title and description, canonical and Open Graph URL at `https://finaltryinnovations.com/projects`, `index, follow`, and sitemap inclusion. Existing project-specific markup was inspected in source; no per-project detail metadata routes exist. |
| Motion after correction | PASS | A Chrome pointer-hover check moved the website preview from 0% to 100% with its existing 3.5s duration. With reduced motion the Projects preview transition measured 0s. The Zacai phone animation was enabled in normal motion and disabled by the existing reduced-motion rules. The Home preview retained its 3.5s transition. |
| Production build, standalone TypeScript and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint command incompatibility from Phase 01. |
| Standalone detail pages, exhaustive third-party functionality, physical devices, and pixel-level asset comparison | NOT TESTED | No detail pages exist. Responsive and asset checks used browser emulation and source dimensions. |

**Issues and changes**  
Medium: Projects website screenshot hover transitions still ran for 3.5 seconds with reduced motion. Added a Projects-only override in `app/projects/ProjectsShowcase.module.css`. Normal-motion timing and the approved showcase geometry and assets were preserved. The pre-existing lint issue remains open.

**Modified files**  
`app/projects/ProjectsShowcase.module.css`, `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Baseline lint tooling and the untested items above. No deployment was performed.

## Phase 07 — Our Team Page QA

**Scope**  
Compared the rendered Team page with the approved Team handover and `lib/team.ts`. Audited the five existing sections, the three leadership cards, the approved portraits and the team route inventory. Used local Chromium at 320px, 390px, 768px, 1024px, 1440px, and 1920px in Light and Dark Mode, with DPR 2 at 390px, 768px, and 1440px.

| Member | Verified designation and professional title | Approved original |
| --- | --- | --- |
| MD. SAYMON | Founder & CEO · Mobile Application Developer | `FinalTry_Team_Portrait_01.png`, 2,742,836 bytes |
| SHABBIR HOSSEN RIFAT | Co-Founder & CTO · Full-Stack Software Developer | `FinalTry_Team_Portrait_02.png`, 2,381,923 bytes |
| MD. AL AMIN | Head of Operations · Digital Marketing & Operations Specialist | `FinalTry_Team_Portrait_03.png`, 2,374,967 bytes |

| Check | Status | Evidence |
| --- | --- | --- |
| Team facts and concise page structure | PASS | The three biographies, expertise lists and collaboration roles agree with the approved roster. The Hero, Leadership, Collaboration, Identity, and CTA sections each occur once. Heading hierarchy uses one H1 and labelled primary sections. |
| Approved originals and associations | PASS | All three sources in `public/assets/images/team/` are 1600×2000 PNGs and match the handover sizes and current Git index bytes. Recorded the source hashes below. No original portrait was modified. |
| Rendered portrait sizing and accessibility | PASS | All portraits decoded, carried their corresponding name and designation in alt text, and rendered in approximately 4:5 frames using contain and the approved focal positions. No CSS filter was applied in either theme. At 390px the 113px slots requested 256px at DPR 2; at 1440px the 323px slots requested 750px at DPR 2. |
| Responsive cards, typography and spacing | PASS | Names stayed within their cards, desktop cards matched within each tested row, tablet showed the two-column arrangement and mobile retained its natural card heights. At 1440px all three cards measured 357×754px. Leadership-to-Collaboration spacing remained 48px through tablet and 64px from 1024px. No document-width overflow in either theme. |
| CTA and incoming Team destinations | PASS | Contact and Projects returned HTTP 200. The Home and About production HTML both contain links to the Team route. |
| Personal social and professional profiles | NOT TESTED | The approved member configuration contains no personal URLs, and no individual profile routes were found. The cards publish no placeholder personal links. |
| Team structured data | PASS | Production canonical is `https://finaltryinnovations.com/team`. Parsed one CollectionPage and three Person entities with the approved names, roles, portrait URLs and Organization reference. ProfilePage is inapplicable because no individual member pages exist. |
| Production build, TypeScript and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint command incompatibility from Phase 01. |
| Physical device, screen reader and pixel-level fidelity testing | NOT TESTED | Browser emulation, decoded image delivery, computed geometry and asset identity checks were used. |

**Portrait SHA-256**

- Portrait 01 — `C50B2F79C00F122E40F66BFD5CB0CAEB9D5722CC70F4BAC1801348F4C9804B28`
- Portrait 02 — `7305974C097607108FAC40DF5EF3A1F9D48BF3596712A09065884F21731A166C`
- Portrait 03 — `897FAC4A97CDF4696A79B9C82BAE9C54A4EE83472AAF33CFAA15E0EEE7BC2D9E`

**Issues and changes**  
No Team-specific defect requiring correction was found. The existing lint incompatibility remains open (medium). Updated `QA_REPORT.md` only.

**Remaining issues requiring manual review**  
Baseline lint tooling. Personal profile and social links need approved URLs before they can be published or audited. No deployment was performed.

## Phase 08 — Contact Page and Lead Generation QA

**Scope**  
Audited the one existing lead form, Contact Page, inquiry endpoint, and lead destinations. Tested the local production UI at 320px, 390px, 768px, 1024px and 1440px in Light and Dark Mode. Used a browser response mock and an isolated route-module test with a mocked Nodemailer transport. A separate compiled-route check used deliberately invalid delivery configuration. No real email or lead was created.

| Check | Result | Evidence |
| --- | --- | --- |
| Company information | PASS | Contact and footer use shared company configuration. Contact shows FinalTry Innovations, Cumilla, Bangladesh, finaltryinnovations@gmail.com, and +880 1632-029032. Verified `mailto:` and normalized `tel:` destinations. No approved street address or hours are configured. |
| WhatsApp and company social links | PASS for configured hrefs | Rendered WhatsApp matches the normalized company number. Direct requests reached WhatsApp's phone-specific handoff and the Facebook destination with HTTP 200; GitHub showed the company profile. Instagram redirected to a login screen and LinkedIn returned 999 to the audit client, so those two profile contents are **NOT TESTED**. No calls, messages, or social actions were performed. |
| Forms, lead CTAs and privacy notice | PASS | One inquiry form, with no separate quote, demo or consultation form/CTA found. Home, About, Services, Team and Projects link to Contact. Verified valid URL service preselection and the Privacy Policy destination. The six per-service links and preselection were also checked in Phase 05. |
| Layout, labels and mobile interaction | PASS | All five form labels associated with controls. Required name, email, service and message, and optional international phone were consistent with the copy. Form precedes contact information while stacked and sits beside it on desktop. No horizontal overflow. After correction, the input accepted hits near both its top and bottom at 390px. |
| Client validation and status feedback | PASS with browser mock | Empty required fields and invalid email produced field errors before any request. Loading disabled the button, and rapid repeat submission produced one request. A mocked delivery failure retained the message and showed retry feedback. Mocked confirmed acceptance showed success; Send Another Inquiry reset the form and restored focus. |
| Backend validation and spam controls | PASS with isolated mail mock | Rejected unsupported content type, cross-site origin, oversized and malformed bodies, and invalid required fields, email, phone and service. Accepted Unicode name, optional phone and valid international format. Concurrent retries with one key invoked one mock transport, and reuse with a different payload returned 409. Per-sender throttling returned 429. The rate limit and replay cache are per process. Distributed throttling was **NOT TESTED**. |
| Backend acceptance and failure handling | PASS with isolated mail mock | Accepted only when the intended recipient appeared in the mock transport's acceptance response. Rejected delivery and transport exception both returned 502 without acceptance. The compiled route returned 503 with acceptance false when delivery was disabled. |
| Live email delivery | NOT TESTED | Gmail transport remains configured in source via `EMAIL_USER` and `EMAIL_PASSWORD`. Current authentication and inbox receipt were deliberately untested. The previous Contact report recorded a local Gmail authentication failure; that historical result is not a current production verdict. |
| Contact metadata and structured data | PASS | Unique title and description, canonical `https://finaltryinnovations.com/contact` even with service preselection, and sitemap entry. Parsed ContactPage with ContactPoint email and phone and references to the existing Organization and WebSite. |
| Production build, TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js CLI incompatibility from Phase 01. |

**Issues and changes**  
Low: The optional phone input occupied only 24px of the 50px field height, leaving a narrow clickable strip in the visible control. `components/form/ContactForm.module.css` now expands the input to the interior height of the existing field. The panel geometry, field styling and delivery code were retained.

**Modified files**  
`components/form/ContactForm.module.css`, `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Validate Gmail authentication and inbox receipt with an approved test destination before declaring live lead delivery operational. Confirm Instagram and LinkedIn profile contents in a normal browser or authorized session. Baseline lint tooling is open. No deployment was performed.

## Phase 09 — Legal Page QA

**Scope**  
Reviewed the approved Privacy Policy and Terms & Conditions, their publication configuration, shared Legal layout, and actual corporate-site data flows. Tested the local production render at 320px, 390px, 768px, 1024px, and 1440px in both themes. No inquiry was submitted.

| Check | Status | Evidence |
| --- | --- | --- |
| Routes, titles, dates and heading hierarchy | PASS | `/privacy-policy` and `/terms-and-conditions` returned 200. Each has one H1 and numbered H2 sections with matching section labels (16 and 22 respectively). No public draft marker or placeholder found. The effective and revision dates on both pages are 7 December 2026. |
| Readability, width, themes and responsive behavior | PASS | Both articles match in width at each viewport, from 288px at 320px to 784px at 1440px. Body copy measured 16px with 28.48px line height. Shared paragraph rules and heading spacing were reviewed. No horizontal overflow. |
| Navigation and contact details | PASS | Both Global Footer destinations were present on all eight main routes. Verified all contents targets, reciprocal links, Contact, terms service fragments, and the form's Privacy Policy link. Mobile contents disclosure closed after selection with the heading visible below the sticky nav. The business name, Cumilla location, email, and normalized phone link match central configuration. Print emulation hid the footer and kept the article visible. |
| Metadata and indexing | PASS | Unique titles and descriptions, production-domain self canonicals, `index, follow`, and sitemap inclusion verified in rendered production output. Preview source configuration produced `noindex, nofollow`, omitted both legal entries from the sitemap, and disallowed crawling. No deployed preview was checked. |
| Privacy form and mail disclosure | PASS for source consistency | One contact form with the stated fields, optional phone, selectable service, and text message. The backend is configured to use Gmail and stores short-lived hashed identifiers in memory for throttling and replay protection. No separate inquiry database or corporate-site upload, account, or checkout flow was found. |
| Browser storage and tracking | PASS with follow-up | In the sampled local Contact trace the theme toggle used the `theme` local-storage key. No cookies, session-storage keys, analytics SDK, or advertising pixel were observed in the sampled route and source checks. The country picker did request a flag externally. |
| Build, TypeScript and whitespace | PASS | TypeScript and `git diff --check` passed. The first Turbopack build failed during Google font import resolution, then the same `npm.cmd run build` passed on retry without changes. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint CLI incompatibility. |
| Production delivery, infrastructure and legal conclusions | NOT TESTED | No live mail, production hosting/CDN logging, external project privacy practices, jurisdictional analysis, or legal-compliance assessment was performed. |

**Issues and changes**

| Severity | Finding | Disposition |
| --- | --- | --- |
| Medium | Opening Contact requested `https://purecatamphetamine.github.io/country-flag-icons/3x2/BD.svg` before form submission. The request URL contained the country code for the flag and no inquiry-field values. The policy discusses infrastructure and external destinations generally; it does not identify this automatically loaded asset. | Company/legal review should confirm any disclosure, provider treatment, or asset-hosting change needed. Approved policy wording was preserved. |
| Medium | Operational facts in the existing legal checklist remain unverified, including live SMTP receipt, hosting and provider regions/logs, retention and deletion processes, and rights handling. | Carry forward to the existing company/legal review. The published configuration confirms the approved dates, not the open operational facts. |
| Medium | Baseline lint CLI incompatibility. | Retained as a separate tooling issue. |

No verified presentation or routing defect required an application edit. Updated `QA_REPORT.md` only. No deployment was performed.

## Phase 10 — Global Header, Footer, and Navigation QA

**Scope**  
Audited the shared header, footer and floating controls on all eight public pages in the local production build. Chromium coverage included 320px, 768px and 1440px, plus interaction checks at 390px and focused overlap checks at 320×568px.

| Issue discovered | Severity | Correction and verification |
| --- | --- | --- |
| Desktop Contact CTA lacked current-page semantics or an active indicator. | Low | Added a current-page marker and a subtle underline on Contact. Retest found the expected desktop current-page link on all applicable routes. |
| At 320px the floating controls intercepted the Terms & Conditions link on seven routes at the bottom of the page. | Medium | Docked the floating controls above the footer as it approaches on narrow viewports. The retest found zero intercepted footer link centers across the sampled routes. At 320×568px both legal links, the Home final CTA, and Contact submit passed targeted hit tests. |
| Back to top always requested smooth scrolling, including with reduced motion enabled. | Low | Kept smooth scrolling for normal preferences and verified immediate scrolling with reduced motion. |
| Existing lint CLI incompatibility. | Medium | Baseline tooling finding from Phase 01. |

| Check | Status | Evidence |
| --- | --- | --- |
| Header, logo and desktop navigation | PASS | Both logos decoded and retained their original 300×97 SVG proportions when rendered. Desktop spacing, navigation and CTA links fit with no overflow. Services and both legal pages retain sticky headers; the other routes retain their existing relative headers. |
| Mobile menu, keyboard and theme toggle | PASS | Verified opening, Escape dismissal, focus return to the menu button, closure after selecting a route, and theme persistence after reloading. The menu is a non-modal disclosure and the page retains ordinary scrolling. |
| Footer layout and content | PASS | Full-width footer at all tested widths, with consistent logo, description, contact details, service links, legal links and copyright. The footer geometry fit in both themes across all 24 route-width pairs. |
| Destinations and history | PASS | 14 distinct shared internal links returned 200 without redirects, including fragment destinations. All eight pages loaded directly. Following a mobile-menu link, Back and Forward navigated to the expected routes; reloading About preserved the selected theme. |
| External contact and social destinations | PASS for reachable handoffs | WhatsApp reached the configured number's handoff without sending a message. Facebook, Instagram and GitHub returned 200 in the HTTP check. LinkedIn returned 999 to the audit client, so its profile content remains **NOT TESTED**. |
| 404 behavior | PASS | An unknown route returned 404 and displayed the existing Next.js fallback. No branded custom 404 file exists in the route tree. |
| Production build, TypeScript and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint command incompatibility. |
| Physical devices and exhaustive screen-reader coverage | NOT TESTED | Chromium viewport emulation, keyboard event checks, and DOM inspection were used. |

**Modified files**  
`components/Navbar.tsx`, `components/ScrollToTop.tsx`, `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Baseline lint tooling and LinkedIn profile content. No deployment was performed.

## Phase 11 — Complete Responsive and Cross-Browser QA

**Scope**  
Ran the local production build in the installed Chrome 158.0.8127.108 and Edge 158.0.4370.61 binaries, in headless mode through DevTools Protocol. Both use Chromium. No browser packages were installed.

Tested Home, About, Services, Projects, Team, Contact, Privacy Policy, and Terms & Conditions. The requested 15 widths were 320, 360, 375, 390, 414, 430, 480, 768, 820, 1024, 1280, 1366, 1440, 1920, and 2560px, each in both themes. Added 568×320 and 844×390 landscape checks and a 720×450 reflow case equivalent to a 1440×900 viewport at 200% desktop zoom. This totals 288 route, viewport, and theme cases per browser, or 576 cases after the fix.

| Finding | Severity | Disposition |
| --- | --- | --- |
| At 1024px the homepage Technology Stack's desktop “MobileApps” heading rendered its first letter 4px left of the viewport in Chrome and Edge. | Low | Used the existing 24px typography token for this heading from 1024px through 1279px. At 1024px the first letter now starts at 12px and the last ends at 135px. The existing 30px size still applies from 1280px. |
| Initial geometry scan flagged the Hero CTA due to decorative animated descendants. | None | Rechecked visible text nodes, excluding SVG and intentionally hidden decoration. The actual CTA text fit. No button change was needed. |
| Existing lint script is incompatible with the installed Next.js CLI. | Medium | Baseline tooling issue. |

| Check | Status | Evidence |
| --- | --- | --- |
| Chrome and Edge responsive matrix | PASS | All 576 final cases completed with no document horizontal overflow, viewport clipping of sampled heading/action/label text, navbar overflow, unexpected sampled image distortion, or footer width mismatch. Main images sampled for decoding loaded. Confirmed stacked project and Contact content order and minimum 24px dimensions on sampled form controls. |
| Landscape and zoom | PASS | All eight routes passed the landscape and 200% reflow-equivalent cases in both browsers and themes. Separately confirmed 2× page-scale emulation on Contact with a 720px visual viewport from a 1440px layout. Desktop browser toolbar zoom was **NOT TESTED**. |
| Mobile touch interactions and testimonial carousel | PASS | Chrome touch emulation at 320px opened the navigation and selected Contact, then opened the service list within the viewport and selected a service. The development-only testimonial preview advanced automatically and accepted both mouse drag and emulated touch swipe. No form was submitted. |
| Images and approved layout | PASS | Sampled decoded media showed no failed load in either browser. The fix does not change the showcase, card grid dimensions, imagery, or animation settings. |
| Production build, TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint CLI incompatibility. |
| Firefox, Safari/WebKit, physical devices, and exhaustive visual or animation review | NOT TESTED | Firefox and Safari/WebKit were unavailable in the environment. The matrix measured rendered geometry, not frame-by-frame animation or exhaustive whitespace subjectivity. |

**Modified files**  
`components/OurTechStacks.tsx`, `QA_REPORT.md`, and the two captures below.

- [1024px before](docs/qa-phase-11/tech-stack-before-1024.png)
- [1024px after](docs/qa-phase-11/tech-stack-after-1024.png)

**Remaining issues requiring manual review**  
Firefox and Safari/WebKit coverage, physical-device and browser-toolbar zoom checks, and baseline lint tooling. No deployment was performed.

## Phase 12 — Complete Website On-Page SEO Audit

**Scope**  
Parsed the initial production HTML for all eight indexable page routes in Chromium. Reviewed titles, descriptions, headings, semantics, link labels, image alternatives, language, company facts and market relevance, canonicalization, social metadata and JSON-LD. See [SEO evidence](#seo-and-crawlability-evidence) for the page-by-page table and the non-page routes inventory.

| Finding | Severity | Resolution |
| --- | --- | --- |
| The homepage rendered no canonical link, Open Graph metadata, or Twitter/X metadata. | Medium | Added a self-canonical and a summary social card to the homepage using its existing title and description. Kept the shared title and description defaults in one configuration. Verified the new tags in the rebuilt HTML. |
| The installed Next.js CLI does not support the configured lint command. | Medium | Existing tooling issue from Phase 01. |

| Check | Status | Result |
| --- | --- | --- |
| Eight indexable HTML routes | PASS | All eight returned HTTP 200 with distinct titles and descriptions, English document language, one H1, no skipped heading levels in the audit, and a matching production-domain canonical. Main-content link names and image alt attribute presence passed. |
| Social and structured data | PASS | Verified separate page titles, descriptions and URLs in the social tags, summary card types, and HTTP 200 for both existing share-image endpoints. Parsed JSON-LD on each route with no duplicate explicit IDs within a page. |
| Indexability and supporting routes | PASS | All eight local production pages render index/follow and appear in the sitemap. A service-prefilled Contact URL retained the base canonical. Robots, sitemap and favicon returned HTTP 200. The mail endpoint returned 405 on GET and an unknown URL returned 404. |
| Production build, TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint CLI incompatibility. |
| Live search indexing, social platform preview rendering, ranking and rich-result eligibility | NOT TESTED | Local rendered-HTML verification only. |

**Modified files**  
`app/page.tsx`, `app/layout.tsx`, `lib/site.ts`, `QA_SEO_REPORT.md`, `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Existing lint tooling and the live search or social verification noted above. No visible copy or layout changes. No deployment was performed.

## Phase 13 — Technical SEO and Search Engine Crawlability

**Scope**  
Compared repository configuration and local production HTML with read-only requests to the configured production origin, `https://finaltryinnovations.com`. See the [technical crawlability section of the SEO report](#phase-13--technical-seo-and-crawlability) for route, response, schema, and indexing details.

| Finding | Severity | Resolution |
| --- | --- | --- |
| The live homepage serves older content. All seven intended inner routes, the sitemap, and both social share image endpoints returned 404. | High | Documented the live/workspace discrepancy for deployment-owner review. The eight local canonical pages work. No live release or sitemap submission was attempted. |
| WWW did not resolve in the audit environment, and live robots did not expose the repository sitemap directive. | Medium | Flagged DNS and edge/origin behavior for manual verification. The live apex HTTP-to-HTTPS redirect returned 301. |
| Development indexing protection omitted ordinary local Next.js development, and preview sitemap output listed noindex core pages. | Medium | Extended the existing environment guard and made protected environments return an empty sitemap. Verified source behavior for development, flagged preview, and production. |
| Baseline lint command is incompatible with the installed Next.js CLI. | Medium | No unrelated tooling changes. |

| Check | Status | Result |
| --- | --- | --- |
| Local production crawl | PASS | Eight canonical HTML pages, 62 distinct internal hrefs without broken targets, and no orphan pages. Verified slash normalization, real noindex 404s, contact query canonical, favicon and share images. |
| Server output and JSON-LD | PASS | Initial HTML supplied the main content and metadata. Existing JSON-LD parsed. Content relationships and absent schema categories are documented separately. |
| Development and preview guard | PASS | Source configuration tests produced blocked robots and zero sitemap entries for both protected modes. Production retained eight entries. No deployed staging host available. |
| Live production crawlability | FAIL | Inner routes and sitemap returned 404. Live homepage is older than the repository build. WWW could not be resolved. |
| Production build, standalone TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js lint CLI incompatibility. |
| Search Console ownership, analytics account configuration, and a deployed staging host | NOT TESTED | No credentials read. No verification or analytics integration was found in the reviewed source. |

**Modified files**  
`lib/site.ts`, `app/sitemap.ts`, `QA_SEO_REPORT.md`, `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Identify the deployed release, verify DNS and edge/origin configuration, and rerun the live route and sitemap checks on the intended release. Baseline lint tooling remains open. No deployment, DNS change, or sitemap submission was performed.

## Phase 14 — Website Performance and Asset Optimization

**Scope**  
Chrome DevTools Protocol lab measurements on the local production build for Home, Projects, Team, and Contact, using desktop and throttled mobile profiles. See the [performance report](#performance-evidence) for the full baseline, methodology, asset findings, and Projects retest.

| Finding | Severity | Resolution |
| --- | --- | --- |
| Two large offscreen Projects screenshots contributed about 12 MB of immediate downloads. | High | Deferred only the Zinnia BD and Islamic Marriage USA backgrounds until they approach the viewport. The desktop Projects LCP screenshot remains eager. |
| Home mobile showed one 2.54s LCP and elevated observed long-task blocking. | Medium | Recorded for repeat measurement. The approved Home Hero and animation were preserved. |
| Existing Next.js lint command incompatibility. | Medium | Baseline tooling finding. |

| Check | Status | Result |
| --- | --- | --- |
| Local lab baseline and equivalent Projects retest | PASS | The first throttled mobile Projects transfer fell from 14.92 MB to 2.89 MB. Median load event decreased from 85.87s to 15.82s. Mobile LCP was slower in the retest (1.23–1.70s versus 0.84–0.92s) and remained below 2.5s. |
| Image preservation and loading | PASS | Both original backgrounds loaded on scroll and remained available without JavaScript. The primary preview loaded immediately. Checked original screenshots and all three Team portraits against the Git index. |
| CLS target | PASS | All observed CLS values were below 0.1. |
| LCP target across all samples | FAIL | One Home mobile LCP sample exceeded 2.5s. Both Projects mobile retests stayed under the target. |
| Production build, TypeScript, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js CLI incompatibility. |
| Lighthouse Performance score, INP, field Core Web Vitals, and production edge behavior | NOT TESTED | No installed Lighthouse runner or suitable interaction or field dataset. Production network settings were outside the local audit. |

**Modified files**  
`app/projects/DeferredProjectPreviews.tsx`, `app/projects/ProjectsShowcase.module.css`, `app/projects/page.tsx`, `components/WebProjectShowcase.tsx`, `components/WebProjects.tsx`, `QA_PERFORMANCE_REPORT.md`, and `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Home mobile LCP and blocking-time variance, Lighthouse and field measurement, and baseline lint tooling. No deployment was performed.

## Phase 15 — Functionality, Accessibility, Security, and Code Quality

**Scope**  
Tested all eight public pages in Chromium and the development-only testimonial carousel. Used mock form responses, disabled SMTP in the compiled endpoint test, and performed read-only security checks. See [accessibility and security evidence](#accessibility-and-security-evidence) for evidence and advisory links.

| Finding | Severity | Disposition |
| --- | --- | --- |
| Installed Next.js 16.2.12 matched five critical advisories. | Critical | Release blocker. Confirm deployed version and affected conditions, then plan reviewed upgrades. No forced upgrades or exploit tests. |
| An environment file was tracked historically. | High | Confirm credential exposure and rotation. No values or historical file contents were opened. |
| WhatsApp white icon measured 1.98:1 against the configured green. Preview autoplay has no dedicated persistent pause control. | Medium | Manual accessibility/design review. The carousel remains development-only. |
| WhatsApp glow ignored reduced motion, app responses lacked nosniff, and Navbar had an unused import. | Low | Gated the glow with the existing motion-safe utility, added the header in local Next configuration, and removed the unused import. |

| Check | Status | Result |
| --- | --- | --- |
| Navigation and interaction | PASS | 63 internal resolved destinations, mobile menu, theme persistence, keyboard service selector, legal disclosure, Back to Top, development carousel, and timeline progression verified. |
| Production browser diagnostics | PASS | No captured production exceptions, hydration failures, console errors/warnings, or non-cancelled failed resource requests in the sampled runs. |
| Validation and delivery feedback | PASS | Mocked loading, duplicate suppression, success and retained error state verified. Compiled endpoint rejected invalid input and reported unavailable when delivery was disabled. No real inquiry was sent. |
| Accessible structure and reduced-motion fix | PASS | Sampled landmarks, control names, alt attribute presence, keyboard controls, target dimensions and motion behavior. |
| Full WCAG conformance and LinkedIn profile | NOT TESTED | Targeted checks only. LinkedIn rejected the automated request. |
| Dependency security | FAIL | 44 advisory matches in the installed runtime tree, including five critical. Standard npm audit could not run without an npm lockfile. |
| Build, TypeScript including unused checks, and `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Existing Next.js CLI incompatibility. |

**Modified files**  
`components/Navbar.tsx`, `components/ScrollToTop.tsx`, `next.config.mjs`, `QA_SECURITY_ACCESSIBILITY_REPORT.md`, and `QA_REPORT.md`.

**Remaining issues requiring manual review**  
Dependency release blockers, historic credential exposure, deployment header policy, WhatsApp contrast and approved motion controls, live mail delivery, and baseline lint tooling. No deployment was performed.

## Phase 16 — Final Website Regression and Production Readiness

**Readiness: NOT READY FOR PRODUCTION.** See [final release assessment](#final-release-assessment) for the page and Home-section matrices, prior evidence, commands, rollback and deployment checklist.

| Finding | Severity | Disposition |
| --- | --- | --- |
| Installed Next.js 16.2.12 still matches the critical advisories recorded in Phase 15. | Critical | Release gate remains open. No upgrade or destructive testing performed. |
| Current live apex again returned 404 for all seven inner pages, sitemap and both social share images. | High | Escalate deployed revision and edge/origin parity. WWW was unresolved in the sample. |
| Historical environment credential review and live inbox delivery remain unverified. | High | Owner-approved review and safe integration verification required. |
| Existing lint command is incompatible, and no npm test script exists. | Medium | Baseline tooling findings carried forward. |

| Check | Status | Result |
| --- | --- | --- |
| Fresh production build, strict TypeScript, and `git diff --check` | PASS | Exit 0. |
| Production preview and responsive regression | PASS | Started the fresh build over loopback. Eight canonical pages at five widths in both themes, for 80 cases. Verified Home order and gaps, sitemap, robots, images, project loading, legal dates and real 404. |
| Functionality and diagnostics | PASS | Theme/menu, selector, mocked form states, disabled delivery and invalid payload paths, timeline and development-only carousel. No captured production browser errors or non-cancelled network failures. |
| `npm.cmd run lint` and `npm.cmd test` | FAIL | Existing incompatible lint script and missing test script. |
| Live deployment and dependency clearance | FAIL | Live routes missing and critical installed-package advisory matches unresolved. |
| Live mail, field performance, full WCAG, Firefox and WebKit | NOT TESTED | Retained the limits and evidence from the earlier reports. |

**Modified files**  
`FINAL_QA_REPORT.md`, `QA_REPORT.md`. No application source or image edits during Phase 16.

No production deployment or sitemap submission was performed.

## Phase 17 — Safe Project Cleanup and Repository Optimization

### Inventory and disposition

| Class | Scope reviewed | Disposition |
| --- | --- | --- |
| Application source | `app/` (25 files), `components/` (91), `lib/` (15), `utils/` (1) | Preserved App Router pages, API handler, components, data, styles, and metadata. |
| Configuration and tooling | Next.js, TypeScript, Tailwind, PostCSS, legacy ESLint, shadcn configuration, package manifest, and lockfiles | Retained. Next.js headers and image configuration and the existing build pipeline are in use. Tailwind content paths and legacy lint tooling merit separate review. |
| Generated and local state | `.next/` (5,229 files), `node_modules/` (36,650), TypeScript build output, and `.idea/` (7) | Retained. The active development server and its cache stayed in place. Local IDE files are now ignored. |
| Documentation and evidence | README, AGENTS, and this report. Four captures under `docs/` | Retained. No duplicate first-party Markdown reports or separate license file surfaced. Dependency notices and third-party documentation were preserved. |
| Public assets | 97 images, SVGs, and other files. Source, CSS, metadata, and rendered paths sampled. | Asset hashes showed no byte-identical files within `public/`. Retained all assets, including alternate versions, approved portraits, project screenshots, icons, logos, and sharing assets. |
| Git and private data | Git history and index filenames, ignore rules, local environment and private directories | Retained. Checked filenames and template defaults without reading secret values. |

### Issues and decisions

| Issue | Severity | Evidence and resolution |
| --- | --- | --- |
| Stale Yarn backup | Low | `yarn.lock.backup` was untracked and unreferenced, matched the committed `yarn.lock` blob, and matched only 31 of the current 35 direct manifest selectors. Removed it after copying and verifying its SHA-256 outside the workspace. |
| Package manager ambiguity | Low | Yarn Classic's local integrity metadata and the active `yarn.lock` matched all 35 current selectors. Local scripts run through npm. Both lockfiles are tracked, the Bun lock also pins the current Next.js version, and no package-manager pin, CI workflow, or repository deployment install override settled the production choice. Retained both lockfiles and clarified setup in README. |
| Incomplete ignore coverage | Medium | Expanded `.gitignore` to cover local environment variants, IDE state, private files, temporary files, and backups. Kept `.env.example` addable with blank `EMAIL_USER` and `EMAIL_PASSWORD` defaults. |
| Historical credential risk | High | Git history contains `.env`. Its deletion was already staged at the start and the ignored local file remains. Historical values and exposure were not inspected. The owner still needs to confirm rotation and remediation. |
| Asset and component deletion candidates | Low | 48 public paths had no literal first-party source match. These can still be public URLs or retained originals. Four components lacked an importer in the scan. `CustomFormFIeld.tsx` and `SectionIntro.tsx` also carry existing workspace changes. Retain old public URLs and these components pending an explicit review. The apparent missing `Screen_Shot_01.jpeg` reference came from historical QA text. Three older screenshots remain staged-added and absent locally from the prior baseline. |
| Lint and test tooling | Medium | Existing `next lint` is incompatible with the installed Next.js CLI. Direct ESLint 10 requires flat configuration. No npm test script is defined. Carried forward both findings. |

### Files and size

- Modified `.gitignore`, `README.md`, and `QA_REPORT.md`. Removed only `yarn.lock.backup`.
- Comparable first-party files went from **66,904,403 bytes to 66,722,415 bytes** and **243 to 242 files**. Both measurements exclude Git history, dependencies, caches, local state, secret files, and the edited documentation and ignore rules. The removal reclaimed **181,988 workspace bytes (177.7 KiB)**. The recovery copy remains in Windows temporary storage. No system-wide disk savings are claimed.
- Git status outside the documented cleanup scope matched the baseline. Production source, SEO and build configuration, public assets, lockfiles, and staged user work were preserved.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| `npm.cmd run build` | PASS | Exit 0. Next.js 16.2.12 generated 16 of 16 static outputs and retained the dynamic inquiry route. |
| Strict TypeScript | PASS | `npm.cmd exec --offline -- tsc --noEmit --incremental false --noUnusedLocals --noUnusedParameters` exited 0. |
| `npm.cmd run lint` and direct ESLint | FAIL | Exit 1 for removed `next lint`. Exit 2 for missing ESLint flat configuration. Both were baseline issues. |
| `npm.cmd test` | FAIL | Exit 1 for missing script. An automated suite was **NOT TESTED**. |
| Local production routes and SEO | PASS | Loopback preview at port 3517. All eight page routes, robots, sitemap, favicon, and two share images returned 200. Unknown route returned 404. The eight pages had unique server-rendered titles and summaries, one H1 each, production canonicals, indexing directives, and parseable JSON-LD. Sitemap covered all eight pages. |
| Chrome responsive and interaction regression | PASS | 48 cases across eight pages, 390px, 768px, and 1440px, in both themes. Checked landmarks, overflow, fonts, and image decoding across 42 distinct rendered image URLs. Mobile menu and Escape, persistent theme selection, navigation targets, service preselection, and form validation passed. The development timeline advanced from zero to seven stages in the final run. No console warnings, errors, or failed requests were captured in that production run. |
| Safe inquiry paths | PASS | Synthetic invalid and valid requests with mail disabled returned 400 and 503 respectively, both with acceptance false. No real inquiry or email was sent. |
| Development-only testimonial carousel | PASS | Used the existing development server without changing its configuration. Four demo cards rendered and autoplay advanced one slide in view. |
| Ignore rules and `git diff --check` | PASS | Verified representative ignored paths and that the environment template remains addable. |
| Clean install, live email, external URLs, exhaustive animation and visual parity, and non-Chromium browsers | NOT TESTED | This phase used the existing installation and a local Chromium regression sample. No live deployment was made or retested. |

### Remaining manual review

Confirm the production install workflow before pruning a tracked lockfile. Review retired public image URLs and four locally unreferenced components before deleting them. Resolve the existing lint and test tooling separately. Credential remediation, dependency advisory review, live deployment parity, and real mail acceptance remain open. The [recorded production readiness](#final-release-assessment) remains **NOT READY FOR PRODUCTION**.

## Consolidated audit evidence

### Baseline inventory

This baseline records the existing working tree on 2026-12-07. The audit was read-only for application source. The production build regenerated local build artifacts.

#### Project structure

| Location | Purpose |
| --- | --- |
| `app/` | Next.js App Router pages, route handlers, metadata routes, root layout, and global styles. The root wraps the site in the shared theme provider and mounts the toast container and floating controls. |
| `components/` | Shared Navbar, Footer, SectionHeader, layout and button primitives, Contact form, project previews, testimonial carousel, development timeline, team cards, and route-specific feature components. |
| `lib/` | Typed company and SEO configuration, portfolio, services, team, About, technologies, legal publication data, testimonials, and validation. |
| `utils/`, `public/`, `docs/` | Utility code, static assets, and project QA evidence. |
| `package.json`, `next.config.mjs`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs` | Scripts and application/tooling configuration. |

The installed stack is Next.js 16.2.12, React 19.2.8, TypeScript 7.0.2, and Tailwind CSS 3.4.19. The audit used Node.js 26.13.1 and npm 11.20.0. The repository tracks both Yarn Classic and Bun lockfiles. There is no npm lockfile or package manager pin. npm was used to run the existing scripts against the installed dependencies. A clean dependency installation was outside this phase.

#### Route inventory

| Route | Source | Production output |
| --- | --- | --- |
| `/` | `app/page.tsx` | Static home page |
| `/about` | `app/about/page.tsx` | Static company page |
| `/contact` | `app/contact/page.tsx` | Static page with interactive inquiry form |
| `/privacy-policy` | `app/privacy-policy/page.tsx` | Static legal page |
| `/projects` | `app/projects/page.tsx` | Static portfolio listing |
| `/services` | `app/services/page.tsx` | Static service catalog |
| `/team` | `app/team/page.tsx` | Static leadership listing |
| `/terms-and-conditions` | `app/terms-and-conditions/page.tsx` | Static legal page |
| `/about/share-image` | `app/about/share-image/route.tsx` | Static share image |
| `/services/share-image` | `app/services/share-image/route.tsx` | Static share image |
| `/robots.txt` | `app/robots.ts` | Static metadata route |
| `/sitemap.xml` | `app/sitemap.ts` | Static metadata route |
| `/favicon.ico` | `app/favicon.ico` | Static icon |
| `/api/sendMail` | `app/api/sendMail/route.ts` | Runtime POST handler |
| Unmatched URL | Next.js fallback | Framework 404 |

There are no bracketed route segments or separate service, project, or team detail routes in the App Router inventory. Catalog and portfolio links use section anchors where applicable. Files under `public/` are served as static assets. There is one authored layout and no nested layouts. The contact handler validates inquiries and uses Nodemailer/Gmail. No CMS, database, or CRM integration was found in the audited application source. Delivery depends on server-side `EMAIL_USER` and `EMAIL_PASSWORD`, listed in `.env.example`. The audit did not inspect their values or send email.

#### Working-tree and validation baseline

Branch `main` at `c085312`. Before QA documentation edits, grouped `git status --porcelain=v1` showed 32 unstaged modifications, 18 staged additions, three staged additions missing from the working tree, one staged deletion, and 83 untracked entries (including collapsed directories). The pending work includes application files, assets, and documentation. `.env` is staged for removal from Git and a local ignored file remains present. The three staged additions missing locally are `public/assets/project/Screen_Shot_01.jpeg` through `Screen_Shot_03.jpeg`. The current build and literal asset scan reported no unresolved references to them.

| Check | Status | Observation |
| --- | --- | --- |
| `npm.cmd run build` | PASS | Exit 0. Compiled, type-checked, and generated 16/16 static outputs. `/api/sendMail` is the runtime route. The build reported the configured experimental TypeScript CLI option. |
| `npm.cmd exec --offline -- tsc --noEmit --incremental false` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Exit 1. Next.js treated `lint` as a directory because the installed CLI no longer provides this command. |
| `npm.cmd exec --offline -- eslint app components lib utils` | FAIL | Exit 2. ESLint 10 expects flat configuration. The project has legacy `.eslintrc.json`. |
| `npm.cmd test` | FAIL | Exit 1 for missing script. Automated suite execution is **NOT TESTED**. |
| Dependency inventory | PASS | Declared top-level dependencies resolved in the current installation. `npm ls --depth=0` listed five extraneous packages related to WASM/native tooling. |
| Asset and import checks | PASS | Build and TypeScript found no broken imports in their scope. A scan of 130 source/style files found no missing literal public asset references in the scanned patterns. |
| `git diff --check` | PASS | Exit 0 before documentation changes. |
| Browser and HTTP smoke | PASS | All eight pages, both share images, robots, sitemap, and favicon returned 200. GET to the POST-only inquiry endpoint returned 405. An unknown route returned 404. All 24 Chrome checks across 390px, 768px, and 1440px found an H1 and no document-width overflow at load. Interaction and theme-by-theme QA are outside this smoke check. |

#### Existing issues

| Severity | Finding | Follow-up |
| --- | --- | --- |
| High | Git metadata shows `.env` was tracked in history. Staging its deletion leaves earlier commits intact. No secret values were accessed, and exposure is unverified. | Confirm whether historical values are sensitive, were shared, or remain active. Rotate affected credentials as needed and coordinate any history cleanup separately. |
| Medium | Lint script and legacy configuration are incompatible with the installed Next.js/ESLint versions. | Restore working lint in a dedicated tooling change. |
| Low | No test script. Two tracked lockfiles and no package manager pin make clean-install intent ambiguous. The local dependency tree has five extraneous entries. | Confirm the supported install workflow before changing dependencies or lockfiles. |
| Low | Three staged assets have working-tree deletions. | Confirm intended index contents before committing. |

These findings existed when Phase 01 began. Phase 01 made no application changes. Live email delivery and a clean install remain unverified.

For Windows commands and the snapshot procedure, see [README.md](README.md#backup-and-rollback-strategy).

### Spacing comparison

#### Measurement scope

Measured the production build in Chromium at **390px**, **768px**, and **1440px**. All eight primary routes were inspected in Light Mode and Dark Mode. Measurements use CSS pixels and were taken after fonts loaded, with reduced motion for stable geometry. Each triplet below is mobile / tablet / desktop. Gaps are the prior block’s bottom edge to the next block’s top edge unless explicitly marked as padding. Values are rounded to the nearest pixel. The footer, Heroes, CTAs, development timeline, testimonial carousel, and project showcases retain their own approved spacing patterns. The illustrative testimonial is development-only and was absent from the production render.

| Route or element | Current measured values | Recommended values or action |
| --- | --- | --- |
| Home, standard outer section gap | 48 / 48 / 64 | Keep as a reference for equivalent main sections. |
| Home, About preview width and horizontal inset | Outer width 390 / 768 / 1152. Inset 16 / 16 / 16 per side. | Keep the current home container and component gutters. Several full-width wrappers set their gutters on inner children. |
| About, narrative section gap and gutters | Gap 48 / 48 / 64. Side padding 16 / 24 / 24. Outer width 390 / 768 / 1152. | Keep. |
| Services, top and bottom catalog wrapper padding | Top 24 / 32 / 32. Bottom 48 / 48 / 64. Side padding 16 / 24 / 24. | Keep the dedicated Hero-to-catalog transition and footer clearance. |
| Services, card internal spacing | 18 / 18 / 28 padding. 14 / 15 / 24 grid gap. 18 radius and 1 border. | Keep. Use these as the reference for this catalog only. |
| Projects, Hero-to-showcase separation | 24 / 24 / 40. Project-to-project grid gap 48 / 54 / 64. | Keep the tighter Hero handoff and the established showcase rhythm. |
| Team, Hero padding and leadership gutters | Hero top 28 / 28 / 45 and bottom 24 / 24 / 32. Leadership side padding 16 / 16 / 16. | Keep the compact Hero handoff. |
| Team, leadership to collaboration | **48 / 48 / 84 before the correction** | **48 / 48 / 64**, matching the regular section rhythm. The correction changes only the closing wrapper’s outer top margin. |
| Team, leadership card spacing | 16 internal padding, 24 grid gap, 18 radius and 1 border at all three widths. | Keep the portrait card’s compact layout and subtle surface shadow. |
| Contact, panel wrapper top spacing and gutters | Top 28 / 31 / 52. Side padding 16 / 16 / 16. Outer width 390 / 768 / 1152. | Keep dedicated header spacing and form alignment. |
| Privacy Policy and Terms, heading-to-document spacing | Both routes 22 / 23 / 32. Header width 358 / 734 / 1104. Desktop article width 784. | Keep identical legal page treatment and the narrower article measure. |
| Standard shared SectionHeader on Home, About, Services | Title size 26 / 34 / 48 at weight 700. Title-to-description spacing 24. Description line height 23 / 24 / 27. | Keep. Preserve the Hero and split variants for their individual layout needs. |
| Page typography | H1s span 30–36 / 34–44 / 48–56 with weights 600–750. Legal body 16px with 28.48px line height. Contact body sample 15px with 24px line height. | Keep page-specific H1 hierarchy and readable body line heights. |
| Action controls and icons | Generic sampled actions 44 high, 16 horizontal padding, 6 radius and 16px arrow. Contact submit 50 high, with a 17px icon. | Keep distinct actions and the existing button primitives. |
| Theme surfaces | Main canvas white / navy and primary ink navy / off-white. Sampled About, Services and Team cards use 1px outlines with component-specific shadows. | Keep theme tokens. Light and dark showed identical measured block geometry and no document-width overflow at the sampled widths. |
| Shared footer container on all eight routes | Outer width 390 / 768 / 1152. Side padding 16 / 17 / 24. | Keep. The shared footer aligns consistently across routes. |

#### Disposition

One verified spacing inconsistency was corrected in `app/team/team-closing.module.css`. The closing wrapper now uses 48px below the leadership section through tablet and 64px from the existing 1024px desktop breakpoint. Its contained sections retain their own spacing and layout.

This audit used viewport emulation and computed styles. It did not include physical-device testing, exhaustive animation and interaction checks, or visual certification at every viewport width.

### SEO and crawlability evidence

#### Rendered HTML results

The audit parsed the initial production HTML served locally for each public page, independently of client hydration. Indexability below describes the production configuration and local response, not current search-engine indexing. The site was not deployed as part of this audit.

| Page URL | Title | Meta description | H1 | Canonical URL | Indexability | Structured data | Issues | Fixes | Testing status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | FinalTry Innovations \| Software Development Company in BD | FinalTry Innovations is a software development company in Bangladesh offering mobile app development, web development, e-commerce, and custom software solutions. | Building Smart Software for Growing Businesses | `https://finaltryinnovations.com` | Index, follow | Organization, corporate WebSite, and a separate portfolio WebSite entity | Missing canonical, Open Graph, and Twitter/X metadata | Added the root canonical and Home social-preview tags using the existing title and description | PASS after fix |
| `/about` | About FinalTry Innovations \| Software Company in Bangladesh | Learn about FinalTry Innovations, a software development company in Cumilla, Bangladesh, building digital products and custom software since 2025. | About FinalTry Innovations | `https://finaltryinnovations.com/about` | Index, follow | AboutPage referencing the company and site | None found | None | PASS |
| `/services` | Software Development Services in Bangladesh \| FinalTry Innovations | Explore FinalTry Innovations' software development services in Bangladesh, including custom software, web development, Flutter mobile apps, e-commerce, UI/UX design, and SEO. | Software Development & Digital Services | `https://finaltryinnovations.com/services` | Index, follow | CollectionPage with ItemList and six Service entities | None found | None | PASS |
| `/projects` | Software & Web Projects \| FinalTry Innovations | Explore software projects by FinalTry Innovations in Bangladesh, including websites, e-commerce platforms, Flutter mobile apps, and custom business software. | Our Software & Web Projects | `https://finaltryinnovations.com/projects` | Index, follow | Three WebSite entities describing distinct showcased websites | None found | None | PASS |
| `/team` | Meet Our Leadership Team \| FinalTry Innovations | Meet the leadership team at FinalTry Innovations, combining Flutter mobile app development, full-stack software engineering, product strategy, digital marketing, and business operations in Bangladesh. | Meet the Team Behind FinalTry Innovations | `https://finaltryinnovations.com/team` | Index, follow | CollectionPage and three Person entities with company references | None found | None | PASS |
| `/contact` | Contact FinalTry Innovations \| Discuss Your Software Project | Contact FinalTry Innovations in Cumilla, Bangladesh, to discuss your mobile app, website, e-commerce, custom software, UI/UX design, or SEO project. | Contact FinalTry Innovations | `https://finaltryinnovations.com/contact` | Index, follow; service-prefill URLs canonicalize to the same page | ContactPage and nested ContactPoint | None found | None | PASS |
| `/privacy-policy` | Privacy Policy \| FinalTry Innovations | Learn how FinalTry Innovations collects, uses, protects, and manages personal information when you visit our website or contact us about our software development services. | Privacy Policy | `https://finaltryinnovations.com/privacy-policy` | Index, follow with the approved production configuration | WebPage referencing the company and site | None found | None | PASS |
| `/terms-and-conditions` | Terms & Conditions \| FinalTry Innovations | Read the terms governing the use of the FinalTry Innovations website, software development inquiries, service agreements, intellectual property, and business communications. | Terms & Conditions | `https://finaltryinnovations.com/terms-and-conditions` | Index, follow with the approved production configuration | WebPage referencing the company and site | None found | None | PASS |

#### Content and technical review

- All eight HTML documents declare `lang="en"`, have distinct titles and descriptions, and contain one primary H1 and a logical sequence of subordinate headings. The Terms document uses numbered H2 sections without an artificial requirement for H3s. Main landmarks and applicable sections, articles, lists, forms, and navigation are present.
- The reviewed main-content links have accessible text or names. Rendered image elements had alt attributes, and project background previews use labelled image roles. The audit combined attribute checks with source review of representative image and link purposes.
- Home introduces the company and its capabilities; Services expands the six offerings; Projects presents the existing work; About, Team and Contact serve distinct company, people and inquiry intents. The short Home service and portfolio previews intentionally reuse approved summaries. No duplicate indexable page or contradictory canonical was identified.
- Bangladesh is supported by the company configuration and business copy. Cumilla appears where relevant, including About and Contact and the existing Organization data. The review made no inference about foreign markets from portfolio work and added no keyword stuffing, location claims, or legal copy.
- Open Graph and Twitter/X title, description and format are present after the Home fix. About and Services use their existing large-image assets; both image endpoints returned HTTP 200. The other pages use existing or explicit summary cards without assigning unrelated imagery. Social platform preview rendering, live indexing, rankings and rich-result eligibility were outside this local check.
- JSON-LD parsed successfully on each page. The audit checked rendered types and distinct IDs within a document. Shared references and client project entities were preserved. This was a rendered-output review, not certification by a third-party schema validator.

#### Other public routes

| Route | Observed response | SEO treatment |
| --- | --- | --- |
| `/robots.txt` | 200, text | Production crawl instructions, including sitemap reference. |
| `/sitemap.xml` | 200, XML | Contains the eight public canonical page URLs. |
| `/favicon.ico` | 200, icon | Browser asset. |
| `/about/share-image`, `/services/share-image` | 200, PNG | Existing Open Graph and Twitter/X image assets. |
| `/api/sendMail` | 405 on GET | Form endpoint. No POST or real lead submitted for SEO QA. |
| Unknown URL | 404 | Existing framework fallback, outside the sitemap. |

There are no public individual Team, Service, or Project detail routes in the App Router inventory. The published portfolio and catalog destinations are existing anchors.

#### Phase 13 — Technical SEO and crawlability

The configured production origin is `https://finaltryinnovations.com`, as set in `lib/site.ts` and used by Next.js metadata and the sitemap. Live observations below were collected on 2026-12-08 and describe the deployed response independently of the workspace build.

##### Source and local production output

| Check | Status | Evidence |
| --- | --- | --- |
| Canonicals, sitemap, and indexability | PASS | All eight canonical paths served direct HTTP 200. The initial HTML contained the corresponding self-canonical and `index, follow` with no conflicting X-Robots-Tag in the sampled build. The XML sitemap contained the same eight production URLs, and robots.txt allowed access and advertised the sitemap. |
| Internal crawl and orphan pages | PASS | Parsed the initial server HTML without relying on client rendering. All 62 distinct internal hrefs, including query-string and fragment destinations, resolved without an unexpected redirect or a missing anchor. Each non-home page had an incoming link from a different page. |
| URL normalization and 404s | PASS | `/about/` redirects once to the slashless route. Case variant `/ABOUT`, `/index.html`, and an unknown path returned real 404 responses with noindex. Service-prefill parameters return 200 and canonicalize to `/contact`. |
| Rendered content and media | PASS | All eight initial HTML responses contained their main heading, readable content, and metadata. The favicon and both social share image routes returned 200 with an image content type. |
| JSON-LD | PASS for existing markup | Parsed the Organization and corporate WebSite, AboutPage, Services CollectionPage/ItemList with six Service entities, Team CollectionPage with three Person entities, ContactPage with ContactPoint, and legal WebPage entities. Portfolio WebSite entities correspond to visible client showcases. The audit found no ProfilePage, BreadcrumbList, SoftwareApplication, Article or BlogPosting markup. There are no standalone profile or editorial routes, the breadcrumb UI was removed previously, and app previews do not establish current app-store availability. No new schema or review claims were added. |
| Development and preview indexing | PASS after fix | Before the change, ordinary Next.js development could be treated as indexable by the shared flags, and the preview sitemap still listed six noindex core pages. `NODE_ENV=development` now uses the existing noindex and crawler-blocking path. Development and flagged Vercel previews return an empty sitemap. Source configuration tests covered development, preview, and production, including the legal robots metadata. A deployed staging URL was unavailable. |
| Search Console and analytics | No integration observed | Reviewed package and application sources for verification tags and analytics loaders. Google Search Console mentions are service copy. The sampled live Home had no search-verification tag or common analytics loader marker. DNS-based or dashboard ownership, injected scripts beyond the sampled response, and account configuration were **NOT TESTED**. |

##### Live production responses

| Probe | Observed result | Assessment |
| --- | --- | --- |
| Apex HTTP and HTTPS | HTTP redirects once with 301 to HTTPS. The final homepage returns HTTP 200. | HTTPS enforcement works for the apex in this sample. |
| WWW HTTP and HTTPS | Both could not resolve in the audit environment. | No live WWW redirect could be tested. Confirm DNS and canonical host handling with the deployment owner. |
| About, Services, Projects, Team, Contact, Privacy Policy, Terms and Conditions | All seven returned HTTP 404 directly on the live apex. | **High priority.** The local production build serves these routes. Confirm which release the production origin is serving before making any crawler or submission changes. |
| Trailing slash | Live `/about/` returned 308 to `/about`, which returned 404. | Slash normalization works on the sampled variant, but its target is missing live. No loop observed. |
| Sitemap and robots | Live sitemap returned 404. Live robots.txt returned 200 text/plain. The captured body contained Cloudflare content-signal comments and no detected Sitemap, Allow or Disallow directives. | Verify that the intended robots and sitemap reach the production origin through the edge. |
| Favicon and Open Graph images | Favicon returned 200. Both expected share-image endpoints returned 404. | Consistent with the missing live routes. |
| Homepage metadata and content | The sampled homepage returned older one-page content and the title “FinalTry Innovations”. No canonical, Open Graph, robots meta, or JSON-LD appeared in that response. | The live homepage differs from the audited workspace build. |
| Unknown URL | Returned HTTP 404. | No soft 404 observed in this sample. |

No live configuration was modified and no sitemap was submitted. Confirm the deployed revision and edge configuration, then rerun the live URL, metadata and sitemap checks once the intended release is available. A crawler must be able to fetch a page to read an HTML noindex directive, so private staging should also use deployment access controls where available. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

### Performance evidence

#### How it was measured

Tested the existing and updated local Next.js production builds with the installed Chrome binary through DevTools Protocol. Desktop used 1440×900 at DPR 1, no artificial CPU or network throttle. Mobile used 390×844 at DPR 2, 4× CPU slowdown, 150 ms latency, 200,000 bytes/s download and 93,750 bytes/s upload. Disabled the browser HTTP cache. Each table cell combines two navigations per route and profile. Observed paint, layout-shift and long-task entries through the load event plus a 1.3-second settling window. Timings are lab samples from this workstation, not real-user data. The long-task column sums work above 50 ms after FCP within that observation window; it is a TBT-style proxy, not Lighthouse TBT.

No Lighthouse CLI or installed testing tool was available. Lighthouse score and Lighthouse-specific audits are **NOT TESTED**. INP and real-user field data are **NOT TESTED**. No interaction dataset or field source was available to verify the 200 ms target.

#### Baseline

Each value is a two-run range. Time measurements use seconds except the long-task column.

| Route | Profile | FCP | LCP | CLS | Long-task blocking (ms) | Load event |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Home | Desktop | 0.36–0.56 | 0.57–0.80 | 0.0006 | 54–237 | 0.42–0.62 |
| Home | Mobile | 1.69–1.80 | 2.34–2.54 | 0.0037 | 779–1246 | 12.15–13.73 |
| Projects | Desktop | 0.50–0.59 | 0.97–1.19 | 0.0006 | 0 | 1.00–1.18 |
| Projects | Mobile | 0.84–0.92 | 0.84–0.92 | 0–0.0037 | 36–106 | 84.35–87.39 |
| Team | Desktop | 0.30–0.35 | 0.97–1.02 | 0.0006 | 0 | 0.29–0.35 |
| Team | Mobile | 1.35–1.36 | 1.98–2.13 | 0–0.0038 | 280–304 | 2.54–2.68 |
| Contact | Desktop | 0.27 | 0.27 | 0.0006 | 0–3 | 0.26–0.80 |
| Contact | Mobile | 1.24–1.69 | 1.24–1.69 | 0.0004–0.0037 | 580–833 | 3.23–11.45 |

Home's hero background was the desktop and mobile LCP candidate. Projects' desktop LCP candidate was the Job Result BD screenshot; the mobile candidate was Hero description text. Team and Contact typically reported their H1 as LCP. Every sampled CLS was below 0.1. One Home mobile LCP was above the 2.5-second target.

#### Verified issue and correction

Projects fetched two far-below-the-fold backgrounds immediately. Zinnia BD's original is 10,345,827 bytes and Islamic Marriage USA's original is 1,687,912 bytes. The updated listing delays only these two requests until the images are within 640px of the viewport. Chrome verified the original URLs loading when scrolled into range, their availability without JavaScript, and eager loading of the Job Result BD LCP candidate. The existing image geometry, accessible labels and hover animation are retained. The three original Team portraits, both deferred backgrounds and the Job Result BD preview matched their Git index bytes after the change.

##### Projects retest on equivalent profiles

| Profile and metric | Before | After |
| --- | ---: | ---: |
| Desktop initial transfer, two-run range | 14.97 MB | 2.94–3.11 MB |
| Mobile initial transfer, first run | 14.92 MB | 2.89 MB |
| Desktop load event, median | 1.09 s | 0.61 s |
| Mobile load event, median | 85.87 s | 15.82 s |
| Desktop FCP | 0.50–0.59 s | 0.38–0.65 s |
| Desktop LCP | 0.97–1.19 s | 0.70–0.93 s |
| Mobile FCP and LCP | 0.84–0.92 s | 1.23–1.70 s |
| Desktop CLS | 0.0006 | 0.0006 |
| Mobile CLS | 0–0.0037 | 0–0.0037 |
| Desktop long-task proxy | 0 ms | 0 ms |
| Mobile long-task proxy | 36–106 ms | 157–498 ms |

The first mobile transfer dropped by about **81%**, and the median load event dropped by about **82%**. Mobile FCP/LCP and observed long-task blocking were slower in the two retests. Both retest LCP samples still met the 2.5-second target. These results support an initial-transfer and load-completion improvement. Two runs per profile do not establish a stable LCP or interactivity gain. Other baseline routes were not retimed because the change is scoped to Projects.

#### Asset, network, and tooling audit

| Area | Observation |
| --- | --- |
| JavaScript transfer | Baseline desktop Home, Projects, and Team each recorded about 528 kB transferred and 1.92 MB decoded JS during the window. Contact recorded about 530 kB transferred and 1.92 MB decoded. Resources can include Next.js route prefetch as well as initial route code. The project-wide build contained JS chunks up to 612 kB decoded. In the Projects retest the added observer accounted for roughly 0.9 kB of additional desktop JS transfer in the sampled navigation. |
| Unused code | A separate Home-load Chrome coverage sample found about 1.21M zero-hit source offsets out of 1.84M JS offsets across 14 scripts and about 79.7k unhit CSS offsets out of 116.3k tracked offsets. These figures are source offsets, not compressed bytes or an estimate of safely removable code. Interactive and below-fold styles can be unused in one navigation and needed later. |
| Render blocking and fonts | Chrome marked three or four same-origin CSS resources as render blocking across the sampled routes. Five same-origin WOFF2 files totaled about 102 kB transferred per sample. Roboto and Barlow are already served through Next Font. Existing type and font preload behavior were retained. |
| Images and responsive delivery | Team portraits use dimension-stable Next Image containers, a responsive sizes list and lazy loading below the Hero. Portfolio already includes WebP storefront derivatives and original PNG/JPEG-backed backgrounds. The two large deferred backgrounds are unchanged, and no remaining LCP image was made lazy. |
| WebP and AVIF | The existing WebP assets demonstrate a viable approach for non-original delivery assets. Further WebP or AVIF derivatives would need a measured quality comparison on detailed screenshot text and portraits. No new encodings were created in this phase. |
| Scripts and repeated requests | No analytics script appeared in these sampled traces. Contact was the only audited route with an external asset origin in the traces, the previously documented phone flag host. No duplicate exact resource URLs appeared within the observed navigations. |
| Animation performance | Approved reveal, timeline, and screenshot animation code was retained. The scroll-triggered request path was exercised. Load-window long tasks were measured; frame pacing, GPU use and sustained interaction latency were not profiled. |
| Local compression and caching | The local Next server returned gzip for HTML and sampled JS when requested. The hashed JS and WOFF2 carried a one-year immutable policy, HTML carried shared-cache directives, and the original Zinnia PNG was served with `public, max-age=0`. Live CDN compression, caching and real-user performance remain unverified. |

#### Validation and outstanding work

The production build, standalone TypeScript, and `git diff --check` passed. The existing `next lint` command remains incompatible with the installed Next.js CLI. Lighthouse 90+, INP 200 ms, field Core Web Vitals, and live delivery behavior remain unverified. Home mobile LCP and main-thread blocking warrant further measurement under a repeatable Lighthouse or field setup. No deployment was performed.

### Accessibility and security evidence

#### Scope and release decision

Tested the local production build across all eight public pages in Chromium at 320px and 1440px in both themes. Tested the existing development-only carousel separately. The deployment itself was only sampled with read-only HTTP requests. No real mail, message, or lead was sent, and no exploit or destructive test was executed.

**Security release blocker:** the installed Next.js 16.2.12 matches five critical advisories. The registry match indicates affected versions. It does not establish that the specific attack prerequisites are present on the deployed host. Verify the actual deployed dependency, routes and hosting configuration, then plan a reviewed upgrade and rerun the build and regression tests before release.

#### Functionality

| Check | Status | Observed result |
| --- | --- | --- |
| Internal links | PASS | 63 distinct resolved internal destinations including anchors and contact queries, across initial production HTML. All returned 200 and any targets named by fragments existed. Email and telephone link schemes were present; no call or message was initiated. |
| External links | PASS for reachable handoffs | Ten of eleven direct HTTPS destinations returned 200; LinkedIn returned 999 and its profile remains **NOT TESTED**. No third-party account or checkout operation was attempted. |
| Navigation, preference and controls | PASS | Mobile menu opened and closed with Escape, restoring focus. Theme selection persisted after reload. Contact service preselection and keyboard selection passed. Mobile legal contents opened, navigated to a target and closed. Back to Top moved instantly with reduced motion. |
| Testimonials | PASS in development | Verified autoplay, mouse drag and emulated touch swipe. Production keeps illustrative feedback outside the public build. |
| Motion and rendering | PASS for sampled interactions | Development timeline advanced from one to seven reached stages. Chromium captured no page exceptions, console warnings or errors, or non-cancelled failed resource requests in the production interaction run. No hydration failure was observed. |
| Inquiry form validation and states | PASS with mocks | Required validation prevented requests. The sending state disabled submit, and repeat clicks generated one mocked request. Mocked rejection preserved entered values and displayed an error. Mocked acceptance displayed success. The compiled endpoint rejected an invalid payload with 400 and returned 503 with acceptance false for valid input while delivery was intentionally disabled. Live delivery remains **NOT TESTED**. |

#### Accessibility sampling

| Check | Status | Observed result |
| --- | --- | --- |
| Landmarks, accessible names and images | PASS | All eight pages had one main landmark and one main H1, plus shared navigation and footer. Sampled visible controls had names and all image elements had alt attributes. Meaningful portrait/project alternatives were reviewed in their source and rendered pages. |
| Focus, labels and targets | PASS for sampled controls | Keyboard-operated menu and service selector, focus return after Escape, field labels and announced validation states verified. Sampled enabled buttons and disclosure summaries met the 24px minimum dimension in both tested viewports. Inline-link spacing exceptions and all input hit areas were outside this sampler. [WCAG 2.2 target size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Theme contrast | FAIL for one sampled icon | Canvas text and navbar text measured at least 17.74:1 in the sampled themes. White WhatsApp glyph against its configured flat green base measured 1.98:1. Review the visual identification of this icon-only control before changing brand colors. Gradient, image and hover-state contrast were not exhaustively measured. |
| Reduced motion | PASS after fix for the shared WhatsApp glow | The pulse previously ran with reduced motion. Added motion-safe gating and verified no animation under reduced motion and the existing pulse in normal motion. |
| Pause/stop/hide | Manual review | The development testimonial automatically advances and can pause by hover/focus or reduced motion, but has no dedicated persistent pause control. Also review whether any approved looping decorative animation needs a page-level control for applicable WCAG use cases. Keep the preview gate and obtain design approval before adding controls. [WCAG 2.2 pause, stop, hide guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) |

This was targeted testing against relevant WCAG 2.2 AA criteria. Screen-reader coverage, full contrast and focus audits, and conformance certification were **NOT TESTED**.

#### Security

| Finding | Severity | Evidence and disposition |
| --- | --- | --- |
| Installed dependency advisory matches | Critical | Standard `npm audit` is blocked by the missing npm lockfile. An npm public advisory endpoint check against 163 installed runtime-tree package names (excluding extraneous packages) matched 44 advisories: 5 critical, 15 high, 23 moderate, and 1 low. All critical matches were against installed Next.js 16.2.12. The installed tree also shows dependency-resolution anomalies under npm, so reconcile the supported lockfile workflow before relying on an exhaustive supply-chain result. No forced upgrade or exploit reproduction. |
| Historically tracked environment file | High | Git metadata confirms previous tracking and an existing staged deletion. Current ignore rules cover environment files. No credentials or historical file contents were read. The deployment owner should confirm exposure and rotate active credentials through the approved secret store. |
| Server request validation and ownership | PASS for tested behavior | Verified the failure status paths above. Source review confirmed Zod field validation, origin checking, bounded JSON, fixed recipient, plain-text SMTP body, and process-local rate limiting and replay protection. Distributed enforcement and live SMTP were not tested. No admin/CMS or privileged routes are present in the route inventory. |
| Client secret and link scans | PASS with limits | 162 source/build files were scanned for common token signatures, public environment names and client SMTP-variable references. No hits for the sampled patterns. Rendered new-tab links used noopener. A pattern scan does not prove the absence of secrets and did not access Git blob contents or environment values. |
| HTTPS and response headers | Medium | Live apex HTTP returned 301 to HTTPS. The sampled live response lacked the reviewed HSTS, CSP, framing, referrer, permissions and nosniff headers. Added `X-Content-Type-Options: nosniff` in local app configuration and verified it on the production build. Review other policies with the deployment owner before enforcing them because they can affect legitimate resources and embeds. The live edge was unchanged. [Header reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options) |

Critical advisory references for the installed version:

- [GHSA-p293-qw3h-jr36](https://github.com/advisories/GHSA-p293-qw3h-jr36)
- [GHSA-2xp9-vwfh-vxw4](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4)
- [GHSA-vcvr-r3jv-pc5j](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j)
- [GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw)
- [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr)

High-severity registry matches also appeared for the installed tree's zod, postcss, nanoid, source-map-js, sharp, nodemailer, and picomatch packages. Review actual execution paths and supported patched versions separately. Existing code uses Next image optimization and share-image routes, so those prerequisites deserve specific review.

#### Code quality and validation

- Removed one verified unused Navbar import. TypeScript with `--noUnusedLocals --noUnusedParameters` passed afterward.
- Scanned production source for debug console calls and reviewed legacy form/heading references and runtime dependency use. No debug logging was found in the scan. No dead-code purge, dependency removal, or shared refactor performed.
- Production build, standalone TypeScript, and `git diff --check` passed. The existing `next lint` command still fails on the installed Next.js CLI.

Changed only `components/Navbar.tsx`, `components/ScrollToTop.tsx`, `next.config.mjs`, and the QA documents. No deployment was performed.

### Legal publication and operational review

The company confirmed approval and legal review for both documents. Their approved effective and last updated dates are 2026-12-07. The table records the website audit and operational follow-ups for the company.

#### Source and deployment audit

| Area | Finding from the repository | Confirmation needed before publication |
| --- | --- | --- |
| Business identity | The public name is FinalTry Innovations. Site configuration lists Cumilla, Bangladesh, established 2025, the production domain, business email, and phone. | Verify the legal person or entity responsible for processing and any address or contact disclosures required by law. No registration or street address was verified. |
| Forms | One corporate inquiry form on `/contact` collects full name, email, optional phone or WhatsApp number, selected service, and message. Service-specific links preselect the service. No separate quote, demo, consultation, newsletter, login, account, or upload form was found. | Confirm how staff use these fields in follow-up, which fields are necessary, and what additional information people share by email, phone, WhatsApp, or during project intake. |
| Processing purposes | The form sends JSON to `/api/sendMail`. The endpoint uses Nodemailer with Gmail to forward submissions to the configured business inbox. No separate inquiry database is referenced by the route. | Confirm live SMTP setup, response workflow, possible onward sharing, mailbox access, and processing roles. Confirm hosting and email provider agreements. No live inquiry was submitted during this audit. |
| Cookies and storage | The existing `next-themes` integration stores the theme preference in browser local storage. No analytics SDK, advertising pixel, or marketing consent flow was found in the corporate site source. | Check a production request trace, response cookies, edge/CDN injections, storage keys and lifetimes, and production provider settings. Separately assess any future analytics, tracking, or marketing consent. |
| Accounts, files, and payments | No corporate-site account backend, file-upload endpoint, or checkout/payment processing was found. Portfolio descriptions of those functions refer to other projects. | Map proprietary products and client platforms separately, including any payments, uploads, children’s data, or project-specific notices. |
| Infrastructure and transfers | Gmail is configured for form delivery. Next.js analytics tooling and a deployed hosting region were not verified. The repository includes preview-environment flags, which do not establish the live host, region, CDN, logs, or contract terms. Fonts are configured through `next/font`. | Identify hosts, CDN, mail processors, logs, backups, subprocessors, actual storage/processing jurisdictions, data classifications, and applicable transfer safeguards. Do not infer residency from provider names. |
| Logs, retention, and deletion | There is no corporate-site retention schedule or automated requester deletion workflow in source. The endpoint uses short-lived in-memory hashes for rate limiting and duplicate request handling. | Document hosting logs, inquiry and project record retention criteria, mailbox and backup deletion procedures, and legal holds. |
| Security implementation | The Contact flow uses server-side validation, a 32 KiB limit, same-origin checks, plain-text mail, environment-based SMTP credentials, rate limiting, and idempotency within one server process. The form verifies acceptance before confirming success. During Contact Phase 03 QA, Gmail rejected an authentication-only check with the local settings. | Confirm and test live SMTP authentication and inbox delivery, mailbox permissions, breach procedures, and any deployment-level abuse controls. Revoke any historic mail credentials that were committed in Git and configure a replacement through deployment secrets. |
| Rights and accountability | The listed business inbox is available for inquiries. A formal request or complaint handling workflow was not verified. | Assign an owner, define identity verification, response timelines, required notices, request records, rights and complaint channels, and any audit or officer obligations that apply. Verify special rules for children, sensitive data, and client projects. |
| Commercial terms | This draft defers fees, changes, acceptance, ownership, support, refunds, and liability to applicable agreements and law. | Approve the commercial language, standard contract alignment, consumer protections, governing law, jurisdiction, and dispute clauses. Verify authority to publish any client assets or testimonials. |
| Sign-off and dates | The company confirmed approval and qualified legal review for both final documents. Both effective and last updated dates are 2026-12-07 in `lib/legal.ts`. | Review future revisions and record their approved revision dates before publication. |

#### Bangladesh legal sources reviewed

- The authoritative Bengali text identifies the Personal Data Protection Act, 2026 as Act No. 63 of 2026, dated 10 April 2026. Section 1(3) deems most provisions effective from 6 November 2025. Sections 23 and 31–35 instead depend on a Gazette-appointed date after the 18-month period following issuance. Section 44 repeals the 2025 ordinance and its February 2026 amendment, subject to savings. [Official Act](https://bdlaws.minlaw.gov.bd/act-details-1692.html) · [Official Gazette record](https://dpp.gov.bd/bgpress/index.php/document/get_extraordinary/61156)
- Review the lawful grounds and disclosure requirements in sections 5–9, rights in sections 10 onward, processing and transfer classification under section 29, the complaint provision in section 31, and subordinate rules and regulations under sections 41–42. The law distinguishes request handling from the commencement of the relevant statutory enforcement provisions. The official materials reviewed did not establish a later amending Act, applicable implementing instruments, or a commencement notice for the delayed sections. A local legal reviewer should recheck the current Gazette, regulator procedures, and the binding Bengali text before publication. [Processing provisions](https://bdlaws.minlaw.gov.bd/act-1692/act-chapter-print-2694.html) · [Rights provisions](https://bdlaws.minlaw.gov.bd/act-1692/act-chapter-print-2695.html) · [Transfer provisions](https://bdlaws.minlaw.gov.bd/act-1692/act-chapter-print-2699.html)
- Confirm and document a lawful ground for each real processing purpose, including general inquiries, quote requests, project communications, provider logs, and any disclosures. Counsel should decide whether a purpose-specific notice or consent mechanism is required. No blanket consent was added.
- No verified foreign targeting, visitor monitoring, or client processing arrangement in this repository establishes the applicability of a foreign data protection regime. Review actual markets and contracts with counsel. Separately assess provider locations and cross-border handling under Bangladesh law. No compliance certification is claimed.

#### Publication workflow

1. Resolve the material factual and legal items above and update both document drafts.
2. Obtain company approval and qualified legal review. Set both approval records in `lib/legal.ts` with approved dates.
3. Verify the resulting production output initially on a noindex staging deployment. Check the footer, reciprocal links, inquiry notice, dates, canonical URLs, and structured data.
4. When the approved build is published in production, confirm index/follow and both sitemap entries. Drafts can be reviewed locally using `npm run dev`.

### Implementation history and approved decisions

- **About.** The company story records the founder’s return to Cumilla, Zacai’s previous Google Play publication, collaboration with Rifat on Job Result BD, and the company’s 2025 founding. The approved sequence is introduction, journey, brand philosophy, mission and values, business model, future vision, and final CTA. Keep historical app status distinct from present download availability. Preserve factual naming discrepancies for company review rather than silently revising content.
- **Services.** The catalog presents six services using stable anchors. Detailed capabilities stay in `lib/service-details.ts`. Related projects, technology stack, and process stay in their appropriate parts of the site. The former Services FAQ is retained below as editorial history only. Service inquiries use canonical service identifiers with a Contact fallback.
- **Team.** The approved leadership associations are MD. SAYMON as Founder & CEO, SHABBIR HOSSEN RIFAT as Co-Founder & CTO, and MD. AL AMIN as Head of Operations. The listing uses anchored profiles, Person records, and responsive Next.js images. No individual ProfilePage route or higher-resolution approved portrait was found. Retain the source-to-member mapping and original crops.
- **Contact.** The site renders the introductory heading, company details, and an inquiry form. `POST /api/sendMail` accepts `name`, `email`, optional `phone`, `service`, and `message`. Tests with the actual handler and loopback SMTP verified acceptance, rejection, throttling, origin/media-type checks, the 32 KiB request limit, and concurrent replay handling. The app uses a process-local idempotency cache and rate limits. No separate lead database exists. Provider acceptance and production inbox delivery remain separate checks.
- **Projects.** The redesigned hero and stacked mobile layout preserved existing desktop showcase structure and source assets. Portfolio items use listing anchors, with the approved Islamic Marriage USA entry replacing Echo Estate after the captured baseline. Original app screenshots and display-frame behavior are retained. Compare against the historical [desktop capture](docs/projects-phase-01/showcase-1440.jpg) and [mobile capture](docs/projects-phase-01/showcase-390.jpg) when investigating layout regressions.
- **Footer.** Shared company identity, navigation, service anchors, contact, social, and legal links remain in the compact footer. The original Chrome desktop implementation comparison measured 639.77px before and 358.48px after at 1440 × 900 in Dark Mode. This is historical evidence rather than a current footer height requirement.
- **Legal.** Both documents have recorded company approval, legal review, and effective and last updated dates of 2026-12-07. Production build publication is approval-gated, and staging remains noindex. Confirm actual deployment, provider, retention, and rights-handling details separately.
- **Earlier cleanup.** Removed confirmed unused local logic and styles. Original and alternate approved assets, publicly addressable candidates, uncertain user backup material, and dependencies were retained. Older reports reflect the source state at the time, including routes and portfolio entries that changed later.

#### Original portrait inventory

Each approved source is a 1,600 × 2,000 PNG (4:5). No higher-resolution or alternate approved portrait files were found under `public`. The earlier About implementation report names 11.PNG, 12.PNG, and 13.PNG as references; those files were not found among public assets.

| Member | Original source | Exact size | Existing focal position |
| --- | --- | ---: | --- |
| MD. SAYMON | `public/assets/images/team/FinalTry_Team_Portrait_01.png` | 2,742,836 bytes | 50% 35% |
| SHABBIR HOSSEN RIFAT | `public/assets/images/team/FinalTry_Team_Portrait_02.png` | 2,381,923 bytes | 50% 30% |
| MD. AL AMIN | `public/assets/images/team/FinalTry_Team_Portrait_03.png` | 2,374,967 bytes | 50% 38% |

The existing cards use Next.js Image with lazy loading, a responsive `sizes` attribute, `fill`, and `object-cover` in a reserved 4:5 frame, with a name-and-role alternative text. The local originals are the source for runtime optimization. Preserve the original files, focal points, proportions, and individual mappings in subsequent work.

#### Archived Services listing FAQ copy

These questions and answers are retained here for editorial reference after removal of the unreferenced Services FAQ renderer. They are excluded from the page and structured data.

- **What services does FinalTry Innovations provide?** We provide custom software development, web design and development, mobile app development, e-commerce solutions, UI/UX and brand design, technical SEO, and organic digital marketing services.
- **How much does it cost to develop a website or mobile application?** Development costs depend on the requirements, features, complexity, and scope. Contact us with your requirements for a customized quotation.
- **How long does a software development project take?** Timelines depend on the scope and technical requirements. We discuss an estimated delivery schedule during project planning.
- **Do you develop Android and iOS applications?** We develop cross-platform mobile applications using Flutter for Android and iOS based on the agreed project requirements.
- **Can you upgrade my existing website or software?** We can review your website or software and suggest improvements based on its architecture, performance, usability, and your business requirements.
- **Do you provide maintenance and technical support?** Maintenance, technical support, and future improvements can be scoped as part of an agreed service and maintenance plan.
- **Will I receive the source code after project completion?** Source code ownership, licensing, and handover depend on the terms agreed for your project. Discuss those terms with us before development begins.
- **Do you provide SEO services for existing websites?** We can review existing websites and provide technical SEO, on-page optimization, and content improvements according to the agreed scope.
- **Can you work with businesses outside Cumilla?** We can discuss working remotely based on your project requirements and communication arrangements.
- **How can I start a project?** Tell us about your goals and requirements through the website contact form or our official business channels so we can discuss a proposal.

## Final release assessment

**Final status: NOT READY FOR PRODUCTION**

The fresh local production build passed the final regression checks performed. The live apex still returns 404 for all seven inner pages and the sitemap. The installed Next.js 16.2.12 remains matched to five critical advisories from Phase 15. Live inquiry delivery and credential remediation also remain unverified. Passing local behavior does not clear those release gates.

Compared the final route inventory with [Phase 01](#baseline-inventory) and the prior phases above. Current evidence is labelled **Phase 16**; specialist findings carried forward are labelled by phase. No application source, approved assets, deployment, or DNS were changed in Phase 16. No unrelated feature removal or redesign was observed in the reviewed route and section inventory. Pixel-perfect comparison across every prior design reference was **NOT TESTED**.

### Page-by-page and route checks

| Page | Local regression | Live direct GET | Evidence |
| --- | --- | --- | --- |
| `/` | PASS | PASS for HTTP reachability | Phase 16 verified the nine production Home sections, metadata and timeline. Phase 13 established the live homepage serves older content. |
| `/about` | PASS | FAIL | Phase 16 verified route, layout, H1 and metadata. Phase 04 verified seven sections, approved history, images and story links. Live 404. |
| `/services` | PASS | FAIL | Phase 16 verified route, layout and JSON-LD presence. Phase 05 verified six approved services and inquiry preselection. Live 404. |
| `/projects` | PASS | FAIL | Phase 16 verified nine projects in order, eager Job Result BD preview and deferred Zinnia loading on scroll. Phase 06 verified visuals and live project targets. Live 404. |
| `/team` | PASS | FAIL | Phase 16 verified route, layout and metadata; three original portraits matched the Git index. Phase 07 verified profiles and Person entries. Live 404. |
| `/contact` | PASS for local form behavior | FAIL | Phase 16 verified service selection, form states and validation with delivery disabled or mocked. Live 404. Delivery is **NOT TESTED**. |
| `/privacy-policy` | PASS | FAIL | Phase 16 verified route, date, metadata and index directive. Phase 09 covered content, contents anchors and disclosure follow-up. Live 404. |
| `/terms-and-conditions` | PASS | FAIL | Same approved date and Phase 16 route, layout and metadata checks. Live 404. |
| Metadata, icons and share images | PASS | FAIL for sitemap and share images | Local robots, sitemap, favicon and the two share images returned 200. Live robots and favicon returned 200; sitemap and both share images returned 404. |
| Unknown route | PASS | NOT TESTED in Phase 16 | Local unknown URL returned real HTTP 404 with the existing Next.js fallback. Phase 13 observed live 404. |
| `/api/sendMail` | PASS for safe rejection paths | NOT TESTED | Invalid request returned 400. Valid local synthetic request with deliberately disabled delivery returned 503 and acceptance false. No mail sent. |

### Home section regression

Phase 16 checked the order, content presence and geometry in the production render. Phase 03 evidence provides the more detailed section audit.

| Section | Status | Retest or prior evidence |
| --- | --- | --- |
| Hero | PASS | One H1, introductory section and linked action retained. Phase 03 verified still image behavior under reduced motion. |
| About Us Short Brief | PASS | Section and original placement retained; Phase 03 verified About destination and heading reveal. |
| Services Short Brief | PASS | Main service preview retained. Phase 05 verified all six corresponding catalog fragments. |
| Industries We Serve | PASS | Section present in the approved order with consistent spacing in the tested widths. |
| Our Projects Short Brief | PASS | Existing showcase remains in the Home sequence. Phase 03 verified the three entries and header-before-image mobile order. |
| Technology Stack | PASS | Section retained. Phase 11 verified and captured the 1024px heading clipping fix while preserving the wider desktop styling. |
| Development / Work Process | PASS | Phase 16 scroll test moved the vertical timeline from one reached stage to seven. |
| Why Choose Us | PASS | Section remains present and positioned before the closing block. Phase 03 verified section semantics. |
| Client Testimonial Preview | PASS in development | Phase 16 tested autoplay, mouse drag and touch swipe. Production retained the existing development-only publication gate. A dedicated pause control remains open. |
| Final Call to Action | PASS | Section and local Contact destination retained. Phase 10 verified its mobile center hit target. |

No extra production Home section appeared. Phase 16 measured the established 48px mobile/tablet and 64px desktop outer gaps. Deliberate Hero, CTA, footer and showcase layouts remain in their approved roles.

### Responsive and shared design results

| Check | Status | Evidence |
| --- | --- | --- |
| Final desktop, tablet, mobile, Light and Dark Mode | PASS | Phase 16 Chromium ran 80 route-width-theme cases at 320, 390, 768, 1440 and 1920px. No document-width overflow. One H1 and shared landmarks persisted. |
| Full responsive and Chromium-based cross-browser matrix | PASS | Phase 11 measured 576 Chrome and Edge cases covering 15 requested widths, two themes, landscape and 200% reflow emulation. Full Edge matrix not rerun in Phase 16. |
| Shared spacing, branding and controls | PASS for sampled checks | Existing Home section gaps and shared footer branding confirmed. Menu Escape restored focus; theme selection persisted after reload. Phase 10 checked footer docking and the two legal destinations at narrow widths. |
| Approved asset integrity | PASS for sampled originals | Current Git index bytes matched all three Team portraits and Job Result BD, Islamic Marriage USA and Zinnia BD source screenshots. Phase 06 covered the remaining project assets. No asset was regenerated for Phase 16. |
| Safari/WebKit, Firefox, physical devices and exact pixel parity | NOT TESTED | Engines were unavailable in Phase 11 and no physical devices or exhaustive image comparison were used. |

### Build and test results

| Command or test | Status | Result |
| --- | --- | --- |
| `npm.cmd run build` | PASS | Exit 0. |
| `npm.cmd exec --offline -- tsc --noEmit --incremental false --noUnusedLocals --noUnusedParameters` | PASS | Exit 0. |
| `git diff --check` | PASS | Exit 0. |
| `npm.cmd run lint` | FAIL | Exit 1. The configured `next lint` is incompatible with the installed Next.js CLI. |
| `npm.cmd test` | FAIL | Exit 1 because no test script is configured. An npm-managed test suite was **NOT TESTED**. |
| `next start` with the fresh production build | PASS | Verified over loopback on port 3503. Only the QA server started for this check was stopped. |
| Dev carousel and preview indexing | PASS | Used the existing local development server for the development-only carousel and robots/sitemap checks. |

### Windows PowerShell commands

These commands use the dependencies already present in the audited workspace. A clean dependency install remains unverified. Select another local port if one is in use.

```powershell
Set-Location 'D:\web_projects\finalTry_innovations'
npm.cmd run dev
# Development: http://localhost:3000
```

For the local production build, use a separate PowerShell terminal:

```powershell
Set-Location 'D:\web_projects\finalTry_innovations'
npm.cmd run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm.cmd run start -- --hostname 127.0.0.1 --port 3503
# Production preview: http://127.0.0.1:3503
```

For a QA-only preview that must not deliver inquiries, set `$env:EMAIL_USER = 'invalid-disabled-for-qa'` and `$env:EMAIL_PASSWORD = ''` in that terminal before starting. For verified delivery, use an approved test transport or destination provisioned outside Git.

### QA cycle modified files

Phase 16 modified `FINAL_QA_REPORT.md` and `QA_REPORT.md` only. The scoped QA-cycle inventory below comes from the phase records. Other staged and untracked work in the baseline remains the user's work.

- Shared app and SEO: `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `lib/site.ts`, `next.config.mjs`.
- Home and shared navigation: `components/BannerPicture.tsx`, `components/OurTechStacks.tsx`, `components/Navbar.tsx`, `components/ScrollToTop.tsx`.
- Team and Contact: `app/team/team-closing.module.css`, `components/form/ContactForm.module.css`, `components/form/ContactForm.tsx` (Contact follow-up dropdown).
- Projects: `app/projects/ProjectsShowcase.module.css`, `app/projects/DeferredProjectPreviews.tsx`, `app/projects/page.tsx`, `components/WebProjectShowcase.tsx`, `components/WebProjects.tsx`.
- Reports and QA artifacts: `QA_INSTRUCTIONS.md`, `QA_BASELINE.md`, `QA_REPORT.md`, `QA_SPACING_COMPARISON.md`, `QA_SEO_REPORT.md`, `QA_PERFORMANCE_REPORT.md`, `QA_SECURITY_ACCESSIBILITY_REPORT.md`, `FINAL_QA_REPORT.md`, `docs/qa-phase-11/tech-stack-before-1024.png`, `docs/qa-phase-11/tech-stack-after-1024.png`.

### Remaining release issues

| Priority | Issue | Status |
| --- | --- | --- |
| Critical | Installed Next.js version matches critical advisories. See [security report](#accessibility-and-security-evidence). | FAIL |
| High | Live route and sitemap deployment differs from the current workspace. | FAIL |
| High | Historical environment credential exposure and remediation require owner review. | NOT TESTED |
| High | Live mail acceptance and inbox receipt still unverified. | NOT TESTED |
| Medium | Legacy lint command fails and there is no project test script. | FAIL |
| Medium | WhatsApp icon contrast, autoplay pause policy and provider/legal disclosure follow-ups remain open. | NOT TESTED for remediation |

### Manual verification requirements

- Confirm intended hosting target, deployed commit and dependency versions, apex/WWW configuration, edge caching, and security headers.
- Review the historical environment file with the credential owner, rotate affected credentials through approved secret storage, and confirm exposure handling.
- Verify real inquiry delivery only with an approved test destination and confirm sender authentication and inbox receipt.
- Review the external flag asset with the company/legal owner. Confirm retention, hosting and rights-handling operations separately from document rendering.
- Cover real mobile devices, Firefox, Safari/WebKit, screen readers, exhaustive contrast and an approved autoplay pause decision. Run a repeatable Lighthouse and/or field measurement before asserting performance targets.

### Rollback instructions

Use the [secure snapshot procedure](README.md#backup-and-rollback-strategy). Restore into a separate folder, verify its commit and Git state, build it locally, then reconcile only the intended files. For an authorized deployment rollback, record the live release identifier, select the last verified good release in the hosting platform, and retest routes, TLS, sitemap, and safe inquiry delivery. Phase 16 did not test a full snapshot restore or a live rollback.

### Production deployment checklist

- [ ] Resolve critical dependency advisory matches and rerun a clean dependency audit and full regression.
- [ ] Confirm approved dependency installation workflow, review staged files, and repair lint and test tooling.
- [ ] Confirm historical credential remediation and populate validated environment settings securely.
- [ ] Verify SMTP and mail receipt through an authorized non-production test.
- [ ] Confirm the correct release, domain/DNS, origin and edge routing. Stage the intended build behind appropriate access and indexing controls.
- [x] Final local build, routes, and representative responsive and interaction checks completed.
- [ ] Re-run the applicable live checks on an approved staging release, including accessibility and security verification.
- [ ] Record company approval and rollback target before deploying. Submit a sitemap only after separate authorization and live route verification.

No production deployment or sitemap submission was performed.

## Template for subsequent phases

### Phase [number] — [title]

**Scope**  
[What was audited]

**Issues discovered and severity**

| Issue | Severity | Evidence | Resolution or follow-up |
| --- | --- | --- | --- |
| [Issue] | [Severity] | [Observation or reproduction] | [Fix or pending review] |

**Changes implemented**  
[Verified fixes and why they were applied]

**Modified files**  
[List created and modified files]

**Tests performed**

| Check or command | Status | Result or reason |
| --- | --- | --- |
| [Check] | [PASS / FAIL / NOT TESTED] | [Observed result or reason it was not run] |

**Remaining issues requiring manual review**  
[Open issues, unverified items, and decisions requiring approval]

### Phase 17 — Production release preparation

Prepared the current working tree for the authorized release to `finaltryinnovations.com`. The existing production checkout and PM2 process were identified under the `finaltry` account. The production environment and local lockfile changes need to be retained in the rollback copy.

| Check | Status | Result |
| --- | --- | --- |
| Critical dependency advisory matches | PASS | Updated Next.js and its ESLint configuration from 16.2.12 to 16.5.1, and Sharp to 0.35.6. The npm registry advisory check found zero critical matches across 160 installed runtime package names. Five high and thirteen moderate matches remain for review. |
| Yarn dependency resolution | PASS | Yarn Classic 1.22.22 generated the updated lockfile and installed the dependencies. |
| Bun lockfile resolution | PASS | Bun regenerated the existing lockfile in lockfile-only mode. |
| Local production build | PASS | Next.js compiled and generated all 16 static pages on Windows. |
| Type check | PASS | The local TypeScript CLI completed without errors. |
| Lint | FAIL | The existing `next lint` script is incompatible with the current Next.js CLI. |
| Git whitespace and sensitive file checks | PASS | The staged diff passed with the existing Markdown hard breaks and a terminal CSS blank line excluded from the whitespace check. The pending text files were checked for known local credential values and common secret patterns. |
| Desktop, tablet, and mobile layout | PASS | All eight local production pages returned HTTP 200, rendered one H1, and showed no horizontal overflow or uncaught page errors in Chrome at 1440px, 768px, and 390px. |
| Live inquiry delivery | NOT TESTED | Production email delivery is outside the release verification scope. |

Deployment-specific changes cover `package.json`, `yarn.lock`, `bun.lock`, and this report. The release also includes the pending website updates. Installation, public route checks, and rollback details are recorded after the release attempt.

#### Production cutover and verification

Deployed website commit `84a92684c7c29224f18f42930419edc1384560b6` to `/var/www/FinalTry-Innovation` and restarted the `finaltry-innovations` PM2 process as `finaltry`. The live server reports Next.js 16.5.1. The prior checkout at commit `c085312`, including its local environment and lockfile changes, is retained in the restricted rollback directory `/var/www/.finaltry-rollback-9hRWOy3b/site`.

| Check | Status | Result |
| --- | --- | --- |
| Frozen Linux install and production build | PASS | Yarn Classic installed the locked packages. Next.js built all 16 static pages on the server before cutover. Temporary build swap was removed before cutover. |
| Server checkout and PM2 | PASS | The live checkout matched the pushed release commit. PM2 restarted the application, and the origin served the new homepage. |
| Public apex HTTPS | PASS | All eight public pages, robots.txt, sitemap.xml, and two share images returned HTTP 200. A JavaScript asset also returned HTTP 200. |
| Canonical URL, robots, sitemap, and response headers | PASS | Confirmed the apex canonical, robots sitemap directive, new About entry in the sitemap, and the nosniff response header. |
| Redirects | PASS | Apex HTTP redirected to HTTPS with 301. A legacy project image redirected to its replacement with 307. |
| WWW DNS | FAIL | The WWW hostname returned NXDOMAIN before and after cutover. DNS configuration requires separate follow-up. |
| Inquiry endpoint validation | PASS | An empty JSON request to the locally built endpoint was rejected with HTTP 400 before SMTP delivery. |
| Live inquiry delivery | NOT TESTED | The server environment was carried forward with restricted permissions. No real inquiry was sent. |

The earlier release assessment remains historical. The lint tooling, remaining dependency advisories, and credential rotation review are still open.
