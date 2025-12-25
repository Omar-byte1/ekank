# Frontend Implementation Plan

## Pages & Routes
- `/login` – authentication form with email/password fields, call `authService.login`, store token/profile, redirect based on role.
- `/dashboard` – client dashboard showing accounts, balances, latest operations (uses `useDashboard` hook).
- `/agent` – agent dashboard with client/account summaries and quick actions.
- `/transfer` – virement form (amount, source, destination, description) using `transferService` (to be created).
- `/clients/new` – client creation form with validation, success toast, optional credential display.
- `/accounts/new` – client account creation form (select client, initial balance, type, etc.).
- `/account/security` – change password page (current + new password) hitting security endpoint.

## Shared Components
- Form inputs, select, button components for consistent styling.
- Data tables/cards for accounts and operations.
- Confirmation modal for sensitive actions (optional).

## State & Hooks
- Expand `useDashboard` to fetch both client and agent data depending on role.
- Add hooks for clients/accounts lists to populate selects (agent workflows).

## API Services To Add
- `transferService` for transfers.
- `clientService` updates: list/search clients, create client, invite credentials.
- `accountService` for listing accounts by client, creating accounts.
- `securityService` for password changes.

## Styling & UX
- Basic responsive layout: sidebar collapsible on small screens.
- Toasts for successes/errors via `useNotification`.
- Loading states/spinners and empty-state placeholders.

## Validation & Error Handling
- Client-side validation with inline errors.
- Graceful handling of API errors (display message, keep form data).

## Testing & Build
- Run `npm run dev` for interactive testing, `npm run build` before handoff.
- Keep backend running for integration tests with real API.
