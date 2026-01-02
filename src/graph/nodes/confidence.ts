import type { GraphState } from "../state.js";

export function checkConfidence(state: GraphState) {
  const score = state.rerankedResults?.[0]?.score ?? 0;
  const confidence = score > 0.7 ? 0.9 : 0.4;

  return { confidence };
}
