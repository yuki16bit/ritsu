# Ritsu（律） — Project Kickoff

Status: Initial development handoff · 2026-12-17

## 1. Product

**Ritsu**（律）is a personal wellness application.

The name refers to the rhythm of everyday life and the body. It is broader than a calorie tracker or a weight-loss tool: recording food, activity, rest and physical measurements should help users understand their own patterns without unnecessary recording friction.

Working tagline (proposal): **Find your own rhythm.**

Initial audience: the owner, for personal use. A future public release is possible, but account model, public sharing, monetization and release strategy are not yet approved.

Ritsu is a new local repository, not a rename, port, upgrade or deployment of the existing Google Apps Script app. The legacy app should remain operational and untouched.

## 2. Confirmed frontend direction

- React + TypeScript + Vite + pnpm
- Mantine Core, Hooks, Dates, Charts, Notifications, Modals
- Recharts, Day.js, Lucide React
- React Router
- Zustand from the beginning for shared client state
- TanStack Query for server state
- React Hook Form + Zod + resolvers
- ESLint + Prettier
- Light / Dark theme via MantineProvider
- Mantine Styles API and CSS Modules as needed; no Tailwind requirement
- Mantine Table initially; Mantine DataTable only if advanced table interactions become necessary. No direct TanStack Table dependency initially.

Development goal: maximize use of ready-made components and avoid manually building generic UI controls. Product logic and report composition are the interesting part of this side project.

## 3. Product scope to discuss

The existing wellness-journal v3.3 specification is a useful reference for general requirements. The list below is a product direction, not a complete feature contract or permission to implement everything in one session.

| Area | Candidate functionality |
| --- | --- |
| Food and nutrition | Meal and food records, flexible portion notation, kcal, macronutrients, independently calculated Taiwan six food-group exchange portions, food-source and estimation notes |
| Daily lifestyle | Sleep/wake timestamps, elapsed sleep interval, water, bowel movements, routine steps, optional notes |
| Exercise | Multiple events per day, activity type, duration, optional notes/link, estimated expenditure if an approved model exists |
| Body | Body composition measurement events, independent tape measurements, source/device and measurement date, historical trends |
| Cycle | Optional period start/end records and history; derived dates based on known records, not a diagnosis or unsupported ovulation prediction |
| Plans | Personal settings and effective-dated goal snapshots; no hard-coded personal targets |
| Reports | Daily raw records and health analysis; weekly plan execution and lifestyle summaries; monthly results and trends |
| AI | Optional future input assistance, estimation and evidence-based insights. Reports must not depend on AI to run. |
| Photos | A future food photo gallery; storage and access policy are undetermined. |

**Out of scope unless explicitly revisited:** mood journaling, standalone habit tracking, to-do management, automatic Calendar sync, legacy GAS migration, recurring AI feedback, and PNG export as a first-release requirement.

## 4. General domain requirements to carry forward

- Trust user-confirmed records; do not infer omissions solely from meal count or recorded event frequency.
- Distinguish missing fields, confirmed zero values, covered days with no events, and failed queries. Preserve coverage in aggregates.
- Keep estimates and measured values distinguishable. Use full stored precision for calculations; round only for presentation.
- Keep nutrient totals and food-group exchange totals independent. Do not convert total daily protein or carbohydrates into food-group portions.
- If protein-food fat classifications are implemented, represent known low/medium/high-fat portions and unknown portions separately; classification is not a health grade.
- Preserve stable record IDs and the historical measurement/estimation source. Use effective-dated plan snapshots to avoid rewriting historical comparison criteria.
- Separate body composition from independent circumference measurements. Cross-device comparisons need explicit rules.
- Avoid double-counting exercise and routine activity expenditure. Do not declare a precise calculation valid before its assumptions and input requirements are approved.
- Read-only reports derive from stored inputs. Missing-data and coverage rules must be testable, and viewing a report does not write records.
- Use neutral language and explicit units. Do not introduce composite health scores, punitive indicators or implied moral judgments.
- Initial locale: Traditional Chinese (Taiwan); Asia/Taipei for day boundaries. Reports use Monday–Sunday weeks and calendar months.

These are design inputs for later domain-specification review. Do not copy legacy individual numbers or provisional formulas into production defaults.

## 5. UI direction

Favor a compact, legible dashboard over long prose reports. Use Mantine's theme and component system, with a responsive AppShell.

