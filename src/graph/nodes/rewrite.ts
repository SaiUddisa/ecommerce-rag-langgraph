import { GraphState } from "../state";
import { rewriteQuery } from "../../services/llm";

export async function rewrite(state: GraphState) {
  if ((state.retries ?? 0) >= 2) return {};

  const query = await rewriteQuery(state.query);
  return { query, retries: (state.retries ?? 0) + 1 };
}
