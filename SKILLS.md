# Available Agent Skills

> Auto-generated on 2026-07-03

This catalog lists all skills installed on this machine.
Agents should invoke relevant skills before starting work on a task.

## User Skills

### autoplan

- **Slug:** `autoplan`
- **Path:** `C:\Users\esfar\.agents\skills\autoplan\SKILL.md`
- **Description:** Auto-review pipeline — reads the full CEO, design, eng, and DX review skills from disk and runs them sequentially with auto-decisions using 6 decision principles. (gstack)

### benchmark

- **Slug:** `benchmark`
- **Path:** `C:\Users\esfar\.agents\skills\benchmark\SKILL.md`
- **Description:** Performance regression detection using the browse daemon. (gstack)

### benchmark-models

- **Slug:** `benchmark-models`
- **Path:** `C:\Users\esfar\.agents\skills\benchmark-models\SKILL.md`
- **Description:** Cross-model benchmark for gstack skills. (gstack)

### brainstorming

- **Slug:** `brainstorming`
- **Path:** `C:\Users\esfar\.agents\skills\brainstorming\SKILL.md`
- **Description:** "You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user intent, requirements and design before implementation."

### browse

- **Slug:** `browse`
- **Path:** `C:\Users\esfar\.agents\skills\browse\SKILL.md`
- **Description:** Fast headless browser for QA testing and site dogfooding. (gstack)

### canary

- **Slug:** `canary`
- **Path:** `C:\Users\esfar\.agents\skills\canary\SKILL.md`
- **Description:** Post-deploy canary monitoring. (gstack) - Bash - Read - Write - Glob - AskUserQuestion

### careful

- **Slug:** `careful`
- **Path:** `C:\Users\esfar\.agents\skills\careful\SKILL.md`
- **Description:** Safety guardrails for destructive commands. (gstack)

### codex

- **Slug:** `codex`
- **Path:** `C:\Users\esfar\.agents\skills\codex\SKILL.md`
- **Description:** OpenAI Codex CLI wrapper — three modes. (gstack)

### context-restore

- **Slug:** `context-restore`
- **Path:** `C:\Users\esfar\.agents\skills\context-restore\SKILL.md`
- **Description:** Restore working context saved earlier by /context-save. (gstack) - Bash - Read - Glob - Grep - AskUserQuestion

### context-save

- **Slug:** `context-save`
- **Path:** `C:\Users\esfar\.agents\skills\context-save\SKILL.md`
- **Description:** Save working context. (gstack) - Bash - Read - Write - Glob - Grep - AskUserQuestion

### cso

- **Slug:** `cso`
- **Path:** `C:\Users\esfar\.agents\skills\cso\SKILL.md`
- **Description:** Chief Security Officer mode. (gstack) - Bash - Read - Grep - Glob - Write - Agent - WebSearch - AskUserQuestion

### design-consultation

- **Slug:** `design-consultation`
- **Path:** `C:\Users\esfar\.agents\skills\design-consultation\SKILL.md`
- **Description:** "Design consultation: understands your product, researches the landscape, proposes a complete design system (aesthetic, typography, color, layout, spacing, motion), and generates font+color preview... (gstack)" - Bash - Read - Write - Edit - Glob - Grep - AskUserQuestion - WebSearch

### design-html

- **Slug:** `design-html`
- **Path:** `C:\Users\esfar\.agents\skills\design-html\SKILL.md`
- **Description:** "Design finalization: generates production-quality Pretext-native HTML/CSS. (gstack)"

### design-review

- **Slug:** `design-review`
- **Path:** `C:\Users\esfar\.agents\skills\design-review\SKILL.md`
- **Description:** "Designer's eye QA: finds visual inconsistency, spacing issues, hierarchy problems, AI slop patterns, and slow interactions — then fixes them. (gstack)" - Bash - Read - Write - Edit - Glob - Grep - AskUserQuestion - WebSearch

### design-shotgun

- **Slug:** `design-shotgun`
- **Path:** `C:\Users\esfar\.agents\skills\design-shotgun\SKILL.md`
- **Description:** "Design shotgun: generate multiple AI design variants, open a comparison board, collect structured feedback, and iterate. (gstack)"

### devex-review

- **Slug:** `devex-review`
- **Path:** `C:\Users\esfar\.agents\skills\devex-review\SKILL.md`
- **Description:** Live developer experience audit. (gstack)

### diagram

- **Slug:** `diagram`
- **Path:** `C:\Users\esfar\.agents\skills\diagram\SKILL.md`
- **Description:** "Turn an English description (or mermaid source) into a diagram triplet: the source, an editable .excalidraw file you can open (gstack)" - Bash - Read - Write - AskUserQuestion

### dispatching-parallel-agents

