import { StateGraph } from "@langchain/langgraph";
import { GraphAnnotation } from "./state.js";
import { detectIntent } from "./nodes/intent.js";
import { retrieve } from "./nodes/retreive.js";
import { mergeAndScore } from "./nodes/mergeScore.js";
import { rerankNode } from "./nodes/rerank.js";
import { checkConfidence } from "./nodes/confidence.js";
import { rewrite } from "./nodes/rewrite.js";
import { answer } from "./nodes/answer.js";
export const graph = new StateGraph(GraphAnnotation)
    .addNode("detect_intent", detectIntent)
    .addNode("retrieve", retrieve)
    .addNode("merge", mergeAndScore)
    .addNode("rerank", rerankNode)
    .addNode("check_confidence", checkConfidence)
    .addNode("rewrite", rewrite)
    .addNode("answer", answer)
    .setEntryPoint("detect_intent")
    .addEdge("detect_intent", "retrieve")
    .addEdge("retrieve", "merge")
    .addEdge("merge", "rerank")
    .addEdge("rerank", "check_confidence")
    .addConditionalEdges("check_confidence", (state) => (state.confidence >= 0.7 || (state.retries ?? 0) >= 2) ? "answer" : "rewrite")
    .addEdge("rewrite", "retrieve")
    .addEdge("answer", "__end__")
    .compile();
//# sourceMappingURL=graph.js.map