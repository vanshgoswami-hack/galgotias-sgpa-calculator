# Galgotias SGPA Calculator

A simple way to estimate your semester result. Enter your course marks and credits to see the scaled score, grade, pass checks, and SGPA as you go.

**Try the live calculator:** [Open the SGPA portal](https://vanshgoswami-hack.github.io/galgotias-sgpa-calculator/)

> This is an independent student project, not an official Galgotias University service. Check the current rules with the Examination Cell before relying on an estimate.

## Using the calculator

1. Choose Theory or Lab / Practical for each course.
2. Add credits and marks. Course names are optional; you can add or remove rows.
3. Follow the scaled breakdown and pass checks shown under each course.
4. Review the summary at the bottom, then print or save it as a PDF if you need a copy.

## How marks are counted

Every component is halved and then added to get a score out of 100:

- **Theory:** (IA-1 + IA-2 + MTE + ETE) ÷ 2
- **Lab / Practical:** (Lab Internal + MTE + ETE) ÷ 2

A course is marked **F** if any of these minimums are missed: Internal marks + MTE must be at least 40/100, ETE at least 25/100, and the final score at least 40/100. Grades run from O (10 points) to F (0 points). SGPA is the credit-weighted average of the grade points.

## Desktop view

![Desktop screenshot of the SGPA calculator portal](https://github.com/user-attachments/assets/cac11ee5-8086-4806-9dd9-47e7d7f70f37)

## A note on the build

The portal is made with HTML, CSS, and JavaScript. HTML lays out the page and course form, CSS handles desktop, mobile, and print views, and JavaScript updates the calculations while you type. Marks stay in the open browser page; there is no app account or server storing them.

The main files are index.html, style.css, and script.js. The calculation flow and file roles are described in [the architecture notes](docs/ARCHITECTURE.md).