- **Slug:** `dispatching-parallel-agents`
- **Path:** `C:\Users\esfar\.agents\skills\dispatching-parallel-agents\SKILL.md`
- **Description:** Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies

### document-generate

- **Slug:** `document-generate`
- **Path:** `C:\Users\esfar\.agents\skills\document-generate\SKILL.md`
- **Description:** Generate missing documentation from scratch for a feature, module, or entire project. (gstack) - Bash - Read - Write - Edit - Grep - Glob - AskUserQuestion

### document-release

- **Slug:** `document-release`
- **Path:** `C:\Users\esfar\.agents\skills\document-release\SKILL.md`
- **Description:** Post-ship documentation update. (gstack) - Bash - Read - Write - Edit - Grep - Glob - AskUserQuestion

### executing-plans

- **Slug:** `executing-plans`
- **Path:** `C:\Users\esfar\.agents\skills\executing-plans\SKILL.md`
- **Description:** Use when you have a written implementation plan to execute in a separate session with review checkpoints

### finishing-a-development-branch

- **Slug:** `finishing-a-development-branch`
- **Path:** `C:\Users\esfar\.agents\skills\finishing-a-development-branch\SKILL.md`
- **Description:** Use when implementation is complete, all tests pass, and you need to decide how to integrate the work - guides completion of development work by presenting structured options for merge, PR, or cleanup

### freeze

- **Slug:** `freeze`
- **Path:** `C:\Users\esfar\.agents\skills\freeze\SKILL.md`
- **Description:** Restrict file edits to a specific directory for the session. (gstack)

### gstack

- **Slug:** `gstack`
- **Path:** `C:\Users\esfar\.claude\skills\gstack\SKILL.md`
- **Description:** Router for the gstack skill suite. (gstack) - Bash - Read - AskUserQuestion

### gstack-upgrade

- **Slug:** `gstack-upgrade`
- **Path:** `C:\Users\esfar\.agents\skills\gstack-upgrade\SKILL.md`
- **Description:** Upgrade gstack to the latest version.

### guard

- **Slug:** `guard`
- **Path:** `C:\Users\esfar\.agents\skills\guard\SKILL.md`
- **Description:** "Full safety mode: destructive command warnings + directory-scoped edits. (gstack)"

### health

- **Slug:** `health`
- **Path:** `C:\Users\esfar\.agents\skills\health\SKILL.md`
- **Description:** Code quality dashboard. (gstack)

### impeccable

- **Slug:** `impeccable`
- **Path:** `C:\Users\esfar\.claude\skills\impeccable\SKILL.md`
- **Description:** Use when the user wants to design, redesign, shape, critique, audit, polish, clarify, distill, harden, optimize, adapt, animate, colorize, extract, or otherwise improve a frontend interface. Covers websites, landing pages, dashboards, product UI, app shells, components, forms, settings, onboarding, and empty states. Handles UX review, visual hierarchy, information architecture, cognitive load, accessibility, performance, responsive behavior, theming, anti-patterns, typography, fonts, spacing, layout, alignment, color, motion, micro-interactions, UX copy, error states, edge cases, i18n, and reusable design systems or tokens. Also use for bland designs that need to become bolder or more delightful, loud designs that should become quieter, live browser iteration on UI elements, or ambitious visual effects that should feel technically extraordinary. Not for backend-only or non-UI tasks.

### investigate

- **Slug:** `investigate`
- **Path:** `C:\Users\esfar\.agents\skills\investigate\SKILL.md`
- **Description:** Systematic debugging with root cause investigation. (gstack) - Bash - Read - Write - Edit - Grep - Glob - AskUserQuestion - WebSearch

### ios-clean

- **Slug:** `ios-clean`
- **Path:** `C:\Users\esfar\.agents\skills\ios-clean\SKILL.md`
- **Description:** "Remove the DebugBridge SPM package and all #if DEBUG wiring from an iOS app. (gstack)" - Bash - Read - Edit - Glob - Grep - AskUserQuestion

### ios-design-review

- **Slug:** `ios-design-review`
- **Path:** `C:\Users\esfar\.agents\skills\ios-design-review\SKILL.md`
- **Description:** Visual design audit for iOS apps on real hardware. (gstack) - Bash - Read - Glob - Grep - AskUserQuestion

### ios-fix

- **Slug:** `ios-fix`
- **Path:** `C:\Users\esfar\.agents\skills\ios-fix\SKILL.md`
- **Description:** Autonomous iOS bug fixer. (gstack) - Bash - Read - Write - Edit - Grep - Glob - AskUserQuestion

### ios-qa

- **Slug:** `ios-qa`
- **Path:** `C:\Users\esfar\.agents\skills\ios-qa\SKILL.md`
- **Description:** Live-device iOS QA for SwiftUI apps. (gstack) - Bash - Read - Write - Edit - Grep - Glob - AskUserQuestion

