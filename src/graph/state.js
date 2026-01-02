import { Annotation } from "@langchain/langgraph";
export const GraphAnnotation = Annotation.Root({
    query: (Annotation),
    intent: (Annotation),
    keywordResults: (Annotation),
    vectorResults: (Annotation),
    mergedResults: (Annotation),
    rerankedResults: (Annotation),
    confidence: (Annotation),
    finalResults: (Annotation),
    response: (Annotation),
    retries: (Annotation),
});
//# sourceMappingURL=state.js.map