# Development and QA instructions

Read this file before making changes. Inspect the current implementation and Git status, including staged, unstaged, and untracked work. Respect existing user changes and keep the work within the requested scope.

## Development conventions

- Follow the Next.js App Router structure, existing TypeScript and CSS conventions, and established naming. Keep server-rendered content on the server and isolate client code to interactions that need it.
- Reuse shared components and centralized company, route, service, and portfolio data. Keep approved names, facts, asset mappings, links, and inquiry behavior accurate.
- Preserve original portraits, project screenshots, logos, theme tokens, visual layouts, and approved animation behavior. Use existing responsive patterns, readable focus states, and reduced-motion support.
- Keep contact validation on the server as well as the client. Preserve the existing endpoint and acceptance semantics, use safe mock delivery for QA, and keep secrets and inquiry data out of source, logs, and reports.
- Preserve existing functionality, dependencies, lockfiles, and configuration unless the approved task requires a scoped change. Avoid destructive Git and filesystem operations. Use the [backup procedure](README.md#backup-and-rollback-strategy) when a recoverable snapshot is needed.

## SEO conventions

- Use one clear primary H1 per page, a logical heading hierarchy, meaningful alt text and link names, and unique titles and descriptions.
- Keep important content in the initial HTML. Use the configured production origin for canonical, Open Graph, and sitemap URLs, with accurate robots and preview indexing rules.
- Keep structured data consistent with visible, verified content. Reuse existing entity identifiers and preserve canonical routes and public section anchors. Keep illustrative testimonial content distinct from authentic reviews.
- Separate local or staging QA from live findings. Obtain approval before deployments, sitemap submissions, real inquiry delivery tests, or changes beyond the task scope.

## Persistent QA rules

Follow these rules for every QA, SEO audit, and production readiness phase.

1. Work within the existing project and architecture.
2. Do not rebuild or redesign the website. Running the existing production build for validation is part of QA.
3. Preserve the approved layouts, colors, typography, logos, images, animations, and branding.
4. Preserve Light Mode and Dark Mode.
5. Preserve the project showcase, development process, testimonials, and footer designs.
6. Inspect the existing implementation before making changes.
7. Fix only verified defects within the current phase. Keep fixes small and safe.
8. Avoid unnecessary features, dependencies, and complexity.
9. Prefer existing components, styles, and design tokens.
10. Keep changes within the files and pages relevant to the current phase.
11. Preserve existing functionality.
12. Use verified business information, client reviews, and project details.
13. Verify desktop, tablet, and mobile compatibility.
14. Run the relevant existing lint, type-check, test, and build commands after changes.
15. Protect environment variables, credentials, and existing user changes.
16. Obtain explicit approval before deploying to production.

Report major design or architectural changes for approval before implementing them. Complete only the requested phase and stop.

## Reporting

Append each phase to [QA_REPORT.md](QA_REPORT.md). Record the phase number, verified issues and their severity, changes, modified files, tests, and remaining items requiring manual review. Label checks **PASS**, **FAIL**, or **NOT TESTED** based on actual results. For a failed or unrun check, record the reason and any relevant follow-up.
