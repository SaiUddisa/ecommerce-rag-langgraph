import { classifyIntent } from "../../services/llm.js";
export async function detectIntent(state) {
    const intent = await classifyIntent(state.query);
    return { intent };
}
//# sourceMappingURL=intent.js.map