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
    description: 'A sturdy ceramic mug for your morning coffee.',
  });
});

test('returns a product without a description with no description key', async () => {
  const res = await fetch(`${base}/products/lamp`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.deepEqual(body, { id: 'lamp', name: 'Desk lamp', priceMinor: 34950, currency: 'DKK' });
  assert.deepEqual(Object.keys(body), ['id', 'name', 'priceMinor', 'currency']);
  assert.equal('description' in body, false);
});

test('answers 404 for an unknown product', async () => {
  const res = await fetch(`${base}/products/nope`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { error: 'not found' });
});
