# Tasks

## 1. Language resolution and persistence

- [x] 1.1 Implement supported-language resolution from validated preference cookies and weighted browser preferences; verify French/Portuguese variants, quality ordering, invalid inputs, and Portuguese fallback with unit tests.
- [x] 1.2 Implement a protected language-selection POST and persistent browser cookie; verify both anonymous and authenticated selection, cookie flags, origin rejection, invalid preferences, and safe return targets in HTTP tests.

## 2. Localized interface and workflows

- [x] 2.1 Create complete French and European Portuguese message catalogs and render language-aware views and accessible flag controls in the shared page shell; test labels, document language, mobile layout, and keyboard focus.
- [x] 2.2 Localize login, lookup, and user-facing errors using safe message keys while preserving status and response contracts; test success and failure scenarios in both languages.
- [x] 2.3 Localize upload and replacement flows and preserve pending review safely when switching; test upload errors, search context, cross-session token rejection, expiry, and no unintended publication.
- [x] 2.4 Document language detection, browser persistence, and supported locales in the README; verify the description matches observable behavior.

## 3. Integration validation

- [x] 3.1 Run typecheck, lint, unit and HTTP integration tests, and build; verify no existing authentication, photo, or upload behavior regresses.
- [x] 3.2 Run browser checks for anonymous and authenticated pages, persisted preference, language controls, and pending replacement on desktop and mobile widths; verify existing security headers remain effective.
