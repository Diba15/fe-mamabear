import { products } from "@/mocks/products";

export async function findProducts(query: string) {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return products;
  return products.filter((product) => [product.name, product.category, product.variant, product.description, ...product.tags].join(" ").toLowerCase().includes(normalized));
}