### ios-sync

- **Slug:** `ios-sync`
- **Path:** `C:\Users\esfar\.agents\skills\ios-sync\SKILL.md`
- **Description:** Regenerate the iOS debug bridge against the latest upstream gstack templates. (gstack) - Bash - Read - Write - Edit - Glob - Grep - AskUserQuestion

### land-and-deploy

- **Slug:** `land-and-deploy`
- **Path:** `C:\Users\esfar\.agents\skills\land-and-deploy\SKILL.md`
- **Description:** Land and deploy workflow. (gstack) - Bash - Read - Write - Glob - AskUserQuestion

### landing-report

- **Slug:** `landing-report`
- **Path:** `C:\Users\esfar\.agents\skills\landing-report\SKILL.md`
- **Description:** Read-only queue dashboard for workspace-aware ship. (gstack)

### learn

- **Slug:** `learn`
- **Path:** `C:\Users\esfar\.agents\skills\learn\SKILL.md`
- **Description:** Manage project learnings.

### make-pdf

- **Slug:** `make-pdf`
- **Path:** `C:\Users\esfar\.agents\skills\make-pdf\SKILL.md`
- **Description:** Turn any markdown file into a publication-quality PDF. (gstack)

### office-hours

- **Slug:** `office-hours`
- **Path:** `C:\Users\esfar\.agents\skills\office-hours\SKILL.md`
- **Description:** YC Office Hours — two modes. (gstack) - Bash - Read - Grep - Glob - Write - Edit - AskUserQuestion - WebSearch

### open-gstack-browser

- **Slug:** `open-gstack-browser`
- **Path:** `C:\Users\esfar\.agents\skills\open-gstack-browser\SKILL.md`
- **Description:** Launch GStack Browser — AI-controlled Chromium with the sidebar extension baked in.

### pair-agent

- **Slug:** `pair-agent`
- **Path:** `C:\Users\esfar\.agents\skills\pair-agent\SKILL.md`
- **Description:** Pair a remote AI agent with your browser. (gstack)

### plan-ceo-review

- **Slug:** `plan-ceo-review`
- **Path:** `C:\Users\esfar\.agents\skills\plan-ceo-review\SKILL.md`
- **Description:** CEO/founder-mode plan review. (gstack) - Read - Grep - Glob - Bash - AskUserQuestion - WebSearch

### plan-design-review

- **Slug:** `plan-design-review`
- **Path:** `C:\Users\esfar\.agents\skills\plan-design-review\SKILL.md`
- **Description:** Designer's eye plan review — interactive, like CEO and Eng review. (gstack) - Read - Edit - Grep - Glob - Bash - AskUserQuestion

### plan-devex-review

- **Slug:** `plan-devex-review`
- **Path:** `C:\Users\esfar\.agents\skills\plan-devex-review\SKILL.md`
- **Description:** Interactive developer experience plan review. (gstack) - Read - Edit - Grep - Glob - Bash - AskUserQuestion - WebSearch

### plan-eng-review

- **Slug:** `plan-eng-review`
- **Path:** `C:\Users\esfar\.agents\skills\plan-eng-review\SKILL.md`
- **Description:** Eng manager-mode plan review. (gstack) - Read - Write - Grep - Glob - AskUserQuestion - Bash - WebSearch

### plan-tune

- **Slug:** `plan-tune`
- **Path:** `C:\Users\esfar\.agents\skills\plan-tune\SKILL.md`
- **Description:** "Self-tuning question sensitivity + developer psychographic for gstack (v1: observational). (gstack)"

### qa

- **Slug:** `qa`
- **Path:** `C:\Users\esfar\.agents\skills\qa\SKILL.md`
- **Description:** Systematically QA test a web application and fix bugs found. (gstack) - Bash - Read - Write - Edit - Glob - Grep - AskUserQuestion - WebSearch

### qa-only

- **Slug:** `qa-only`
- **Path:** `C:\Users\esfar\.agents\skills\qa-only\SKILL.md`
- **Description:** Report-only QA testing. (gstack) - Bash - Read - Write - AskUserQuestion - WebSearch

### receiving-code-review

- **Slug:** `receiving-code-review`
- **Path:** `C:\Users\esfar\.agents\skills\receiving-code-review\SKILL.md`
- **Description:** Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation

### requesting-code-review

- **Slug:** `requesting-code-review`
- **Path:** `C:\Users\esfar\.agents\skills\requesting-code-review\SKILL.md`
- **Description:** Use when completing tasks, implementing major features, or before merging to verify work meets requirements

### retro

