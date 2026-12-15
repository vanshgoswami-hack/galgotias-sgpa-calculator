# How the calculator works

The SGPA calculator runs inside your browser. There is no app server, database, or sign-in page. Your marks stay in the open page and are cleared when you close or reset it.

## The three main files

- **index.html** lays out the university-style portal, course rows, grade scale, and result summary.
- **style.css** sets the colors and layout, changes the gradebook into course cards on small screens, and prepares a clean print view.
- **script.js** adds and removes courses, switches Theory and Lab fields, applies the mark limits, and updates grades and results as you type.

## From marks to SGPA

1. The calculator halves each entered mark and adds the components to produce a course score out of 100.
2. It checks the course score, ETE mark, and combined internal plus MTE score against their pass minimums.
3. It maps the final score to a grade and grade points. A missed pass requirement gives the course an F and zero points.
4. It weights each course's points by its credits and averages them for the SGPA.

## On different screens

The desktop layout keeps courses in a compact gradebook. On a phone, the same rows become labeled course cards. Printing hides the controls and formats the courses and result summary as a grade sheet.

## About the portal design

The Galgotias University name and emblem treatment are a visual reference for an independent student project. This calculator is not an official University service. The desktop screenshot is in the root [README](../README.md).
