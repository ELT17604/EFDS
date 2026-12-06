# Morrow Studio

A small, responsive demo workspace built to demonstrate **ELT Group Global UI Design System v1.0.0**.

## Run locally

No build step or package installation is required.

- Open `index.html` directly in a modern browser, or
- Run a local static server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Included interactions

- Responsive desktop sidebar and mobile bottom navigation
- Overview, Projects, Activity and Settings views
- Project search and status filters
- Create-project dialog with required-field validation
- System / Light / Dark theme selection
- Chinese, English, Japanese and Swedish interface language selection
- Theme and language preferences saved in browser local storage
- Reduced-motion support and keyboard-visible focus styles

## Demo data

The dashboard metrics, chart and activity feed are illustrative demo data. Creating a project changes the current in-memory list; the sample project list resets when the page is refreshed. No backend, account system or remote data service is connected.

## Project files

```text
morrow-studio/
├── index.html
├── styles.css
├── app.js
├── README.md
├── PROJECT_DESIGN_PROFILE.md
└── assets/
    └── mark.svg
```

## Version

`1.0.0` · Demo / Stable presentation baseline

©2026 ELT Group
