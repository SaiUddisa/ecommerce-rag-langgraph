import { GraphState } from "../state";
import { rerank } from "../../services/reranker";

export async function rerankNode(state: GraphState) {
  const top = state.mergedResults?.slice(0, 30) ?? [];
  const rerankedResults = await rerank(state.query, top);

  return { rerankedResults };
}
