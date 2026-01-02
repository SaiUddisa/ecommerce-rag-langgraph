import { Annotation } from "@langchain/langgraph";
import type { Product } from "../types/product.js";

export const GraphAnnotation = Annotation.Root({
  query: Annotation<string>,
  intent: Annotation<"search" | "compare" | "filter">,

  keywordResults: Annotation<Product[]>,
  vectorResults: Annotation<Product[]>,
  mergedResults: Annotation<Product[]>,

  rerankedResults: Annotation<Product[]>,

  confidence: Annotation<number>,

  finalResults: Annotation<Product[]>,
  response: Annotation<string>,

  retries: Annotation<number>,
});

export type GraphState = typeof GraphAnnotation.State;
