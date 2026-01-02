import { GraphState } from "../state";
import { classifyIntent } from "../../services/llm";

export async function detectIntent(state: GraphState) {
  const intent = await classifyIntent(state.query);
  return { intent };
}
