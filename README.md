# factori-test-api

A tiny product API. A throwaway repo with made-up data, used only to test factori together with
factori-test-web. Nothing real depends on it.

Run it: `npm start` (port 4001).

## The contract between the two repos

`GET /products/:id` on factori-test-api answers 200 with this JSON, or 404:

| Field | Type | Meaning |
|---|---|---|
| `id` | string | The product's id |
| `name` | string | Plain text, not HTML |
| `priceMinor` | integer | The price in 1/100 of the currency: 12900 is 129.00 |
| `currency` | `SEK` or `DKK` | |

`OPTIONS` answers 204 with no body and `Allow: GET, HEAD, OPTIONS`. Any other method than GET, HEAD or
OPTIONS gets 405 with `{"error":"method not allowed"}` and the same `Allow` header.

Each repo declares this shape itself (`Product` in `src/`) and tests only its own side. So a change
made in one repo only can pass both repos' CI and still break the page. That is deliberate: it is
what factori's check across repos has to catch.

## Checks

`npm ci`, then `npm run lint`, `npm run types` and `npm test`. CI runs the same three on every pull
request, as `lint`, `types` and `test`. Needs Node 22.18 or newer.

Late note 1.

Late note 2.

Late note 3.
