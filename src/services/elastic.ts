import type { Product } from "../types/product.js";

import { dummyProducts } from "../dummy_product.js";

// BM25 Constants
const k1 = 1.5;
const b = 0.75;

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/[\s\W]+/).filter(t => t.length > 0);
}

function calculateIDF(corpus: string[][]): Map<string, number> {
  const idf = new Map<string, number>();
  const N = corpus.length;

  const docFreq = new Map<string, number>();
  for (const doc of corpus) {
    const uniqueTokens = new Set(doc);
    for (const token of uniqueTokens) {
      docFreq.set(token, (docFreq.get(token) || 0) + 1);
    }
  }

  for (const [token, count] of docFreq.entries()) {
    const idfScore = Math.log(1 + (N - count + 0.5) / (count + 0.5));
    idf.set(token, idfScore);
  }

  return idf;
}

// Precompute corpus stats
const corpusTokens = dummyProducts.map(p => tokenize(`${p.title} ${p.description}`));
const avgDocLength = corpusTokens.reduce((sum, doc) => sum + doc.length, 0) / corpusTokens.length;
const idfMap = calculateIDF(corpusTokens);

export async function keywordSearch(
  query: string,
  limit: number
): Promise<Product[]> {
  const queryTokens = tokenize(query);
  
  const scores = dummyProducts.map((product, index) => {
    const docTokens = corpusTokens[index]!;
    const docLen = docTokens.length;
    let score = 0;

    const tokenCounts = new Map<string, number>();
    for (const t of docTokens) {
      tokenCounts.set(t, (tokenCounts.get(t) || 0) + 1);
    }

    for (const qToken of queryTokens) {
      if (idfMap.has(qToken)) {
        const idf = idfMap.get(qToken)!;
        const tf = tokenCounts.get(qToken) || 0;
        
        const numerator = idf * tf * (k1 + 1);
        const denominator = tf + k1 * (1 - b + b * (docLen / avgDocLength));
        
        score += numerator / denominator;
      }
    }

    return { product, score };
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.product);
}
