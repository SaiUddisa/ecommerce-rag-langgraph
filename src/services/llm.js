export async function classifyIntent(query) {
    return "search";
}
export async function rewriteQuery(query) {
    return query + " best options";
}
export async function generateAnswer(query, products) {
    return `Here are the best products for "${query}"`;
}
//# sourceMappingURL=llm.js.map