import { rerank } from "../../services/reranker.js";
export async function rerankNode(state) {
    const top = state.mergedResults?.slice(0, 30) ?? [];
    const rerankedResults = await rerank(state.query, top);
    return { rerankedResults };
}
//# sourceMappingURL=rerank.js.map