import type { GraphState } from "../state.js";
import { classifyIntent } from "../../services/llm.js";

export async function detectIntent(state: GraphState) {
  const intent = await classifyIntent(state.query);
  return { intent };
}
