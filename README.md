![GitHub package.json version](https://img.shields.io/github/package-json/v/thzero/library_client_firebase_svelte)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# library_client_firebase_svelte

Svelte integration for [library_client_firebase](https://github.com/thzero/library_client_firebase): a starter that initializes Firebase authentication, and a `requiresAuth` condition for protecting routes with [svelte-spa-router](https://github.com/ItalyPaleAle/svelte-spa-router).

## Requirements

### NodeJs

[NodeJs](https://nodejs.org) version 22+.

## Installation

[![NPM](https://nodei.co/npm/@thzero/library_client_firebase_svelte.png?compact=true)](https://npmjs.org/package/@thzero/library_client_firebase_svelte)

```
npm install @thzero/library_client_firebase_svelte
```

It installs `@thzero/library_client_firebase`, which brings in `firebase`, and requires `@thzero/library_client`, `@thzero/library_client_svelte` and `@thzero/library_common` as peers. Set up Firebase and the configuration as described in [library_client_firebase](https://github.com/thzero/library_client_firebase#firebase-setup), and register its authentication service.

## Usage

Run the starter during boot:

```js
import bootStarter from '@thzero/library_client_firebase_svelte/boot/starter';
```

### Protecting routes

svelte-spa-router has no global route guard, so a route is protected by passing `requiresAuth` as a condition to `wrap()`:

```js
import { wrap } from 'svelte-spa-router/wrap';

import { requiresAuth } from '@thzero/library_client_firebase_svelte/boot/starter';

const routes = {
	'/settings': wrap({
		component: Settings,
		conditions: [ requiresAuth ]
	})
};
```

`requiresAuth` passes when the user is signed in. The router's `conditionsFailed` event decides where to send a user who fails it.

A route that needs roles uses `requiresRoles`, with the roles in the route's `userData`, as the Vue starter reads them from the route's `meta`:

```js
import { requiresRoles } from '@thzero/library_client_firebase_svelte/boot/starter';

const routes = {
	'/admin': wrap({
		component: Admin,
		userData: { requiresAuthRoles: [ 'admin' ], requiresAuthLogical: 'or' },
		conditions: [ requiresRoles ]
	})
};
```

`requiresRoles` passes when the user is signed in and the authentication service's `resolveAuthorization` accepts the roles. `requiresAuthLogical` is used only with roles; without roles it only requires a signed in user.

## Development

```
npm install
npm test
npm run lint
```

Tests use [Vitest](https://vitest.dev); the `test` folder and the configuration files are not published.

## License

[MIT](license.md)
