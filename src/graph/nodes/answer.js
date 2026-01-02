import { generateAnswer } from "../../services/llm.js";
export async function answer(state) {
    const finalResults = state.rerankedResults?.slice(0, 5) ?? [];
    const response = await generateAnswer(state.query, finalResults);
    return { finalResults, response };
}
//# sourceMappingURL=answer.js.map