# Renlo Website

Static, zero-build marketing, support, legal, and account portal for **Renlo** (renewal, UPI AutoPay & warranty vault). Designed with the **Carbon Electric** theme and `?embed=app` mode for mobile WebView / Custom Tab rendering.

## Files

- `index.html` — Landing page, feature overview, and INR/USD pricing toggle
- `login.html` — Sign-in page (Google OAuth & email magic link)
- `account.html` — Account profile, plan badge, and JSON/CSV export
- `delete-account.html` — Self-serve account & data deletion page
- `support.html` — Searchable FAQ, UPI AutoPay cancel guides, and support form
- `privacy.html` — Privacy Policy
- `terms.html` — Terms of Service
- `refunds.html` — Refund & Cancellation Policy
- `splash.html` — Branded app/web splash screen with auto-fade and reduced-motion support
- `css/theme.css` — Shared design tokens and embed-mode styles
- `js/layout.js` — Shared header, footer, logo, mobile drawer, and `?embed=app` helper
- `js/auth.js` — Supabase Auth wrapper with localStorage demo fallback
- `assets/` — Brand SVG icon and favicon

## Local Preview

```bash
npx serve .
# or
python3 -m http.server 8000
```

## GitHub Pages Hosting

This repository includes `.github/workflows/pages.yml` and `.nojekyll` to publish only the static site files (`*.html`, `assets/`, `css/`, `js/`, `.nojekyll`) on every push to `main`.

1. In GitHub repository settings, go to **Settings → Pages → Source** and select **GitHub Actions**.
2. **Note on private repos:** GitHub Pages on a **private** repository requires **GitHub Pro, Team, or Enterprise**. On GitHub Free, the repository must be **public** to serve Pages.

## Pending Configuration (Later)

1. **Supabase Auth (`js/auth.js`)**
   - Replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY` (use only the public `anon` key, never `service_role`).
   - Add your hosted redirect URL(s) in Supabase Auth settings (e.g., `https://23f3004075.github.io/Renlo-site/account.html` and with `?embed=app` if used in WebView).
   - Confirm whether account deletion should call RPC `delete_user_account` or invoke the `delete-account` Edge Function.
   - Replace `SAMPLE_RECORDS` in `exportData()` with a live user-scoped Supabase query.
2. **Support Form (`support.html`)**
   - Set `FORMSPREE_ENDPOINT` (Formspree/Web3Forms URL). Until set, the form falls back to `mailto:support@renlo.app`.
3. **Legal & Store Launch Placeholders**
   - Replace bracketed placeholders (`[Insert Launch Date]`, `[Insert Date]`, `[Company / Developer Legal Name]`, `[Web Payment Processor]`, `[Registered Business Address, India]`, `[Jurisdiction, e.g., India]`, `[City, State]`, `[7-day / 14-day]`) and remove the amber Template Notice callouts in `privacy.html` and `terms.html`.
   - Wire real Google Play / Apple App Store links in `index.html`.
