import { beforeEach, describe, expect, it, vi } from 'vitest';

import LibraryClientConstants from '@thzero/library_client/constants';
import LibraryClientUtility from '@thzero/library_client/utility/index';

import starter, { requiresAuth, requiresRoles } from '../boot/starter';

describe('starter', () => {
	let auth;

	beforeEach(() => {
		auth = {
			initialize: vi.fn(async () => true),
			isAuthenticated: vi.fn(async () => true)
		};
		LibraryClientUtility.$injector = { getService: (key) => (key === LibraryClientConstants.InjectorKeys.SERVICE_AUTH ? auth : null) };
	});

	it('initializes the auth service with the router', async () => {
		const router = { name: 'router' };

		await starter({ router });

		// it passed a vue-router callback where { router } is expected
		expect(auth.initialize).toHaveBeenCalledWith(expect.any(String), router);
	});

	it('requiresAuth passes a signed-in user', async () => {
		expect(await requiresAuth()).toBe(true);
		expect(auth.isAuthenticated).toHaveBeenCalled();
	});

	it('requiresAuth refuses when nobody is signed in', async () => {
		auth.isAuthenticated.mockResolvedValue(false);

		expect(await requiresAuth()).toBe(false);
	});

	it('requiresRoles checks the route\'s roles and logical', async () => {
		auth.resolveAuthorization = vi.fn(async () => true);

		expect(await requiresRoles({ userData: { requiresAuthRoles: [ 'admin' ], requiresAuthLogical: 'or' } })).toBe(true);
		expect(auth.resolveAuthorization).toHaveBeenCalledWith(expect.any(String), [ 'admin' ], 'or');
	});

	it('requiresRoles refuses when the roles do not match', async () => {
		auth.resolveAuthorization = vi.fn(async () => false);

		expect(await requiresRoles({ userData: { requiresAuthRoles: [ 'admin' ] } })).toBe(false);
		expect(auth.resolveAuthorization).toHaveBeenCalledWith(expect.any(String), [ 'admin' ], null);
	});

	it('requiresRoles without roles only requires a signed-in user', async () => {
		auth.resolveAuthorization = vi.fn(async () => true);

		expect(await requiresRoles({ userData: { requiresAuthLogical: 'and' } })).toBe(true);
		expect(await requiresRoles({})).toBe(true);
		expect(auth.resolveAuthorization).toHaveBeenNthCalledWith(1, expect.any(String), [], null);
		expect(auth.resolveAuthorization).toHaveBeenNthCalledWith(2, expect.any(String), [], null);
	});
});
