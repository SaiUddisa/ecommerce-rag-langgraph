export async function classifyIntent(query: string) {
  return "search";
}

export async function rewriteQuery(query: string) {
  return query + " best options";
}

export async function generateAnswer(query: string, products: any[]) {
  return `Here are the best products for "${query}"`;
}
