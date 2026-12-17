Ritsu — Agent Instructions
1. Project context
Ritsu（律）is a personal wellness web app for recording and understanding nutrition, body composition, physical activity and daily health patterns.

This is a new, independent repository. The existing personal wellness-journal / Google Apps Script system is a historical reference, not the implementation target. Do not modify, migrate, redeploy or write to that system unless explicitly requested in a separate task.

The owner is an experienced frontend engineer. Communicate in Traditional Chinese (Taiwan) by default; use English for identifiers and code. Prioritize a working, maintainable side project over enterprise-grade abstraction.
2. Technical decisions
Concern	Choice
Runtime / UI	React + TypeScript + Vite
Package manager	pnpm
Component library	Mantine
Styling	Mantine Styles API; CSS Modules when necessary
Routing	React Router
Client state	Zustand
Server state	TanStack Query
Forms	React Hook Form + Zod + @hookform/resolvers
Dates	Mantine Dates + Day.js
Charts	Mantine Charts + Recharts
Icons	Lucide React
Notifications / dialogs	Mantine Notifications / Modals
Tooling	ESLint + Prettier
- Inspect the existing package.json, lockfile and configuration first. Use compatible dependency versions and current documented APIs; do not replace working setup merely to match a preferred template.
- Use Mantine components, theme tokens and layouts before writing custom components. Compose existing primitives for app-specific views.
- Use Mantine Table for simple tables. Consider Mantine DataTable if real requirements for sorting, pagination or selection arise. Do not add TanStack Table or a second UI framework by default.
- Do not introduce Tailwind, a separate design system, Lodash, a second form library, Next.js or a monorepo without an explicit reason and owner approval.
- Backend, database, authentication, hosting, API transport and AI provider are not decided. Do not choose or provision them on the owner's behalf.
3. Ownership of state
- TanStack Query: remote records, API results, cache, mutation lifecycle and invalidation.
- Zustand: shared client-only UI state (for example, navigation preferences). Keep stores small; persist only appropriate preferences, not sensitive health records.
- React Hook Form: editable form state and validation. Use Zod for schema validation.
- URL / search parameters: selected report type, date or date range when applicable.
- Mantine: color scheme and theme.
- Local React state: ephemeral component-level interactions.
- Derived values should be computed from their source, not duplicated into a global store.
4. Implementation principles
- Prefer simple feature-oriented modules. Start with the structure that the current scope needs; extract common code only when duplication or a stable domain boundary justifies it.
- Keep domain calculations as deterministic, pure TypeScript functions independent of React and persistence.
- Use readable names, explicit types at domain and API boundaries, and existing project conventions. Avoid unnecessary any, unsafe casts, speculative generic factories and premature wrappers around Mantine.
- Separate domain records, draft inputs, persisted data and derived report models. Never treat example or mock data as real records.
- Provide responsive, accessible UI, useful loading/error/empty states, keyboard access and readable light/dark themes.
- Add dependencies only when a concrete task requires them; ask before expanding the agreed stack substantially.
5. Health domain and UI guardrails
These are general product principles, not a complete approved domain specification.
- The user controls their own health goals. Do not hard-code the owner's personal targets, body measurements, devices, private history, or previous nutrition plan as universal defaults.
- Missing data, explicit zero, no events within a covered period, and failed reads have different meanings. Do not silently fabricate values or infer missing records from meal frequency.
- Separate macronutrient totals from food-group exchange portions. If Taiwan's six food groups are supported, keep the groups independent and avoid counting the same intake twice.
- Preserve source/provenance, estimated versus measured values, units, and applicable plan dates. Historical reports must use the plan effective on the record date when that feature is implemented.
- Treat sleep as a date-time interval; handle midnight crossing and distinguish elapsed time from measured sleep.
- Keep exercise events distinct from routine steps to avoid double-counting estimated energy expenditure.
- Keep body measurements and their measurement method/source explicit. Do not merge incompatible device or measurement series silently.
- Reports are read-only views. Viewing a report must never automatically insert, correct, migrate or backfill data.
- Calculate reports deterministically where inputs and approved formulas exist. Do not call AI to invent missing report values.
- Use neutral, factual presentation. Do not add health scores, moral judgments about food, mandatory daily AI feedback or inferred user psychology.
- AI insights and estimation require separate product design. Do not send health data or photos to external providers without an approved data flow and appropriate consent.
- For Taiwan-first date handling, use explicit Asia/Taipei semantics for calendar dates, including weekly Monday–Sunday and calendar-month reporting. Any broader locale or timezone policy is to be designed.
6. Source of truth and documentation
- Read applicable repository instructions and the current approved specifications before implementing a feature.
- Use PROJECT_KICKOFF.md as kickoff context, not as a substitute for an approved detailed domain specification.
- Keep confirmed product, domain, database/API and UI decisions in appropriately scoped files under docs/ as they become necessary. Do not create conflicting copies of the same rules.
- Any existing wellness-journal v3.3 documents are legacy reference material. Extract general requirements only after reviewing them; never copy personal data, URLs, sheet IDs, historical settings or private screenshots into this repository.
- When requirements are ambiguous or conflict, state the issue and ask before making a consequential product, domain, persistence or architecture decision.
7. Workflow and verification
1. Inspect the working tree, relevant instructions, dependencies and existing source before changing code.
2. Confirm scope and describe a short plan for nontrivial changes.
3. Implement the smallest coherent change that meets the requested acceptance criteria. Preserve unrelated user changes.
4. Verify by running the applicable existing scripts (type check, lint, tests and build). For UI changes, verify representative desktop and mobile layouts and both color schemes when practical.
5. Report changed files, commands/results, limitations, and unresolved decisions. Never claim a check ran successfully unless it actually did.
   - Do not commit, push, create a PR, force-push, reset or rewrite Git history unless explicitly instructed.
   - Do not overwrite user changes, delete data, change permissions, apply migrations or modify deployed services without explicit authorization.
   - Keep secrets and personal health data out of source code, fixtures, screenshots, logs, Git history and public build-time environment variables. Use fictional fixtures and a documented, non-sensitive .env.example if needed.