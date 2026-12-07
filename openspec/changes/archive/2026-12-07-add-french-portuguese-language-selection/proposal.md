# Proposal

## Why

Visitors need to use the application in French or European Portuguese rather than the current English-only interface. A consistent language choice should be available before and after authentication.

## What Changes

- Show French and Portuguese flag controls at the top right of every application HTML page.
- Translate user-facing application text into French and European Portuguese.
- Initially select a supported browser language, falling back to European Portuguese, and persist explicit choices for future visits in the same browser.
- Preserve existing search, authentication, upload, and replacement behavior while switching language.

## Capabilities

### New Capabilities

- `language-selection`: Browser-based language selection, persistence, accessible controls, and translated application pages.

### Modified Capabilities

None.

## Impact

Server-rendered views, route messages, error handling, styling, and HTTP/browser tests need updating. Language preference is browser-specific and independent of shared account sessions. No additional language or translation service is required.
