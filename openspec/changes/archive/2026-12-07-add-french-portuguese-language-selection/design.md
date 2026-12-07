# Design

## Context

The Express application renders HTML on the server without a frontend framework or client scripts. Views share a page wrapper, while user-visible messages originate in both routes and upload errors. A strict content security policy disallows scripts. Replacement review is currently returned by an upload POST and is tied to a session and a pending token.

## Goals / Non-Goals

**Goals:** Keep language selection available without JavaScript, independently of authentication, and maintain the existing protection and upload workflows.

**Non-Goals:** Translate source code or project documentation, introduce user profiles, or add an external translation service.

## Decisions

- Resolve a validated preference cookie first; otherwise parse weighted `Accept-Language` entries, ignoring invalid or zero-quality entries and matching `fr` and `pt` primary tags in preference order, with Portuguese as fallback. Use a long-lived, SameSite=Lax cookie, HttpOnly and Secure in production, separate from the session cookie. Session-only storage would lose the preference on logout or restart.
- Use server-rendered, accessible flag buttons with names and active-state indication in the shared page shell. A same-origin POST updates the preference, preserving the existing origin checks; no scripts, external flag assets, or new framework are needed. Provide mobile layout and visible focus.
- Pass language and typed message keys through views and error handlers, using a local complete translation catalog; do not translate arbitrary exception strings or log data. Preserve HTTP status codes, security headers, image responses, and existing escaping. Render human-facing HTML errors through the shared shell where appropriate while keeping image/API error contracts intact.
- Allow only validated internal return contexts. Search results retain their normalized number; review pages use a session-bound pending-token lookup and re-render without publishing or cancelling. Do not put pending tokens into language-choice redirect URLs. If a pending review expired, show a localized actionable result. Other POST response pages must not be re-submitted on switch. Never accept arbitrary external return URLs.
- Use the `fr` and `pt-PT` document language tags. Flags remain supplemented by textual accessible names because flags alone do not identify a language reliably.

## Risks / Trade-offs

- Missing translations or raw English errors → enumerate all visible messages and check catalog completeness and error paths in tests.
- Switching on the replacement page could accidentally commit or lose state → explicitly test that the pending image and original remain unchanged until confirmation.
- Browser preferences and cookies are untrusted → parse and whitelist language tags and return contexts, reject cross-origin mutations, and do not weaken existing security headers.
- Unsaved form input cannot generally survive a server round trip, especially a selected file → preserve safe page context; users may need to reselect a file before submitting.

## Migration Plan

Deploy with no data migration. Existing browsers without a preference use their browser languages and fallback; existing sessions remain compatible. Roll back by redeploying the previous application; its code ignores the language cookie.
