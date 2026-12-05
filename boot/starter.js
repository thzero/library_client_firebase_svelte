import LibraryClientConstants from '@thzero/library_client/constants';

import LibraryClientUtility from '@thzero/library_client/utility/index';
import LibraryCommonUtility from '@thzero/library_common/utility/index';

import starter from '@thzero/library_client_firebase/boot/starter';

// svelte-spa-router has no global route guard, so this starter cannot install
// one the way the Vue starter does. (It used to hand the base starter a
// vue-router beforeResolve callback, which was never called.) A route is
// protected by a condition passed to wrap() instead:
//
//   import { wrap } from 'svelte-spa-router/wrap';
//   '/settings': wrap({ component: Settings, conditions: [ requiresAuth ] })
//
// and the router's conditionsFailed event decides where to send the user.
export async function requiresAuth() {
	const auth = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_AUTH);
	return await auth.isAuthenticated();
}

// The role check the Vue starter makes, for a route wrapped with its roles:
//
//   wrap({ component: Admin, userData: { requiresAuthRoles: [ 'admin' ], requiresAuthLogical: 'or' }, conditions: [ requiresRoles ] })
//
// With no roles it only requires a signed in user.
export async function requiresRoles(detail) {
	const userData = detail?.userData ?? {};
	const roles = Array.isArray(userData.requiresAuthRoles) ? userData.requiresAuthRoles : [];
	const logical = ((roles.length > 0) && !String.isNullOrEmpty(userData.requiresAuthLogical)) ? userData.requiresAuthLogical : null;

	const auth = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_AUTH);
	return !!(await auth.resolveAuthorization(LibraryCommonUtility.correlationId(), roles, logical));
}

export default async ({
	router
}) => {
	return await starter({ router });
};
