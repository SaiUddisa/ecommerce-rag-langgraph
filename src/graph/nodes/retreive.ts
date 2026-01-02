import { GraphState } from "../state";
import { keywordSearch } from "../../services/elastic";
import { vectorSearch } from "../../services/vector";

export async function retrieve(state: GraphState) {
  const keywordResults = await keywordSearch(state.query, 100);
  const vectorResults = await vectorSearch(state.query, 100);

  return { keywordResults, vectorResults };
}
