import { GraphState } from "../state";
import { generateAnswer } from "../../services/llm";

export async function answer(state: GraphState) {
  const finalResults = state.rerankedResults?.slice(0, 5) ?? [];
  const response = await generateAnswer(state.query, finalResults);

  return { finalResults, response };
}
