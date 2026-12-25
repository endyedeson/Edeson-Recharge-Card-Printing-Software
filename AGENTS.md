# AGENTS.md — Edeson Recharge Card Printing Software

This file gives future coding agents the context needed to work safely in this repository.

## Project overview

**Edeson Recharge Card Printing Software** is a frontend-only (Stage 1) static web app for managing and printing telecom recharge card vouchers (MTN, Airtel, Glo, 9mobile). It is inspired by the simplicity of Netdivo ePIN Manager but uses original Edeson branding and UI.

- **Current state:** static HTML/CSS/vanilla JS demo with sample data and simulated interactions.
- **No backend is implemented yet.** PHP/MySQL integration is planned (Stage 2+).
- **Do not introduce Node.js/NPM build tooling** or rewrite into a framework unless explicitly requested. The app is intended to run on standard static/PHP hosting.

## How to run

No build step.

```bash
# from repo root
python3 -m http.server 8000
# open http://localhost:8000
```

`index.html` redirects to `pages/login.html`.

## Tech stack / constraints

- **Frontend:** HTML5, CSS3, vanilla JavaScript, Bootstrap 5 (CDN), Font Awesome 6 (CDN), Google Fonts (Inter).
- **Planned backend:** PHP 8+ with MySQL (PDO).
- **No Node/NPM required** for runtime.
- Keep changes frontend-only unless a task explicitly asks for backend work.
- Preserve existing functionality/IDs/hooks when editing pages (many JS behaviors depend on specific element IDs and `data-*` attributes).

## Repository structure

```text
/
├── index.html                 # Redirect entry -> pages/login.html
├── README.md                  # Project/stage overview
├── AGENTS.md                  # This file
├── assets/
│   ├── css/
│   │   ├── style.css          # Main design system + components + page styles
│   │   └── responsive.css     # Responsive overrides (desktop/tablet/mobile)
│   ├── js/
│   │   ├── app.js             # Shared shell, menus, topbar, modals, toasts, demo data/helpers
│   │   ├── dashboard.js       # Dashboard page interactions (greeting, balance refresh, recent tx table)
│   │   └── printing.js        # Print/preview voucher logic (demo PIN placeholders)
│   └── images/
│       ├── logo/              # Brand assets (if present)
│       ├── illustrations/     # SVG illustrations (login, etc.)
│       └── networks/          # Network images (if present)
├── pages/                     # User-facing pages (and public pages)
└── admin/                     # Admin-facing pages
```

## Frontend routes (pages)

All routes are static HTML files.

### Public / entry
- `/index.html` — redirects to `/pages/login.html`.
- `/pages/login.html` — public homepage/login page (standalone layout, no app shell). Includes login/register/forgot-password/contact-support demo modals, top nav, Our Services preview section, and footer.
- `/pages/our-services.html` — public Our Services page (standalone layout, same public header/footer pattern).
- `/pages/faq.html` — FAQ page (uses app shell pattern).

### User app pages (`/pages/*.html`, shell-rendered)
- `/pages/dashboard.html` — main user dashboard.
- `/pages/fund-wallet.html` — wallet funding form/history (demo).
- `/pages/print-cards.html` — voucher configuration + live preview + print flow (demo).
- `/pages/inventory.html` — PIN inventory (also used for “Used PINs” view via query param).
- `/pages/import-pins.html` — CSV/PIN import UI (demo).
- `/pages/printing-history.html` — printing history (demo).
- `/pages/transactions.html` — transactions history (demo).
- `/pages/wallet-history.html` — wallet funding history (demo).
- `/pages/reports.html` — reports/stats (demo).
- `/pages/settings.html` — profile/settings UI (demo).
- `/pages/faq.html` — FAQs/help.
- `/pages/downloads` is not a real page; sidebar “Downloads” is a demo toast action.