- Navigation should support daily, weekly and monthly views when those views exist.
- Use Card, Paper, Grid, SimpleGrid, Stack, Group, Progress, RingProgress, Tabs/SegmentedControl, Mantine Dates and Mantine Charts rather than custom primitive controls.
- For the daily report, consider independent raw-data and analysis sections, compact metric tiles, visible units, clear missing/error states and contextual source/estimate notes.
- Weekly and monthly reports must serve different decisions. Do not duplicate every daily metric into all reports.
- Use a semantic palette to distinguish metric categories, not rank users' health; support light and dark color schemes.
- Existing report screenshots can inform later composition, but are not pixel-perfect targets. Do not copy private record values or legacy UI behavior without checking the new specification.

No final visual language, navigation map, component library version or precise layout has been locked.

## 6. Decisions still open

Discuss before implementing dependent functionality.

- First release scope: read-only reports, record editing, or both.
- Data source and architecture: separate database/service, isolated read-only legacy integration, local mock/local-first data or another option.
- Backend framework, database/schema, API contract, transport/client, deployment/hosting, environments.
- Authentication, ownership, access control, account model and whether offline support is needed.
- Handling of personal health data, export/sharing, retention, deletion and photo storage.
- Detailed domain rules, allowed fields, estimation methods, plan lifecycle and error states.
- Tests and deployment workflow, AI provider and consent flow if those become necessary.

Do not assume Google Sheets or GAS is the new product's backend simply because it was used previously. No existing spreadsheet access is required for initial setup.

## 7. Development sequence (proposed)

1. **Project setup** — inspect existing local repo and get the agreed frontend stack running.
2. **Product and architecture** — agree first-release scope, domain model, data source, persistence and security boundaries.
3. **UI foundation** — Mantine theme, navigation, responsive AppShell, page shells and basic interaction patterns.
4. **Core vertical slice** — implement one approved end-to-end record/report workflow with testable domain logic.
5. **Reports and remaining records** — add agreed daily/weekly/monthly and other health features incrementally.
6. **Optional extensions** — AI assistance, photo handling, sharing or other features after the core product and privacy design are sound.

This is a suggested sequence, not an authorization to implement all phases now.

## 8. First Codex session — project setup only

### Goal

Establish a working frontend project using the agreed stack, without introducing real health data or making unresolved architectural decisions.

### Tasks

1. Read AGENTS.md and inspect the repository (git status, package.json, pnpm-lock.yaml, TS/Vite configuration, existing source/scripts).
2. Determine whether Vite and dependencies have already been initialized. Preserve existing setup and user changes; do not recreate the repo.
3. Add any missing agreed frontend dependencies using pnpm, choosing mutually compatible versions. Do not install optional table/i18n libraries yet.
4. Configure Mantine's required styles and providers for installed packages, a light/dark scheme, TanStack Query provider and a minimal Router. Create a small Zustand store only if there is a meaningful shared UI state in the starter.
5. Configure or retain ESLint/Prettier and typescript scripts. Add a minimal non-sensitive starter view showing "Ritsu" and "律", with a theme switch and responsive layout to verify the foundation.
6. Keep the starter independent of real storage, backend, credentials, health data and AI. No production API calls.
7. Run the applicable type check, lint and build scripts, and verify the app starts if possible. Report results and next-step questions.

### Acceptance criteria

- Existing repository and Git history are preserved.
- The app builds with the agreed stack; configured dependencies are compatible and captured in the lockfile.
- Mantine UI renders correctly with its styles and the theme can switch between light and dark.
- Routing and query provider are configured at the application root.
- Zustand is installed; no unnecessary global store or duplicated server state.
- No unsupported package choices or real backend integration.
- No actual personal data, secrets or deployed GAS changes.
- No Git commit or push unless separately authorized.
- Final response lists changes, verification results and decisions that need owner confirmation.

## 9. Suggested first-session prompt

> 先閱讀根目錄的 AGENTS.md 與 PROJECT_KICKOFF.md，確認目前 Repo 狀態。請只執行第 8 節的 Project Setup，已完成的部分不要重做；使用我們定案的 UI 與 state management 技術，保持精簡。碰到未定案的 Backend、資料庫、登入或資料語意先保留，不要自行決定。完成後跑適用的檢查，回報修改與驗證結果，先不要 commit 或 push。

