// The contract with factori-test-web: GET /products/:id returns this shape (see README.md).
export type Product = {
  id: string;
  name: string;
  priceMinor: number;
  currency: 'SEK' | 'DKK';
  available: boolean;
};

const products: Product[] = [
  { id: 'mug', name: 'Coffee mug', priceMinor: 12900, currency: 'SEK', available: true },
  { id: 'lamp', name: 'Desk lamp', priceMinor: 34950, currency: 'DKK', available: false },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
