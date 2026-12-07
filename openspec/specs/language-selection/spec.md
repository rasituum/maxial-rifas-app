# language-selection Specification

## Purpose

Allow visitors to use the application consistently in French or European Portuguese, before and after authentication.

## Requirements

### Requirement: Language controls on every page
Every application HTML page SHALL display French and Portuguese flag controls at the top right. Each control SHALL have an accessible language name and indicate the selected language without relying on the flag alone.

#### Scenario: Anonymous and authenticated pages
- **WHEN** a visitor opens login, search, upload, replacement confirmation, or an HTML error page
- **THEN** both language controls are available at the top right and can be operated by keyboard

#### Scenario: Switch languages
- **WHEN** a visitor chooses a different language
- **THEN** the current page is shown in that language without performing an unrelated action

### Requirement: Initial language selection
In the absence of a valid saved preference, the system SHALL select the first supported language in the browser's ordered language preferences, matching French and Portuguese language variants by their primary language. If none is supported, it SHALL select European Portuguese.

#### Scenario: Browser preference
- **WHEN** an unsaved visitor prefers an unsupported language followed by French
- **THEN** the application displays French

#### Scenario: Portuguese variant
- **WHEN** an unsaved visitor's highest-priority supported browser language is a Portuguese variant
- **THEN** the application displays European Portuguese

#### Scenario: Fallback
- **WHEN** browser preferences are absent, invalid, or have no supported language
- **THEN** the application displays European Portuguese

### Requirement: Persistent explicit choice
An explicit language choice SHALL persist in the same browser across visits, login, logout, session expiry, and server restart, until the visitor chooses the other language or clears browser storage. A valid saved preference SHALL override browser preferences.

#### Scenario: Returning visitor
- **WHEN** a visitor selects French and returns with Portuguese browser preferences
- **THEN** the application displays French

#### Scenario: Invalid stored value
- **WHEN** a saved preference is unsupported or malformed
- **THEN** the system ignores it and uses initial language selection

### Requirement: Translated application content
Application-produced HTML page titles, labels, buttons, navigation, image alternatives, confirmations, and user-facing validation and error messages SHALL be presented in the selected language. Portuguese text SHALL use European Portuguese. Dynamic values such as photo numbers SHALL be preserved.

#### Scenario: Errors and dynamic values
- **WHEN** a visitor receives an invalid-number error or reviews a replacement in the chosen language
- **THEN** the message is translated and the relevant number remains correct

#### Scenario: Document language
- **WHEN** a page is rendered in either supported language
- **THEN** its HTML language attribute identifies the selected language

### Requirement: Preserve functional state
Selecting a language SHALL preserve authentication and the current safe navigation context without submitting search, upload, replacement confirmation, or cancellation actions. Sensitive tokens and external redirect destinations SHALL NOT be exposed or accepted through the selection mechanism.

#### Scenario: Search context
- **WHEN** a visitor switches language while viewing a photo search result
- **THEN** the visitor remains authenticated and sees the same result in the new language

#### Scenario: Pending replacement
- **WHEN** an administrator switches language while reviewing a pending replacement
- **THEN** the replacement remains pending and requires explicit confirmation
