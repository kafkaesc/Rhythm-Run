/**
 * @jest-environment node
 */

import { NextRequest } from 'next/server';
import { proxy } from './proxy';

it('Redirects an uppercase path to lowercase with a 308', () => {
	const request = new NextRequest('https://rhythm-run.app/About');
	const response = proxy(request);
	expect(response?.status).toBe(308);
	expect(response?.headers.get('location')).toBe(
		'https://rhythm-run.app/about',
	);
});

it('Keeps the query string when redirecting to lowercase', () => {
	const request = new NextRequest('https://rhythm-run.app/Profile?code=abc');
	const response = proxy(request);
	expect(response?.headers.get('location')).toBe(
		'https://rhythm-run.app/profile?code=abc',
	);
});

it('Keeps the case of query parameter values', () => {
	const request = new NextRequest('https://rhythm-run.app/LOGIN?state=AbC123');
	const response = proxy(request);
	expect(response?.headers.get('location')).toBe(
		'https://rhythm-run.app/login?state=AbC123',
	);
});

it('Keeps every parameter of a multi-param query string', () => {
	const request = new NextRequest(
		'https://rhythm-run.app/Profile?code=abc&state=xyz',
	);
	const response = proxy(request);
	expect(response?.headers.get('location')).toBe(
		'https://rhythm-run.app/profile?code=abc&state=xyz',
	);
});

it('Returns no redirect for an already lowercase path', () => {
	const request = new NextRequest('https://rhythm-run.app/about');
	const response = proxy(request);
	expect(response).toBeUndefined();
});

it('Returns no redirect for a lowercase path that has a query string', () => {
	const request = new NextRequest('https://rhythm-run.app/profile?code=abc');
	const response = proxy(request);
	expect(response).toBeUndefined();
});
