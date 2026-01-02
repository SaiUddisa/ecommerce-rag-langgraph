import type { GraphState } from "../state.js";
import { rewriteQuery } from "../../services/llm.js";

export async function rewrite(state: GraphState) {
  if ((state.retries ?? 0) >= 2) return {};

  const query = await rewriteQuery(state.query);
  return { query, retries: (state.retries ?? 0) + 1 };
}
