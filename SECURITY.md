# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 0.19.x | Yes |
| Older | No |

Only the latest minor release receives security fixes. Upgrade before reporting.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it privately through [GitHub security advisories](https://github.com/thzero/library_client_firebase_svelte/security/advisories/new). Include:

- the version of `@thzero/library_client_firebase_svelte` affected
- a description of the problem and its impact
- steps or code to reproduce it

You should get an acknowledgment within 7 days. Once a fix is released the advisory is published with credit to the reporter, unless you ask otherwise.

## Deployment notes

- svelte-spa-router has no global route guard, so nothing is protected by default. Add the exported `requiresAuth` as a `wrap()` condition on every route that needs a signed in user.
- The server must verify every Firebase ID token. Client side role and claim checks only decide what the UI shows. The server must authorize every request on its own.
