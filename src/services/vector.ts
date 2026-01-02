import type { Product } from "../types/product.js";

import { dummyProducts, dummyEmbeddings } from "../dummy_product.js";

function cosineSimilarity(vecA: number[], vecB: number[]): number {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i]!, 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

function generateRandomQueryEmbedding(dim: number): number[] {
  return Array.from({ length: dim }, () => Math.random() * 0.2 - 0.1);
}

export async function vectorSearch(
  query: string,
  limit: number
): Promise<Product[]> {

  const queryEmbedding = generateRandomQueryEmbedding(20);

  const scores = dummyProducts.map((product, index) => {
    const embedding = dummyEmbeddings[index]!;
    const score = cosineSimilarity(queryEmbedding, embedding);
    return { product, score };
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.product);
}
