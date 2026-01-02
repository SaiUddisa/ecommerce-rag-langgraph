import { ChatOllama } from "@langchain/ollama";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const llm = new ChatOllama({
  model: "llama3", 
  temperature: 0,
  baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434", // Configurable base URL
});

export async function classifyIntent(query: string): Promise<string> {
  const messages = [
    new SystemMessage(
      "You are an intent classifier. Classify the user's query into one of these categories: 'search', 'question', 'greeting'. Return ONLY the category name, nothing else."
    ),
    new HumanMessage(query),
  ];

  const response = await llm.invoke(messages);
  const intent = response.content.toString().trim().toLowerCase();
  
  
  if (["search", "question", "greeting"].includes(intent)) {
    return intent;
  }
  return "search"; 
}

export async function rewriteQuery(query: string): Promise<string> {
  const messages = [
    new SystemMessage(
      "You are a search query optimizer. Rewrite the user's query to be more effective for keyword search. Remove unnecessary words and focus on the core product intent. Return ONLY the rewritten query."
    ),
    new HumanMessage(query),
  ];

  const response = await llm.invoke(messages);
  return response.content.toString().trim();
}

export async function generateAnswer(query: string, products: any[]): Promise<string> {
  const productContext = products
    .map((p) => `- ${p.title}: ${p.description} (Price: $${p.price})`)
    .join("\n");

  const messages = [
    new SystemMessage(
      `You are a helpful shopping assistant. Answer the user's query based ONLY on the following products. If no products are relevant, say so politely.\n\nProducts:\n${productContext}`
    ),
    new HumanMessage(query),
  ];

  const response = await llm.invoke(messages);
  return response.content.toString().trim();
}
