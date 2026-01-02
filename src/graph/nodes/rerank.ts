import type { GraphState } from "../state.js";
import { rerank } from "../../services/reranker.js";

export async function rerankNode(state: GraphState) {
  const top = state.mergedResults?.slice(0, 30) ?? [];
  const rerankedResults = await rerank(state.query, top);

  return { rerankedResults };
}
