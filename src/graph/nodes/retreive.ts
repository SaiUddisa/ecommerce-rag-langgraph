import type { GraphState } from "../state.js";
import { keywordSearch } from "../../services/elastic.js";
import { vectorSearch } from "../../services/vector.js";

export async function retrieve(state: GraphState) {
  const keywordResults = await keywordSearch(state.query, 100);
  const vectorResults = await vectorSearch(state.query, 100);

  return { keywordResults, vectorResults };
}
