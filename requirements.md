# eBank Project Requirements

## Tech Stack
- **Backend**: Spring Boot 3, Spring Security, Spring Data JPA, MySQL 8, JJWT for JWT handling.
- **Frontend**: React JS.
- **Architecture**: Frontend communicates with backend via REST (or GraphQL). Apply IoC, AOP, and DTO patterns throughout.

## Security
- All endpoints secured with Spring Security + JWT.
- Passwords stored encrypted (RG_1).
- Invalid login attempts return "Login ou mot de passe erronés" (RG_2).
- JWT token validity is 1 hour; expired token triggers "Session invalide, veuillez vous authentifier" (RG_3).
- Unauthorized feature access message: "Vous n’avez pas le droit d’accéder à cette fonctionnalité. Veuillez contacter votre administrateur".

## User Profiles & Navigation
- Profiles: `CLIENT`, `AGENT_GUICHET`.
- Post-login menu per profile:
  - AGENT_GUICHET: add new client, open new bank account.
  - CLIENT: dashboard, new transfer, change password.
- Change password menu available to authenticated users.
- Block access to all features until authenticated.

## Use Cases & Rules
### UC-1 Authenticate
- Login via username/password.
- Enforce RG_1..RG_3 messages above.

### UC-2 Add Client (AGENT)
- Input: name, surname, identity number, birth date, email, postal address.
- Rules: identity number unique (RG_4); all fields required (RG_5); email unique (RG_6); send email with login/password after creation (RG_7).

### UC-3 Open Bank Account (AGENT)
- Input: RIB, client identity number.
- Rules: identity must exist (RG_8); RIB must be valid (RG_9); new account status "Ouvert" (RG_10).

### UC-4 Client Dashboard
- Show: RIB, balance, last 10 operations (label, type debit/credit, date, amount).
- If multiple accounts: dropdown selection defaulting to most recently active account; allow pagination for additional operations.
- Provide "Nouveau virement" action.

### UC-5 New Transfer (CLIENT)
- Form fields: origin RIB (pre-filled / dropdown if multiple accounts), amount, destination RIB, reason.
- Rules: account must not be blocked/closed (RG_11); balance must be >= transfer amount (RG_12); debit client account (RG_13); credit destination account (RG_14); log both operations with precise timestamps (RG_15).

## Additional Notes
- May reference classroom multi-connector bank backend sample and React workshops.
- UI inspiration from real bank apps (Banque Populaire, etc.).
