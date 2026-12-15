# Galgotias University SGPA Calculator

A responsive, browser-only SGPA calculator styled as an institutional examination portal. Enter Theory or Lab/Practical marks, review the half-weight calculation and course-level pass checks, and print a provisional semester summary.

**Live demo:** [Open the SGPA calculator](https://vanshgoswami-hack.github.io/galgotias-sgpa-calculator/)

> **Independent student project:** This calculator is not an official Galgotias University service and is not endorsed by the University. Confirm marks, grade mapping, and passing rules with the Examination Cell before relying on them.

## Features

- Five editable course rows by default; add or remove courses as needed.
- Theory and Lab/Practical input modes.
- Half-weight scaling for every component, with a live per-course breakdown.
- Course-level pass/fail checks and a semester-level status.
- Live total credits, marks, percentage, grade points, and credit-weighted SGPA.
- Light institutional theme by default, optional dark display, mobile course cards, and print/PDF layout.
- All calculation runs in the browser. There is no application server or database.

## Run locally

Open `index.html` in a modern browser. No package installation or build step is required. The interface uses Inter from Google Fonts when available and falls back to system fonts otherwise.

## Walkthrough

1. Add a course name (optional) and select **Theory** or **Lab / Practical**.
2. Enter credits from 1 to 10 and fill the enabled marks fields. Inputs are capped at their stated maximum.
3. Read the scaled breakdown and each live qualification check beneath the course.
4. Review the semester status and summary after all course marks are entered.
5. Use **Print / Save PDF** for a formal grade-sheet view, or **Reset all** to start over.

### Marking rules represented

| Course type | Marks entered | Provisional final score | Qualification checks |
| --- | --- | --- | --- |
| Theory | IA-1 / 25, IA-2 / 25, MTE / 50, ETE / 100 | (IA-1 + IA-2 + MTE + ETE) ÷ 2 | IA-1 + IA-2 + MTE ≥ 40/100; ETE ≥ 25/100; final ≥ 40/100 |
| Lab / Practical | Lab Internal / 50, MTE / 50, ETE / 100 | (Lab Internal + MTE + ETE) ÷ 2 | Lab Internal + MTE ≥ 40/100; ETE ≥ 25/100; final ≥ 40/100 |

Grade points: O 10, A+ 9, A 8, B+ 7, B 6, C 5, P 4, F 0. SGPA is `Σ(credits × grade points) ÷ Σ(credits)`.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the component map, calculation flow, rendering behavior, and deployment details.

```mermaid
flowchart LR
  U[Student input] --> H[index.html · semantic portal and course template]
  H --> J[script.js · DOM events and calculations]
  J --> R[Live course checks and semester summary]
  C[style.css · responsive, light/dark, print styles] --> H
  R --> P[Browser print / Save as PDF]
  W[GitHub Actions] --> G[GitHub Pages static hosting]
```

## Screenshots

No screenshots are committed yet. Capturing the actual local interface is blocked in the current browser environment, so this repository does not include generated or simulated images labeled as screenshots. The views to capture are: desktop gradebook and summary, mobile course cards, a completed pass/fail example, and print preview.

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. Once the project is pushed to the `main` branch and Pages is configured to use **GitHub Actions**, pushes to `main` deploy the static site. GitHub documents the Pages workflow steps and settings [here](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Project files

- `index.html` — institutional portal structure, course template, grade scale, and summary.
- `style.css` — institutional palette, responsive gradebook/cards, theme, focus states, and print rules.
- `script.js` — dynamic courses, validation, half-weight formulas, grades, qualification checks, SGPA, reset, theme, and print actions.
- `.github/workflows/deploy-pages.yml` — static GitHub Pages deployment.
