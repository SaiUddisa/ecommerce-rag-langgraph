import { StateGraph } from "@langchain/langgraph";
import { GraphState } from "./state";

import { detectIntent } from "./nodes/intent";
import { retrieve } from "./nodes/retrieve";
import { mergeAndScore } from "./nodes/mergeScore";
import { rerankNode } from "./nodes/rerank";
import { checkConfidence } from "./nodes/confidence";
import { rewrite } from "./nodes/rewrite";
import { answer } from "./nodes/answer";

export const graph = new StateGraph<GraphState>()
  .addNode("intent", detectIntent)
  .addNode("retrieve", retrieve)
  .addNode("merge", mergeAndScore)
  .addNode("rerank", rerankNode)
  .addNode("confidence", checkConfidence)
  .addNode("rewrite", rewrite)
  .addNode("answer", answer)

  .setEntryPoint("intent")

  .addEdge("intent", "retrieve")
  .addEdge("retrieve", "merge")
  .addEdge("merge", "rerank")
  .addEdge("rerank", "confidence")

  .addConditionalEdges("confidence", (state) =>
    state.confidence! >= 0.7 ? "answer" : "rewrite"
  )

  .addEdge("rewrite", "retrieve")
  .addEdge("answer", "__end__")

  .compile();
