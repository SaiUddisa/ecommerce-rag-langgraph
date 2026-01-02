export async function rerank(query, products) {
    // Cross-encoder / Cohere / custom model
    return products
        .map((p) => ({ ...p, score: Math.random() }))
        .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
//# sourceMappingURL=reranker.js.map