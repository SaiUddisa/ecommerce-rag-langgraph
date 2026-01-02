# Production-Grade Ecommerce RAG with LangGraph

[![Framework - LangGraph](https://img.shields.io/badge/Framework-LangGraph-blue.svg)](https://langchain-ai.github.io/langgraphjs/)
[![Type - Production Ready](https://img.shields.io/badge/Status-Production--Grade-green.svg)]()
[![Search - Hybrid](https://img.shields.io/badge/Search-Hybrid-orange.svg)]()

A robust, production-oriented Retrieval-Augmented Generation (RAG) system for ecommerce. Unlike "prompt-level" demos, this project uses **LangGraph** to explicitly model control flow, retries, and failure handling.

---

## Why This Project Exists

Standard GenAI implementations often follow a fragile path:  
`User Query → LLM → Answer`

In production, this linear flow breaks due to:

- **Hallucinations:** LLMs making up products that don't exist.
- **Poor Retrieval:** Failing to find exact SKUs or brand names.
- **Lack of Observability:** No way to trace why a specific result was shown.
- **No Failure Handling:** Silent errors when search results are irrelevant.

This project demonstrates how to build a **reliable, debuggable, and scalable** system using deterministic logic and intentional LLM usage.

---

## High-Level Architecture

The system is designed as a state machine where the LLM generates language, but the **Graph logic** controls the system.

```mermaid
graph TD
    User([User Query]) --> Intent[Intent Detection LLM]
    Intent --> Retrieval{Hybrid Retrieval}
    Retrieval --> Keyword[Keyword Search - Elasticsearch]
    Retrieval --> Vector[Vector Search - Milvus/Elastic]
    Keyword & Vector --> Fusion[Merge + Dedupe + Score Fusion]
    Fusion --> Rerank[Re-ranking Cross-Encoder]
    Rerank --> Confidence{Confidence Check}

    Confidence -- High Confidence --> Answer[Generate Answer LLM]
    Confidence -- Low Confidence --> Rewrite[Rewrite Query LLM]
    Rewrite --> Retrieval

    subgraph Retries
    Rewrite
    end
```
Key Principle: LLMs generate language — they do not control system logic.

Project Structure
This separation ensures testability, clear ownership, and easy production extension.

Plaintext

src/
├── graph/
│   ├── state.ts         # Shared graph state schema
│   ├── nodes/           # Atomic LangGraph nodes
│   │   ├── intent.ts    # Intent classification
│   │   ├── retrieve.ts  # Hybrid search execution
│   │   ├── mergeScore.ts# Score normalization & fusion
│   │   ├── rerank.ts    # Cross-encoder logic
│   │   ├── confidence.ts# Boolean confidence gating
│   │   ├── rewrite.ts   # Query optimization
│   │   └── answer.ts    # Final response generation
│   └── graph.ts         # Graph wiring & control flow
├── services/            # External infrastructure
│   ├── elastic.ts       # BM25 Keyword search
│   ├── vector.ts        # ANN Vector search
│   ├── reranker.ts      # ML Cross-encoder integration
│   └── llm.ts           # LLM API wrappers
├── types/
│   └── product.ts       # Domain models
└── index.ts             # Application entry point
Retrieval & Ranking Strategy
Hybrid Retrieval
We combine Keyword Search (BM25) for precision and exact attribute matching with Vector Search (ANN) for semantic recall and handling "vague" user intent.

Score Fusion
Candidates are deduplicated and scored based on:

Keyword relevance score.

Vector similarity score.

A priority boost for products appearing in both systems.

ML Re-ranking
A Cross-Encoder is applied to the top 20–30 candidates to:

Align precisely with query intent.

Handle complex constraints (e.g., "not including leather").

Significantly improve final relevance before the LLM sees the data.

 LangGraph Control Flow
We model the system as a state machine to make failures explicit, debuggable, and observable.

TypeScript

// Example of deterministic routing in graph.ts
.addConditionalEdges("confidence", (state) =>
  state.confidence >= 0.7 ? "answer" : "rewrite"
)
Failure Handling & Retries
Confidence Gating: Evaluated post-reranking.

Query Rewriting: Low-confidence results trigger a rewrite loop.

Loop Protection: Retry counts are capped to prevent infinite loops and runaway costs.

🤖 Intentional LLM Usage
To maintain predictability and cost-efficiency, LLMs are strictly limited to:

Intent Classification: Deciding what the user is looking for.

Query Rewriting: Refining search terms when retrieval fails.

Response Generation: Creating natural language summaries.

LLMs are NOT used for retrieval, ranking logic, or system control decisions.

 Getting Started
Installation
Bash

npm install
Development
Bash

npm run dev
Production Setup
Replace the stub implementations in the /services directory with your actual infrastructure:

services/elastic.ts: Your Elasticsearch/Opensearch client.

services/vector.ts: Your Milvus/Pinecone/Weaviate integration.

services/reranker.ts: Your Cross-Encoder API (e.g., Cohere or BGE).

services/llm.ts: Your LLM provider (e.g., OpenAI, Anthropic).
```
