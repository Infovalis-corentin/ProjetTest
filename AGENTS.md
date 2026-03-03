# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A static front-end dashboard application (French locale) built with vanilla HTML, CSS, and JavaScript. It displays KPI stat cards, Chart.js graphs (line + doughnut), a notification panel, and a recent activity feed. There is no build step, bundler, or back-end — files are served directly via XAMPP at `http://localhost/test/`.

## Running Locally

Open `index.html` in a browser (or navigate to the XAMPP URL). No install, build, or test commands exist.

## Git Workflow

The repository uses **git-flow**:

- `main` — production releases
- `develop` — integration branch (default remote HEAD)
- `feature/*` — feature branches off `develop`

Always branch features from `develop` and merge back into `develop`.

## Architecture

All code lives in three files at the repo root:

- **`index.html`** — Single-page layout: sidebar nav, sticky header (search, theme toggle, notification button, user profile), stats grid, charts grid, and activity list. External CDN deps: Font Awesome 6.4 and Chart.js.
- **`styles.css`** — Full styling with CSS custom properties. Supports light/dark themes via `body[data-theme]` overriding `:root` variables. Responsive at 768px breakpoint (sidebar collapses off-screen, grid switches to single column).
- **`script.js`** — All interactivity in a single file:
  - **Theme switcher** — toggles `data-theme` attribute on `<body>`, persists to `localStorage`, and updates Chart.js tooltip/grid/text colors via `updateChartsTheme()`.
  - **Notification system** — in-memory array of notification objects rendered into a dropdown panel (`renderNotifications`, `markAsRead`, `deleteNotification`, `markAllAsRead`). Panel opens/closes on button click; closes on outside click.
  - **Charts** — two Chart.js instances (`salesChart` line, `categoryChart` doughnut) with French-locale formatting (`fr-FR`).
  - **Stat animation** — `animateValue()` animates stat numbers from 0 on page load using `requestAnimationFrame`.
  - **Sidebar toggle** — mobile hamburger menu toggling `.sidebar.active`.

## Key Conventions

- **Locale**: All UI text is in French. Use French for any new labels, messages, or placeholder text.
- **Theming**: Any new UI must respect the CSS custom property system (`--bg-primary`, `--bg-secondary`, `--text-primary`, `--text-secondary`, `--border-color`). If adding Chart.js instances, hook into `updateChartsTheme()` so colors update on theme toggle.
- **No build tools**: Do not introduce bundlers, transpilers, or package managers unless explicitly requested.
- **CDN dependencies**: Font Awesome and Chart.js are loaded from CDN in `index.html`. There is no `node_modules` or `package.json`.
- **Notification element IDs**: `script.js` references `notificationBtn`, `notificationPanel`, `notificationList`, `notificationBadge`, and `markAllRead` by ID, but several of these IDs are **missing from `index.html`** (the HTML uses class-based selectors like `.notification-btn` and `.badge` instead). Any work on the notification feature must reconcile these references.
