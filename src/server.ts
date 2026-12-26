import { createServer } from 'node:http';
import { findProduct } from './products.ts';

const allowedMethods = ['GET', 'HEAD', 'OPTIONS'];
const allow = allowedMethods.join(', ');

export const server = createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { allow });
    res.end();
    return;
  }
  if (!allowedMethods.includes(req.method ?? '')) {
    res.writeHead(405, { 'content-type': 'application/json', allow });
    res.end(JSON.stringify({ error: 'method not allowed' }));
    return;
  }
  const id = req.url?.match(/^\/products\/([\w-]+)$/)?.[1];
  const product = id ? findProduct(id) : undefined;
  res.writeHead(product ? 200 : 404, { 'content-type': 'application/json' });
  res.end(JSON.stringify(product ?? { error: 'not found' }));
});

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  server.listen(Number(process.env.PORT ?? 4001));
}
