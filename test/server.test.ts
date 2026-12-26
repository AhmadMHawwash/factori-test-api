import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { server } from '../src/server.ts';

let base = '';
before(async () => {
  server.listen(0);
  await once(server, 'listening');
  base = `http://localhost:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

test('returns a product in the shape the contract promises', async () => {
  const res = await fetch(`${base}/products/mug`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    id: 'mug',
    name: 'Coffee mug',
    priceMinor: 12900,
    currency: 'SEK',
  });
});

test('answers 404 for an unknown product', async () => {
  const res = await fetch(`${base}/products/nope`);
  assert.equal(res.status, 404);
});

test('refuses a POST with 405', async () => {
  const res = await fetch(`${base}/products/mug`, { method: 'POST' });
  assert.equal(res.status, 405);
  assert.equal(res.headers.get('allow'), 'GET, HEAD, OPTIONS');
  assert.match(res.headers.get('content-type') ?? '', /application\/json/);
  assert.deepEqual(await res.json(), { error: 'method not allowed' });
});

test('answers HEAD like GET', async () => {
  const res = await fetch(`${base}/products/mug`, { method: 'HEAD' });
  assert.equal(res.status, 200);
});

test('answers OPTIONS with 204 and the allowed methods', async () => {
  const res = await fetch(`${base}/products/mug`, { method: 'OPTIONS' });
  assert.equal(res.status, 204);
  assert.equal(res.headers.get('allow'), 'GET, HEAD, OPTIONS');
  assert.equal(await res.text(), '');
});
