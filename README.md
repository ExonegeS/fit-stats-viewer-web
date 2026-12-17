# Fit Stats Viewer (web)

A fitness analytics single-page application: log strength workouts, follow weekly volume and estimated one-rep-max trends, browse an exercise catalog with common movement errors, and get notified about your activity.

Built as a modular frontend architecture (AITU course, Assignment 1): **feature-based structure, Container/Presenter, Redux Toolkit + RTK Query, a mocked REST API (MSW)**. The Go backend (`../app`) will replace the mocks without changes to feature code.

## Quick start

Requirements: **Node.js 26** (pinned in `.node-version`) and npm.

```bash
npm ci          # install exact versions from package-lock.json
npm run dev     # http://localhost:5173
```

Sign in with one of the demo accounts (password `demo`), or click an account chip on the login page:

| Email | Role | Notes |
|---|---|---|
| `athlete@fit.local` | user | regular athlete, has 16 weeks of generated workouts |
| `coach@fit.local` | manager | member of two organizations |
| `admin@fit.local` | admin | organization administrator |

Other commands:

```bash
npm run build     # type-check (tsc -b) + production build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint, including the architecture boundary rules
```

Environment: `VITE_USE_MOCKS=false` turns the mock API off and sends requests to the real backend at `/api/v1`. By default the mocks are on, in development and in the deployed build.

## Features

| Module | Route | What it does |
|---|---|---|
| Authentication and profile | `/login`, `/profile` | sign in/out, protected routes, edit your name, see your organization, role and permissions |
| Dashboard | `/dashboard` | weekly goal progress, sets this week, 30-day workouts and volume, best lifts, recent workouts |
| Workouts (CRUD) | `/workouts` | list with debounced search, log / edit / delete workouts with per-set rows and validation |
| Progress (data visualization) | `/progress` | weekly training volume (bar chart) and estimated 1RM trend per exercise (line chart) |
| Exercises | `/exercises`, `/exercises/:slug` | catalog filtered by category; detail page with common movement errors |
| Notifications | header bell + toast | "workout logged" notifications, unread badge |
| Settings | `/settings` | light / dark / system theme, weekly workout goal |

Demo of the error state: search for `fail` on the Workouts page. The mock server answers 500, and the page shows the error with a Retry button.

## Architecture

```mermaid
flowchart TB
  subgraph app["app/ (composition root)"]
    store["store.ts<br/>Redux store + listeners"]
    router["router.tsx<br/>routes, RequireAuth guard"]
    shell["AppShell<br/>layout, navigation"]
  end

  subgraph features["features/ (independent business modules)"]
    auth["auth<br/>login, logout, profile"]
    dashboard["dashboard"]
    workouts["workouts<br/>CRUD"]
    progress["progress<br/>charts"]
    exercises["exercises"]
    notifications["notifications"]
    settings["settings"]
  end

  subgraph shared["shared/ (knows no feature)"]
    api["api<br/>baseApi (RTK Query), errors"]
    session["session<br/>who is logged in"]
    catalog["catalog<br/>exercise reference data"]
    events["events<br/>cross-feature actions"]
    ui["ui<br/>theme, AsyncState, dialogs"]
    hooks["hooks<br/>useDebouncedValue, useDisclosure"]
    lib["lib<br/>e1RM, formatting"]
  end

  mocks["mocks/ (MSW)<br/>fake REST API /api/v1"]
  backend["Go backend (later)"]

  app --> features
  app --> shared
  features --> shared
  workouts -- "dispatch workoutLogged" --> events
  events -- "extraReducers" --> notifications
  api -- "HTTP /api/v1" --> mocks
  api -. "VITE_USE_MOCKS=false" .-> backend
```

**Dependency rule:** `app → features → shared`. An arrow means "may import": never upward, never between two features. Each module is imported only through its `index.ts`. `npm run lint` enforces this (`.oxlintrc.json`): a forbidden import fails the lint.

**Inside a feature (Container/Presenter):**

```
features/workouts/
  types.ts        data shapes = the API contract with the backend
  api.ts          RTK Query endpoints (injectEndpoints) → generated hooks
  lib.ts          pure logic: validation, volume, summaries
  containers/     logic: data hooks, dispatch, navigation → passes plain props
  components/     presenters: props in, UI out (no Redux, API or router)
  index.ts        public API of the feature
```

**Data flow:** a container calls a generated hook (`useGetWorkoutsQuery`). RTK Query fetches `/api/v1/workouts` through `shared/api/baseApi` (adds the bearer token, ends the session on 401) and caches the result. The container passes the data and the `isLoading` / `error` flags to `AsyncState` and the presenter. A write (`addWorkout`) invalidates the `Workout` and `Stats` tags, so the list, dashboard and charts refetch on their own.

**Cross-feature communication:** after creating a workout, the workouts feature dispatches `workoutLogged` from `shared/events`. The notifications slice handles that action in `extraReducers` and shows a toast. Neither feature imports the other.

## Project structure

```
src/
  main.tsx                 entry: starts mocks, renders <Providers/>
  app/                     store, router, providers, AppShell, RequireAuth, RouteError
  features/
    auth/                  login, logout, profile (containers/, components/, api.ts, types.ts)
    dashboard/             summary statistics
    workouts/              CRUD with form validation
    progress/              charts (MUI X Charts)
    exercises/             catalog and detail pages
    notifications/         slice + bell menu + toast
    settings/              theme mode, weekly goal
  shared/
    api/                   baseApi (RTK Query), error messages
    session/               session slice, selectors, persistence, auth contract types
    catalog/               exercise catalog endpoints and types
    events/                cross-feature actions
    ui/                    MUI theme (design tokens), AsyncState, ConfirmDialog, PageHeader, StatCard
    hooks/                 useDebouncedValue, useDisclosure
    lib/                   estimateOneRepMax, setVolume, formatting
  mocks/                   MSW: db.ts, seed.ts (deterministic data), token.ts, handlers/<feature>.ts
```

## Tech stack

React 19, TypeScript 7, Vite 8, Redux Toolkit 2 (RTK Query), React Router 8, MUI 9 + MUI X Charts 9, MSW 3, oxlint.

## Deployment

`git push` to the server remote runs a hook that builds the Docker image (`Dockerfile`: Node build stage → nginx) and serves `dist/` with SPA fallback (`nginx.conf`) on port 8480.