### Admin pages (`/admin/*.html`, shell-rendered)
- `/admin/dashboard.html`
- `/admin/users.html`
- `/admin/inventory.html`
- `/admin/import-pins.html`
- `/admin/wallet.html`
- `/admin/funding-requests.html`
- `/admin/transactions.html`
- `/admin/networks.html`
- `/admin/denominations.html`
- `/admin/reports.html`
- `/admin/activity-logs.html`
- `/admin/settings.html`

> Note: User and admin areas are separate page sets but share the same frontend design system and JS shell. Admin access is **not** securely enforced (frontend demo only).

## UI/layout conventions

### App shell (most `/pages/*` and all `/admin/*`)
App pages use this pattern:
- `<body data-active-page="..." data-page-title="..." data-page-subtitle="...">`
- `#appSidebar` and `#appTopbar` placeholders are populated by `assets/js/app.js` on `DOMContentLoaded`.
- `assets/js/app.js` also injects a sidebar overlay (`#sidebarOverlay`) and handles sidebar toggle, dropdowns, modal close, tabs, demo form validation, logout/download actions.

### Public pages (standalone)
- `pages/login.html` and `pages/our-services.html` do **not** use `#appSidebar`/`#appTopbar`.
- They include `../assets/js/app.js` for shared helpers (modals, password toggle, toast utilities) and page-local inline scripts for page-specific behavior.

### Design system / branding
Defined mainly in `assets/css/style.css` (`:root` variables):
- Primary Blue: `#1557B8`
- Deep Blue: `#103B78`
- Secondary Red: `#E53935` (used sparingly)
- Accent Yellow: `#FFC928` (used sparingly)
- Light background: `#F4F7FC`
- Text: `#202B3C`

Layout notes:
- App shell uses a **fixed right sidebar** on desktop; on mobile it becomes a right-side drawer.
- Topbar is sticky with centered brand text/logo.
- Login page has a special mobile ordering requirement (see below).

### Login/home mobile ordering (important)
On `pages/login.html` (mobile only), the main content order is:
1. Header/top nav
2. Login/Register section (`#login-register`)
3. Our Services section
4. Other homepage info/showcase
5. Additional info section
6. Footer

Desktop layout should remain unchanged (showcase/info left, login form right).

## Auth flow (current demo)

There is **no real authentication**. Current behavior is frontend-only:

1. User submits `#loginForm` on `pages/login.html`.
2. Inline JS validates required fields (`#loginEmail`, `#loginPassword`).
3. On success it sets localStorage:
   - `edeson_demo_logged_in = "1"`
   - `edeson_demo_user = <entered username/email>`
4. Shows a success alert and redirects to `pages/dashboard.html`.
5. Logout links (`data-action="logout"`) remove `edeson_demo_logged_in` and navigate to `pages/login.html`.

Other auth-adjacent demo flows on login page:
- **Forgot password:** opens modal, validates email, shows demo success message.
- **Create account:** opens modal, validates required fields + email + password confirmation, shows demo success message.
- **Contact support:** opens modal with static contact details.

### Important limitation
- No route protection/guards. Users can open dashboard/admin pages directly without logging in.
- No server-side session, password hashing, CSRF protection, or role enforcement.

## Key frontend behaviors / data flow

### `assets/js/app.js` (shared)
- Renders sidebar/topbar for pages with `#appSidebar`/`#appTopbar`.
- Builds menus based on whether path contains `/admin/`.
- Handles:
  - sidebar open/close (mobile overlay + desktop collapsed class)
  - submenu toggle
  - topbar dropdowns (notifications/profile)
  - modal open/close (`data-modal-open`, `data-modal-close`, backdrop click, ESC)
  - tabs (`.tab-ed-btn` / `.tab-ed-panel`)
  - password visibility toggles (`data-toggle-password`)
  - demo form validation/submission (`[data-demo-form]`, `[data-required]`)
  - toast notifications (`EdesonApp.showToast`)
- Exposes globals on `window.EdesonApp` (formatters, modal/toast helpers, sample `demoData`, etc.).
- Contains sample/demo datasets (`transactions`, `walletHistory`, `inventory`, `printingHistory`) used by pages.

