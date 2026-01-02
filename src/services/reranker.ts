import type { Product } from "../types/product.js";

export async function rerank(
  query: string,
  products: Product[]
): Promise<Product[]> {
  // Cross-encoder / Cohere / custom model
  return products
    .map((p) => ({ ...p, score: Math.random() }))
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