- **Slug:** `retro`
- **Path:** `C:\Users\esfar\.agents\skills\retro\SKILL.md`
- **Description:** Weekly engineering retrospective. (gstack) - Bash - Read - Write - Glob - AskUserQuestion

### review

- **Slug:** `review`
- **Path:** `C:\Users\esfar\.agents\skills\review\SKILL.md`
- **Description:** Pre-landing PR review. (gstack) - Bash - Read - Edit - Write - Grep - Glob - Agent - AskUserQuestion - WebSearch

### scrape

- **Slug:** `scrape`
- **Path:** `C:\Users\esfar\.agents\skills\scrape\SKILL.md`
- **Description:** Pull data from a web page. (gstack) - Bash - Read - AskUserQuestion

### setup-browser-cookies

- **Slug:** `setup-browser-cookies`
- **Path:** `C:\Users\esfar\.agents\skills\setup-browser-cookies\SKILL.md`
- **Description:** Import cookies from your real Chromium browser into the headless browse session. (gstack)

### setup-deploy

- **Slug:** `setup-deploy`
- **Path:** `C:\Users\esfar\.agents\skills\setup-deploy\SKILL.md`
- **Description:** Configure deployment settings for /land-and-deploy.

### setup-gbrain

- **Slug:** `setup-gbrain`
- **Path:** `C:\Users\esfar\.agents\skills\setup-gbrain\SKILL.md`
- **Description:** "Set up gbrain for this coding agent: install the CLI, initialize a local PGLite or Supabase brain, register MCP, capture per-remote trust policy. (gstack)"

### ship

- **Slug:** `ship`
- **Path:** `C:\Users\esfar\.agents\skills\ship\SKILL.md`
- **Description:** "Ship workflow: detect + merge base branch, run tests, review diff, bump VERSION, update CHANGELOG, commit, push, create PR. (gstack)" - Bash - Read - Write - Edit - Grep - Glob - Agent - AskUserQuestion - WebSearch

### skillify

- **Slug:** `skillify`
- **Path:** `C:\Users\esfar\.agents\skills\skillify\SKILL.md`
- **Description:** Codify the most recent successful /scrape flow into a permanent browser-skill on disk. (gstack) - Bash - Read - Write - AskUserQuestion

### spec

- **Slug:** `spec`
- **Path:** `C:\Users\esfar\.agents\skills\spec\SKILL.md`
- **Description:** Turn vague intent into a precise, executable spec in five phases. (gstack) - Bash - Read - Grep - Glob - AskUserQuestion

### subagent-driven-development

- **Slug:** `subagent-driven-development`
- **Path:** `C:\Users\esfar\.agents\skills\subagent-driven-development\SKILL.md`
- **Description:** Use when executing implementation plans with independent tasks in the current session

### sync-gbrain

- **Slug:** `sync-gbrain`
- **Path:** `C:\Users\esfar\.agents\skills\sync-gbrain\SKILL.md`
- **Description:** Keep gbrain current with this repo's code and refresh agent search guidance in CLAUDE.md. Wraps the gstack-gbrain-sync orchestrator with state (gstack)

### systematic-debugging

- **Slug:** `systematic-debugging`
- **Path:** `C:\Users\esfar\.agents\skills\systematic-debugging\SKILL.md`
- **Description:** Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes

### test-driven-development

- **Slug:** `test-driven-development`
- **Path:** `C:\Users\esfar\.agents\skills\test-driven-development\SKILL.md`
- **Description:** Use when implementing any feature or bugfix, before writing implementation code

### unfreeze

- **Slug:** `unfreeze`
- **Path:** `C:\Users\esfar\.agents\skills\unfreeze\SKILL.md`
- **Description:** Clear the freeze boundary set by /freeze, allowing edits to all directories again. (gstack)

### using-git-worktrees

- **Slug:** `using-git-worktrees`
- **Path:** `C:\Users\esfar\.agents\skills\using-git-worktrees\SKILL.md`
- **Description:** Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback

### using-superpowers

- **Slug:** `using-superpowers`
- **Path:** `C:\Users\esfar\.agents\skills\using-superpowers\SKILL.md`
- **Description:** Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions

### verification-before-completion

- **Slug:** `verification-before-completion`
- **Path:** `C:\Users\esfar\.agents\skills\verification-before-completion\SKILL.md`
- **Description:** Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always

### writing-plans

- **Slug:** `writing-plans`
- **Path:** `C:\Users\esfar\.agents\skills\writing-plans\SKILL.md`
- **Description:** Use when you have a spec or requirements for a multi-step task, before touching code

### writing-skills

- **Slug:** `writing-skills`
- **Path:** `C:\Users\esfar\.agents\skills\writing-skills\SKILL.md`
- **Description:** Use when creating new skills, editing existing skills, or verifying skills work before deployment

