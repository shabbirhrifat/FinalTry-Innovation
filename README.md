# FinalTry Innovations

FinalTry Innovations is a software development company founded in 2025 in Cumilla, Bangladesh. This Next.js site presents the company, its six service offerings, portfolio, team, contact form, and legal notices. The intended production domain is `https://finaltryinnovations.com`.

## Technology stack and architecture

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 3, and CSS Modules.
- `app/` contains the public pages, root layout, route handlers, and metadata. `components/` contains shared navigation, theme-aware UI, and page sections. `lib/` contains typed company, portfolio, services, team, legal publication, and SEO data.
- Public pages are prerendered where applicable. The inquiry form uses React Hook Form and Zod and calls `POST /api/sendMail`. The runtime handler validates inquiries and sends them via Nodemailer and Gmail. The audited project has no CMS, CRM, or database.
- `public/` holds original approved assets. `docs/` holds screenshot evidence. Service and portfolio links use section anchors where applicable. The [route inventory](QA_REPORT.md#route-inventory) lists the public pages and runtime endpoints.

## Installation and local setup

The QA environment used Node.js 26.13.1 and npm 11.20.0. The local dependency tree has Yarn Classic installation metadata that matches all direct dependency selectors in `package.json`. npm runs the existing project scripts against that tree. Both Yarn Classic and Bun lockfiles are tracked, and the repository has no package-manager pin or deployment install override. Confirm the deployment installation workflow before choosing a fresh install command. Use `yarn install --frozen-lockfile` for an approved Yarn setup or `bun install --frozen-lockfile` for an approved Bun setup. A clean install was **NOT TESTED**.

For authorized mail testing, copy `.env.example` to an ignored `.env.local` and supply only approved non-production settings for `EMAIL_USER` and `EMAIL_PASSWORD`. Keep the values server-side and out of commits, screenshots, and reports. Default QA uses local mocks or an approved test destination.

## Windows PowerShell commands

```powershell
Set-Location 'D:\web_projects\finalTry_innovations'
npm.cmd run dev
# Open http://localhost:3000

# Run these from the project root in a separate PowerShell session.
npm.cmd exec --offline -- tsc --noEmit --incremental false
npm.cmd run lint
npm.cmd run build
git diff --check

# After a successful build, serve the production output locally.
npm.cmd run start -- --hostname 127.0.0.1 --port 3503
# Open http://127.0.0.1:3503
```

The current `next lint` script is incompatible with the installed CLI, and there is no `npm test` script. See the [build and test results](QA_REPORT.md#build-and-test-results) for the actual command outcomes.

## Deployment

The recorded release status is **NOT READY FOR PRODUCTION**. Resolve the [release blockers](QA_REPORT.md#remaining-release-issues) and complete the [deployment checklist](QA_REPORT.md#production-deployment-checklist) before requesting approval to deploy.

1. Verify dependency fixes and the approved lockfile with a clean install and a successful production build.
2. Deploy the intended commit to an approved Next.js runtime with server-side mail configuration. The inquiry endpoint requires a server runtime. Validate mail through an authorized test destination.
3. Protect preview access and check the indexing settings. The audited Vercel preview configuration uses noindex and an empty sitemap.
4. For the approved production release, verify HTTPS, apex and WWW routing, redirects, security and cache headers, canonical URLs, robots, sitemap, and the production inbox configuration. Record the previous release and rollback target before cutover.

Deployments and sitemap submissions require explicit approval.

## Backup and rollback strategy

Before a code change that needs a recoverable snapshot, save editor buffers and choose a new, access-restricted destination outside the project. Prefer encrypted local storage because the copy needs `.git` to preserve the index and branch history, including historically tracked files. Ensure no Git writes are in progress while copying.

```powershell
$FinalTrySource = 'D:\web_projects\finalTry_innovations'
# Set this to a new directory on approved, encrypted backup storage.
$FinalTrySnapshot = 'E:\PrivateBackups\finaltry-before-qa'
if (Test-Path -LiteralPath $FinalTrySnapshot) { throw 'Choose a new snapshot directory.' }
robocopy $FinalTrySource $FinalTrySnapshot /E /XJ /R:1 /W:1 /XD node_modules .next out build coverage .private .vercel /XF .env .env.* *.pem *.tsbuildinfo
if ($LASTEXITCODE -ge 8) { throw 'Snapshot copy failed.' }
Copy-Item -LiteralPath (Join-Path $FinalTrySource '.env.example') -Destination $FinalTrySnapshot
git -C $FinalTrySnapshot status --short
git -C $FinalTrySnapshot rev-parse HEAD
```

Compare staged, unstaged, and untracked entries and the commit ID against the live workspace, accounting for deliberately excluded files. Keep private material and environment values in approved secure storage and provision them separately. A Git commit or bundle alone would miss the current working tree and staged asset state.

For rollback, restore into a separate folder. Compare its staged and working-tree state with the pre-change snapshot, then restore only agreed files after safeguarding any newer work. Keep the original workspace and its staged edits intact during verification. Dependency folders and build caches can be recreated from source and the approved install workflow.

## Project documentation

- [AGENTS.md](AGENTS.md) contains standing development and QA instructions.
- [QA_REPORT.md](QA_REPORT.md) contains the baseline, QA phase results, supporting evidence, and the final release assessment.

The documentation inventory found no first-party license file. Existing third-party notices and license terms continue to apply.
