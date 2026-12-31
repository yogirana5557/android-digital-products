# Android & KMP AI Coding Agent Starter Kit (Free Sample & Checklist)

Open-source sample repository and file map for the **Android & KMP AI Agent Starter Kit (Claude Code, Cursor & Nav3 — 2027)**.

Generic `CLAUDE.md` and Cursor rule packs are written for Next.js / SaaS monorepos. Drop them into an Android or Kotlin Multiplatform workspace and coding agents still guess Gradle tasks, emit `GlobalScope` / `runBlocking`, collect Compose state without lifecycle awareness, read `*.keystore` secrets, or fight **Jetpack Navigation 3 (Nav3)** with deprecated `NavController` string routes.

---

## Get the Full Drop-In ZIP (20 Files) + 17-Page Playbook PDF ($12)

If these free starter files stop AI hallucinations in your repo, grab the complete package on Gumroad:
- **[Get the Full Drop-In Kit + PDF on Gumroad ($12)](https://yogirana.gumroad.com/l/android-ai-agent-kit)** *(20 copy-paste files: 3 `CLAUDE.md` stack templates, `AGENTS.md`, 6 `.cursor/rules/*.mdc` files, `.claude/settings.json` security hooks, 5 slash commands, MCP config, and the 17-page illustrated Field Manual PDF — lifetime updates included)*

---

## Complete Kit Checklist (`android-ai-agent-kit.zip` + 17-Page Playbook)

### `CLAUDE.md` & Cross-Tool Contracts
- [x] **Sample 1**: `CLAUDE-android-single-module.md` *(Included Free Below)*
- [ ] **Template 2**: `CLAUDE-android-multimodule.md` (`:feature`, `:domain`, `:data` strict boundaries + convention plugins)
- [ ] **Template 3**: `CLAUDE-kmp-cmp.md` (`commonMain`, zero `java.*`, `CommonFlow`, iOS `isStatic` linker guards)
- [ ] **Universal**: `AGENTS.md` (Antigravity, OpenAI Codex CLI, Gemini CLI baseline contract)

### Scoped `.cursor/rules/*.mdc` Pack
- [ ] `01-kotlin-coroutines.mdc` — `viewModelScope`, `WhileSubscribed(5_000)`, `CancellationException` rethrow, Kotlin 2.3 K2 strictness
- [ ] `02-jetpack-compose.mdc` — `collectAsStateWithLifecycle`, `@Immutable`, `drawWithCache` deferrals, adaptive `WindowSizeClass`
- [x] `03-navigation3-nav3.mdc` — Navigation 3 (`SnapshotStateList`, `NavKey`, `NavDisplay`, Deep Links) *(Included Free Below)*
- [ ] `04-room-offline-outbox.mdc` — Atomic `@Transaction` Outbox + `syncGeneration` ACKs + `KEEP` worker + pull guards
- [ ] `05-android17-compliance.mdc` — 16 KB page-size ELF alignment, `ACCESS_LOCAL_NETWORK`, targetSdk 37 limits
- [ ] `06-gradle-libs-toml.mdc` — Version Catalog (`libs.versions.toml`) & `build-logic` cache hygiene

### `.claude/` Security Hooks, Slash Commands & MCP Config
- [ ] `.claude/settings.json` — Blocks reads on `*.keystore`, `*.jks`, `local.properties`, `.env`; restricts Gradle actions safely
- [ ] `.claude/hooks/post-edit-verify.{sh,ps1}` — Fast cross-platform post-edit `GlobalScope` & diff guard
- [ ] 5 Slash Commands: `/plan-feature`, `/migrate-nav2-to-nav3`, `/fix-gradle-error`, `/review-coroutines`, `/android17-audit`
- [ ] `mcp-configs/android-mcp-stack.json` — `ast-grep` structural search + `android-mcp` ADB bridge setup

---

## Free Sample 1: `CLAUDE-android-single-module.md`

```markdown
# CLAUDE.md — Android Compose (Single-Module)

## Verification & Gradle Rules
- **Never guess task names or run clean builds unnecessarily.** Use exact wrapper tasks:
  - Unit tests: `./gradlew testDebugUnitTest`
  - Compose & Android Lint: `./gradlew lintDebug`
  - Assemble APK: `./gradlew assembleDebug`
  - Focused test class: `./gradlew testDebugUnitTest --tests "com.example.feature.MyTest"`
- Ensure `JAVA_HOME` resolves JDK 17 or JDK 21 before running Gradle. Do not downgrade `gradle-wrapper.properties`.
- Read actual compiler/Gradle failure output before editing; never blindly retry failed builds.

## Architecture & UI Rules
- **UI Toolkit:** Jetpack Compose + Material 3 only. Never generate XML layouts or legacy `Fragment`s unless editing an existing legacy screen.
- **Unidirectional Data Flow:** Hold UI state as an immutable `@Immutable data class` inside a `ViewModel` exposed via `StateFlow`. Collect flows in Composables strictly via `collectAsStateWithLifecycle()`, never `.collectAsState()`.
- **No business logic in Composables:** Screens take `(state: UiState, onIntent: (UiIntent) -> Unit)` cleanly so Previews and tests require zero DI/Hilt setup.
- **Navigation 3 (`Nav3`):** Use user-owned `SnapshotStateList<NavKey>` + `NavDisplay` + `entryProvider`. Never introduce legacy `NavHost` / string-route `NavController`.

## Concurrency & Offline Safety
- Scope coroutines to `viewModelScope` or structured child scopes; never use `GlobalScope` or `runBlocking` in production code (Kotlin 2.3 K2 strict check).
- Always rethrow `CancellationException` inside broad `catch` blocks so structured cancellation stays intact.
- Use `SharingStarted.WhileSubscribed(5_000)` with `stateIn`.

## Security & Scope Constraints
- Never read, print, or modify `*.keystore`, `*.jks`, `local.properties`, or `google-services.json`.
- Keep diffs tightly scoped to requested features. Do not reformat unrelated files.
```

---

## Free Sample 2: `.cursor/rules/03-navigation3-nav3.mdc`

```markdown
---
description: Mandates Jetpack Navigation 3 (Nav3) state-owned backstacks over legacy NavController patterns
globs: ["**/*Nav*.kt", "**/*Route*.kt", "**/*Destination*.kt", "**/MainActivity.kt"]
alwaysApply: false
---
# Navigation 3 (Nav3) Architecture Rules

- **Do NOT generate legacy Navigation 2 (`NavHost`, `NavController.navigate("route")`, `composable<T>()`).**
- **Type-Safe Keys:** Define every screen destination as `@Serializable data object` or `@Serializable data class` implementing `NavKey`.
- **User-Owned Backstack:** Represent navigation history explicitly with `rememberNavBackStack(...)` or `SnapshotStateList<NavKey>`:
  - Push: `backStack.add(NoteDetailKey(id))`
  - Pop: `backStack.removeLastOrNull()`
  - Auth swap: replace root stack elements cleanly without retaining unauthenticated back entries.
- **Render with `NavDisplay`:** Wire entries via `entryProvider { entry<NoteDetailKey> { key -> ... } }` and scope per-entry ViewModels using `rememberViewModelStoreNavEntryDecorator()`.
- **Deep Links:** Parse incoming `Intent` URIs explicitly and construct a multi-entry `List<NavKey>` synthetic stack (e.g., `[HomeKey, DetailKey(id)]`) so system Back always walks upward coherently.
- **Multi-Pane Adaptive Scenes:** Use Nav3 `SceneStrategy` / `ListDetailSceneStrategy` for two-pane tablet/foldable layouts instead of manual boolean `isTablet` branches.
```

---

**[Get All 20 Files + 17-Page Playbook PDF ($12)](https://yogirana.gumroad.com/l/android-ai-agent-kit)**
