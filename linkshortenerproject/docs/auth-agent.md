# Authentication Agent Instructions

## Overview
All authentication in this application must be handled exclusively by Clerk. No other authentication methods are permitted.

## Requirements

1. **Clerk-Only Authentication**
   - Do not implement or reference any authentication provider other than Clerk.

2. **Protected Routes**
   - The `/dashboard` page is a protected route.
   - Users must be logged in via Clerk to access `/dashboard`.
   - If an unauthenticated user attempts to access `/dashboard`, redirect them to the sign-in modal.

3. **Homepage Redirection**
   - If a logged-in user visits the homepage (`/`), automatically redirect them to `/dashboard`.

4. **Sign In/Sign Up Modals**
   - All sign-in and sign-up flows must use Clerk's modal dialogs.
   - Do not use standalone pages for authentication.

## Implementation Notes
- Use Clerk's official React/Next.js SDK for all authentication logic and UI.
- Ensure all authentication-related UI is consistent with Clerk's modal experience.
- Do not store or manage authentication state outside of Clerk's provided context/hooks.

---

For more details, see the main agent coding standards in `agent-coding-standards.md`.