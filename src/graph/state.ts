import { Product } from "../types/product";

export type GraphState = {
  query: string;
  intent?: "search" | "compare" | "filter";

  keywordResults?: Product[];
  vectorResults?: Product[];
  mergedResults?: Product[];

  rerankedResults?: Product[];

  confidence?: number;

  finalResults?: Product[];
  response?: string;

  retries?: number;
};