### `assets/js/dashboard.js`
- Runs on `edeson:ready`.
- Sets greeting to `Welcome Back, Endy Edeson!`.
- Refresh balance button shows a demo loading state and toast.
- Renders recent transactions table from `EdesonApp.demoData.transactions`.

### `assets/js/printing.js`
- Runs on `edeson:ready` on `pages/print-cards.html`.
- Builds voucher preview HTML from selected network/denomination/quantity/template.
- Uses **sample placeholder PINs/serials** (no real PIN allocation).
- Supports preview modal and browser print (`window.print()`).
- Limits demo print/preview set to 10 sample vouchers for display.

## Backend requirements (planned / for future implementation)

When backend work is requested, implement it to support the existing frontend flows (or adapt frontend minimally) with PHP 8+ + MySQL (PDO). Do not add Node/NPM.

### Core backend needs
1. **Authentication & sessions**
   - Real login/logout with server-side sessions.
   - Registration (or admin-created users), password reset flow (token/email).
   - Password hashing (`password_hash`/`password_verify`).
   - CSRF protection for forms/actions.

2. **Authorization / roles**
   - Roles: at least `admin` and `user`.
   - Route/page protection (user pages require login; admin pages require admin role).
   - Prevent direct URL access to unauthorized pages/endpoints.

3. **Users/profile**
   - Profile view/update, change password.
   - Admin user management (create/activate/deactivate/reset/list).

4. **Wallet system**
   - Wallet balance per user.
   - Funding requests (amount, method, reference, proof upload).
   - Admin approval/rejection workflow.
   - Wallet transaction ledger/history.

5. **PIN inventory management**
   - Store PINs by network + denomination.
   - Track status (`available`, `used/printed`, possibly invalid/blocked).
   - Prevent duplicate PIN/serial imports.
   - Secure handling/masking of PINs in UI where appropriate.

6. **CSV import**
   - Validate file type/size/format.
   - Parse CSV (PIN, serial, etc.), show import preview/errors.
   - Bulk insert with transaction safety and duplicate detection.

7. **Recharge card printing / voucher issuance**
   - Select network/denomination/quantity/template.
   - Atomically allocate available PINs (prevent double allocation).
   - Create print batch/print history record.
   - Mark allocated PINs as used/printed.
   - Store voucher/print metadata for reprint/history/receipt.

8. **Transactions, reports, logs**
   - Transaction history (printing, funding, adjustments as applicable).
   - Printing history and receipts.
   - Dashboard/report aggregates (counts, totals, per-network stats).
   - Admin activity/audit logs.

9. **Master data (admin)**
   - Network management (MTN/Airtel/Glo/9mobile + status/config).
   - Denomination management.

10. **Security & ops basics**
    - Input validation/sanitization server-side.
    - Prepared statements (PDO) everywhere.
    - Upload restrictions for proof files/CSVs.
    - Error logging (no sensitive data leakage).
    - Config via env/server config (DB creds, app URL, mail settings).

## Suggested backend data model (future)

Tables will likely include (names flexible): `users`, `roles` (or role field), `wallets`, `wallet_transactions`, `funding_requests`, `networks`, `denominations`, `pins`, `pin_import_batches`, `print_batches`, `print_batch_items`/`vouchers`, `activity_logs`, `settings`. Design for PIN uniqueness and atomic allocation.

## Editing notes / gotchas

- `assets/js/app.js` is shared by both public and shell pages; test login page and at least one user/admin shell page after edits.
- Many pages depend on specific element IDs used by inline scripts or page JS (especially login and print pages).
- `pages/login.html` is both login and the public landing/homepage; mobile ordering is intentional.
- `inventory.html?status=used` is handled specially by `app.js` (sets active page/title for "Used PINs").
- The print feature is demo-only; do not claim real PIN allocation/printing persistence.
- Keep the desktop UI stable when making mobile fixes; prefer mobile-scoped CSS (`@media (max-width: 767.98px)` / existing breakpoints).
