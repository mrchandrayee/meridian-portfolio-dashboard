# Meridian — Portfolio Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/meridian-portfolio-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable frontend reconstruction of the uploaded **18.13-second** screen recording (720 × 1280, 30 fps).

## Run
1. Extract `meridian-portfolio-dashboard.zip`.
2. Open `index.html` in Chrome, Edge, Firefox or Safari.
3. Select a chart period (1D, 1W, 1M, 3M, 1Y, All).
4. Try Filters, Refresh, Asset mix mode, market-watch reorder and the source buttons in Market notes.
5. Use the top navigation, search, help and profile controls to explore demo interactions.

No npm install, build tool, API key or backend is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## What is visible in the video

The title/brand shown at the opening is **Meridian** with the tagline **Your whole portfolio, in motion.** The main screen is a dark financial portfolio dashboard with a lime-green chart and accents.

Top navigation:
- Overview
- Portfolio
- Cards
- Vault
- Ledger
- Preferences

The selected page is **Portfolio**, with the heading **Holdings performance**.

### Main metrics and cards
- Net gains: `$12,406.80` (shown with a positive percentage)
- Total holdings: `$128,722.15`
- Equities: `$6,214.30`
- Treasuries: `$3,080.10`
- Real estate: `$1,912.11`
- Other assets: `$1,199.23`

### Portfolio performance chart
The chart has a lime area/line and vertical bar texture. Period controls visible:
`1D`, `1W`, `1M`, `3M`, `1Y`, `All`.

The video changes the selected range, including `1M` and `All`, and the chart profile/axis labels update.

### Market watch
Ticker row shows:
- NVDA — `$118.42` (negative)
- SHOP — `$74.15` (positive)
- ADBE — `$512.90` (+0.73%)
- TSLA — `$246.30` (negative)

### Bottom cards
- **Asset mix** with a `By class` selector and colored bars for Treasuries, Equities, Real estate and Crypto.
- **Volatility score**, animated semi-circle gauge; visible examples include 31 and 57/100.
- **Market notes**. Visible note: “Treasury yields slipped 18 basis points this week as inflation printed softer than forecast, lifting long-duration bonds.” Source chips: Q, WSJ, BL, RT, FT.

The recording demonstrates period selection, a Filters control, a one-click refresh/roll of the board, and opening/expanding the volatility and market notes cards.

## Source-code extraction note

This recording shows a running browser dashboard, not an editor or readable source-code panel. There are no original HTML/CSS/JavaScript source lines to transcribe from the screen. The supplied `index.html`, `styles.css` and `app.js` are a new implementation reconstructed from the visible interface, labels, sample values and interactions. This is not the original Meridian source repository.

## Included functionality
- Dark responsive financial dashboard and navigation.
- Net gains, holdings, asset breakdown and market-watch ticker row.
- SVG performance chart with six working date-range controls.
- Refresh action updates sample totals and volatility gauge.
- Filters modal with asset-class and performance selectors.
- Asset mix toggles between class/value sample views.
- Market watch reorder control.
- Volatility gauge with animated value indicator.
- Market notes source chips and expanded note dialog.
- Search, help and profile dialogs.
- Toast feedback and mobile-responsive layout.

## Files
- `index.html` — dashboard structure and SVG chart.
- `styles.css` — dark UI, cards, chart layout, gauge, responsive breakpoints.
- `app.js` — chart datasets, range selection, sample metrics, filters and dialogs.
- `README.md` — video observations and run instructions.

## Limitations
This is a frontend-only demo. All portfolio values, chart data, tickers and news text are illustrative samples. No brokerage connection, real-time quote feed, market data API, login, payments, ledger persistence or financial advice is provided. Filters and search demonstrate UI behavior; they do not query a live financial account. Some small labels and values in the source video are not legible at 720×1280, so the implementation focuses on the clearly visible content.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
