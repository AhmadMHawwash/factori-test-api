// The contract with factori-test-web: GET /products/:id returns this shape (see README.md).
export type Product = {
  id: string;
  name: string;
  priceMinor: number;
  currency: 'SEK' | 'DKK';
  description?: string;
};

const products: Product[] = [
  {
    id: 'mug',
    name: 'Coffee mug',
    priceMinor: 12900,
    currency: 'SEK',
    description: 'A sturdy ceramic mug for your morning coffee.',
  },
  { id: 'lamp', name: 'Desk lamp', priceMinor: 34950, currency: 'DKK' },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
