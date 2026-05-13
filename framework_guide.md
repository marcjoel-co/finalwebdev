# SyncClear Node Framework Guide

## Runtime

SyncClear is now a Node.js application built with Express, EJS, MySQL, and server-rendered views.

Start the app with:

```bash
npm.cmd start
```

Run migrations with:

```bash
npm.cmd run migrate
```

Run tests with:

```bash
npm.cmd test
```

## Project Layout

```text
src/
  server.js                 Express app entrypoint
  config/db.js              MySQL connection pool and helpers
  middleware/auth.js        Role checks
  middleware/view-data.js   Shared EJS locals and flash data
  routes/                   Express page and API routes
  services/                 Business logic helpers
  scripts/migrate.js        SQL migration runner

views/
  public/                   Landing page
  auth/                     Login/register
  executive/                Executive pages
  representative/           Representative pages
  student/                  Student pages
  partials/                 Shared EJS layout pieces

database/migrations/        Incremental SQL migrations
public/                     Shared Node app CSS
css/                        Base CSS variables and auth styles
test/                       Node test runner tests
uploads/                    Uploaded requirement files
```

## Routes

Public and auth routes live in `src/routes/auth-routes.js`.

Executive routes live in `src/routes/executive-routes.js`:

- `/executive/dashboard`
- `/executive/sections`
- `/executive/students`
- `/executive/requirements`
- `/executive/payments`
- `/executive/fines`
- `/executive/accomplishments`
- `/executive/events`
- `/executive/settings`

Representative routes live in `src/routes/representative-routes.js`.

Student routes live in `src/routes/student-routes.js`.

JSON/form action endpoints live in `src/routes/api-routes.js` and are mounted under `/api`.

## Landing Content

Executives publish landing page accomplishments and events from:

- `/executive/accomplishments`
- `/executive/events`

Landing content supports two scopes:

- `public`: visible to signed-out visitors and signed-in users
- `students`: visible only after a user is signed in

The backing tables are created by `database/migrations/002_landing_content.sql`.

## Editing Rules

- Add route behavior in `src/routes`.
- Add shared business logic in `src/services`.
- Add schema changes as new migration files in `database/migrations`.
- Render HTML through EJS in `views`.
- Keep legacy PHP paths out of new code; the PHP implementation has been removed.
