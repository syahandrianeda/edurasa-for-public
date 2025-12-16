This repository is a Laravel 12 + Inertia + React (TypeScript) starter with optional SSR and Fortify auth.

**Quick Setup**:
- **Commands**: run `composer install`, copy `.env.example` to `.env`, `php artisan key:generate`, `php artisan migrate`, `npm install`, then `npm run dev` (or `npm run build`).
- **Dev (single command)**: `npm run dev` starts Vite plus `php artisan serve` and queue using the `dev` script in `package.json`.
- **SSR**: `npm run dev:ssr` and `npm run build:ssr` are configured; SSR entry is `resources/js/ssr.tsx` and the Vite SSR config is in `vite.config.ts`.

**Big-picture architecture**:
- **Backend**: Laravel app code under `app/` (controllers, providers, models). Authentication and features are provided by Laravel Fortify (`app/Providers/FortifyServiceProvider.php`, `config/fortify.php`).
- **Frontend**: Inertia + React pages live in `resources/js/pages/*.tsx`. The SPA bootstrap is `resources/js/app.tsx` which mounts Inertia and resolves pages via `laravel-vite-plugin`'s `resolvePageComponent`.
- **Build/Assets**: `vite.config.ts` defines input (`resources/css/app.css`, `resources/js/app.tsx`) and SSR (`resources/js/ssr.tsx`). Use `npm run build` for a production build.

**Key developer workflows / commands**:
- **Local dev**: `npm run dev` – runs Vite, `php artisan serve` and queue listeners concurrently (see `package.json` `dev`).
- **Run tests**: `npm run test` executes `php artisan test`. Tests default to an in-memory sqlite DB (see `phpunit.xml`).
- **Migrations**: `php artisan migrate` (used in `composer` setup scripts). For CI mimic `APP_ENV=testing` or rely on `phpunit.xml` config.
- **Format & Lint**: `npm run format` and `npm run lint`; types via `npm run types`.

**Project-specific conventions / patterns**:
- **Inertia pages**: Named to match `./pages/<Name>.tsx` — resolved in `resources/js/app.tsx` and `resources/js/ssr.tsx` using `resolvePageComponent` and `import.meta.glob('./pages/**/*.tsx')`.
- **Auth views**: Fortify renders Inertia pages from `FortifyServiceProvider` (see `Fortify::loginView(...)`, `registerView(...)`). Check `app/Actions/Fortify/*` for form actions like `CreateNewUser` and `ResetUserPassword`.
- **Routes**: Main routes are in `routes/web.php` (home uses `Inertia::render('welcome', ...)`) and `routes/settings.php` is included for app settings.
- **Environment**: Frontend uses `import.meta.env` (e.g. `VITE_APP_NAME`) — update `.env` and restart Vite when changing env vars.

**Integration points & external services**:
- **Fortify**: configured in `config/fortify.php` and wired in `app/Providers/FortifyServiceProvider.php`.
- **Queue / background workers**: `dev` scripts start `php artisan queue:listen` — inspect `queue` usage in `app/` for jobs.
- **Laravel Boost**: project includes `laravel/boost` (dev dependency). Boost may generate guideline files; avoid editing vendor-generated files. See `vendor/laravel/boost` references to `AGENTS.md` / `.github/copilot-instructions.md`.

**Tests & CI notes**:
- Tests run under sqlite in-memory by default (`phpunit.xml`) so no external DB is required for CI.
- If modifying service providers or bindings, run `composer dump-autoload` and `php artisan route:clear` before tests.

**Where to look for common tasks**:
- Pages & UI: `resources/js/pages/` and `resources/js/components/`.
- Bootstrapping: `resources/js/app.tsx`, `resources/js/ssr.tsx`, `vite.config.ts`.
- Auth logic: `app/Providers/FortifyServiceProvider.php`, `config/fortify.php`, `app/Actions/Fortify/`.
- Routes: `routes/web.php`, `routes/settings.php`.
- Tests: `tests/Feature/`, `tests/Unit/`, `phpunit.xml`.

If anything above is unclear or you want additional examples (e.g., how to add a new Inertia page, configure a new API route, or run SSR locally), tell me which area to expand and I'll update this file.
