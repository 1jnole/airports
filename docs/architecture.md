# Architecture — Airports (Angular 21, Signals-first, Zoneless)

## Goals

- Meet README requirements: Angular upgrade, dev script (stubs + serve), list + detail, login + session, Redux state management, tests, Figma styling, accessibility, README2, and final commit “Finished”.
- Keep changes small and verifiable.

## Conventions (project)

### Layering (feature-first)

- `pages/` (smart): orchestrate store + router. No direct HTTP calls.
- `ui/` (presentational): inputs/outputs (signals), no business logic.
- `data-access/`: API (HttpClient), Store (SignalStore), Facade, guards/resolvers, and supporting providers/services.
- `domain/`: types and pure logic (kept under `domain/interfaces`).
- `shared/ui/`: reusable presentational components across features (`app-card`).
- `shared/utils/`: cross-feature helpers (e.g., route utilities).
- `core/`: cross-cutting infrastructure (API base URL token, security-key interceptor/token) and the app shell layout (header/sidebar/footer).

## State management 
- Implementation: NgRx SignalStore per feature:
  - Auth: `src/app/features/auth/data-access/store/auth.store.ts` + `src/app/features/auth/data-access/facade/auth.facade.ts` (session hydration via `auth.initializer.ts`).
  - Airports: `src/app/features/airports/data-access/store/airports.store.ts` + `src/app/features/airports/data-access/facade/airports.facade.ts` (detail prefetch via `data-access/resolvers/airport-detail.resolver.ts`).
- Pages consume the Facade, not the store directly.

## Zoneless (mandatory)

- Provide with `provideZonelessChangeDetection()` in `app.config.ts`.
- Remove `zone.js` and `zone.js/testing` from build/test when doing a fully zoneless setup.

## HTTP / Stubby contract

- `securityKey` header is required.
- `POST /airport` exact body match `{ "key": "BCN" }`, etc.
- Interceptor (cross-cutting): `src/app/core/interceptors/security-key.interceptor.ts`
  - Reads `securityKey` via `SECURITY_KEY_ACCESSOR` (`src/app/core/interceptors/security-key.token.ts`) provided by Auth data-access (`provideSecurityKeyAccessor`).
  - Registered in `app.config.ts` via `provideHttpClient(withInterceptors([...]))`.

## Security exception: stubby residual risk (temporary)

- The only remaining `npm audit` findings after dependency remediation are in the dev mock chain:
  - `stubby -> node-static -> optimist -> minimist`.
- Boundary:
  - allowed only for local development (`127.0.0.1`);
  - disallowed for production runtime and external/public environments.
- Rationale:
  - mock-server replacement is deferred to avoid scope expansion in current delivery phases.
- Revisit trigger:
  - next security cycle, or immediately if stubby usage expands beyond local-only dev.

## Forms

- Simple login: Reactive Forms or Template-driven Forms (stable) + signals/store for state.

## Styles (Figma + BEM + modern HTML/CSS)

- Minimal tokens: CSS variables / SCSS tokens.
- BEM per component.
- App shell: CSS Grid.
- Internal alignment: Flexbox.

## Images (performance)

- Use `NgOptimizedImage` with `ngSrc`, `width`, `height`, and `priority` when applicable.

---

# Current Scaffold Tree

CURRENT_SCAFFOLD_TREE:

```txt
src/
  app/
    app.config.ts
    app.routes.ts
    app.ts
    app.html
    app.scss
    app.spec.ts

    core/
      api/
        api-base-url.token.ts
      interceptors/
        security-key.interceptor.ts
        security-key.token.ts
      layout/
        app-layout/
          app-layout.ts
          app-layout.html
          app-layout.scss
        app-header/
          app-header.ts
          app-header.html
          app-header.scss
        app-sidebar/
          app-sidebar.ts
          app-sidebar.html
          app-sidebar.scss
        app-footer/
          app-footer.ts
          app-footer.html
          app-footer.scss

    shared/
      ui/
        app-card/
          app-card.ts
          app-card.html
          app-card.scss
      utils/
        utils.function.ts

    features/
      auth/
        data-access/
          auth.initializer.ts
          facade/
            auth.facade.ts
          guards/
            auth.guard.ts
            gest-only.guard.ts
          providers/
            auth.providers.ts
          services/
            auth-session.service.ts
          store/
            auth.store.ts
        domain/
          interfaces/
            auth-session.interface.ts
            login-form.interface.ts
        pages/
          login-page/
            login-page.ts
            login-page.html
            login-page.scss
        ui/
          login-form/
            login-form.ts
            login-form.html
            login-form.scss

      airports/
        airports.routes.ts
        data-access/
          api/
            airports.api.ts
            airports.api.spec.ts
          facade/
            airports.facade.ts
            airports.facade.spec.ts
          resolvers/
            airport-detail.resolver.ts
          store/
            airports.store.ts
            airports.spec.ts
        domain/
          interfaces/
            airport.interface.ts
        pages/
          airports-list-page/
            airports-list-page.ts
            airports-list-page.html
            airports-list-page.scss
          airport-detail-page/
            airport-detail-page.ts
            airport-detail-page.html
            airport-detail-page.scss
            airport-detail-page.spec.ts
        ui/
          airport-card/
            airport-card.ts
            airport-card.html
            airport-card.scss
          airport-list/
            airport-list.ts
            airport-list.html
            airport-list.scss
        utils/
          utils.ts
```

### Placement rules (how to use this scaffold)

- Pages (smart): src/app/features/<feature>/pages/\*

- UI (presentational): src/app/features/<feature>/ui/\*

- Data access (API, store, facade, guards/resolvers/providers/services): src/app/features/<feature>/data-access/\*

- Domain types: src/app/features/<feature>/domain/interfaces/\*

- Cross-feature reusable UI: src/app/shared/ui/\*

- Cross-feature helpers: src/app/shared/utils/\*

- Cross-cutting infrastructure and app shell: src/app/core/\*

