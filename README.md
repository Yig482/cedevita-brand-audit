# Brand audit: Cedevita vs instant-drink competitors (Croatia, Oct–Nov 2026)

Interactive dashboard comparing Cedevita (Atlantic Grupa) with Toco Loco, store brands and value brands in
Konzum, Lidl, Spar, Plodine, Tommy and Kaufland: price per kg, promotions and shelf listings over 8 weeks.
Static site (HTML/CSS/JS + Chart.js), no build step.

- `data.js`: prices and listing counts from the retailers' published daily price lists (cijene.dev archive)
- `app.js`: computes price per kg, promotion shares and the scorecard, and renders the charts
- Deploy: import the repo in Vercel (Framework preset: **Other**, no build command).
