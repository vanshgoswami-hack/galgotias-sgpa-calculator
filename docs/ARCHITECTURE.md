# Architecture and walkthrough

## System overview

This is a client-side static web application. The page is served as three files; there is no API server, database, account system, or submission endpoint.

```mermaid
flowchart TB
  subgraph Browser
    UI[index.html\nPortal structure and course template]
    CSS[style.css\nInstitutional UI, breakpoints, print rules]
    JS[script.js\nInput events and calculation state]
    UI --> CSS
    UI --> JS
    JS --> DOM[Updated course rows and summary]
    DOM --> PRINT[Browser print dialog]
  end
  PUSH[Push to main] --> ACTION[GitHub Actions Pages workflow]
  ACTION --> HOST[GitHub Pages]
```

## File responsibilities

### `index.html`

Defines the institutional header, examination page title, policy strip, gradebook column headings, course-row template, grade scale, result summary, controls, and footer. Stable IDs and classes connect the template to the existing calculator logic.

### `style.css`

Defines the crimson, charcoal, slate, and gold theme; gradebook row layout; alternating row colors; mobile course-card layout below 768 px; accessible input focus rings; optional dark appearance; and a print stylesheet that removes interactive controls and lays out a formal summary.

### `script.js`

Owns dynamic row creation/removal, type switching, range clamping, grade mapping, course pass checks, semester status, summary values, theme toggle, reset, and browser print invocation. It stores state only in the current page session.

## Calculation flow

1. Each subject row exposes Theory or Lab/Practical fields and credits.
2. Entered component marks are halved and summed to a final score out of 100.
3. A course fails if final score is below 40, ETE below 25/100, or the combined internal/MTE score below 40/100.
4. The numeric final score maps to grade points; any qualification failure sets grade F and zero points.
5. The summary uses the credit-weighted grade point formula: `Σ(credits × points) ÷ Σ(credits)`.

Incomplete rows are excluded from the SGPA numerator and denominator. The semester status stays in progress until all course rows have complete marks and credits; any completed failed course marks the semester as failed.

## Responsive behavior

- **Desktop/tablet:** course identity, credits, assessment fields, grade, and checks form a compact gradebook row.
- **Mobile (under 768 px):** the table header is removed and each course becomes a bordered card. Input labels appear above each field to keep the form readable without horizontal scrolling.
- **Print:** controls, navigation, helper panels, and remove buttons are hidden. The gradebook, course-level checks, criteria, and official summary remain visible in a landscape grade-sheet layout.

## Hosting

GitHub Actions uploads the repository root as a Pages artifact and deploys it on pushes to `main`. The workflow uses the documented `configure-pages`, `upload-pages-artifact`, and `deploy-pages` actions. No build step is required.

## Privacy and affiliation

Marks stay in browser memory and are not posted to an application backend. Inter is requested from Google Fonts when network access is available. The Galgotias University name and GU emblem treatment are used as a visual reference for this independent student utility; this is not an official University portal.

## Screenshots

Actual UI captures are pending. The available browser tool blocks access to the local `file://` app, so no simulated images are represented as screenshots. Capture these views once the page is opened in a permitted browser session:

1. Desktop gradebook, policy strip, and summary.
2. Mobile course card with Theory inputs.
3. Mobile Lab/Practical inputs and pass/fail criteria.
4. Print preview with the result summary.
