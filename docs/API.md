# API notes

All authentication routes are implemented as Next.js Route Handlers under `/api/auth`.

## POST `/api/auth/register`

Body:

```json
{
  "username": "player_one",
  "email": "player@example.com",
  "password": "at-least-8-characters"
}
```

Creates the user, grants the default 1,000 virtual practice points, and sets an HttpOnly session cookie. Duplicate username/email returns HTTP 409.

## POST `/api/auth/login`

Body:

```json
{
  "identifier": "player@example.com",
  "password": "at-least-8-characters"
}
```

`identifier` accepts either the registered email or username. Successful login sets the session cookie.

## GET `/api/auth/me`

Returns the current authenticated user or `{ "user": null }` if there is no valid session.

## POST `/api/auth/logout`

Revokes the current database session and clears the session cookie.

## Notes

- Passwords are stored as scrypt-derived hashes with unique random salts.
- Only a SHA-256 hash of each random session token is stored in the database.
- The browser session cookie is HttpOnly, SameSite=Lax, and Secure in production.
- This is a development milestone. Add persistent request throttling, email verification, password recovery, monitoring, and deployment secrets management before public production use.
