import type { Product } from "../types/product.js";

export async function vectorSearch(
  query: string,
  limit: number
): Promise<Product[]> {
  // Milvus / Elastic vector search
  return [];
}
