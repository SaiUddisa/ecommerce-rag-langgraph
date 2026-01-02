import { GraphState } from "../state";
import { Product } from "../../types/product";

export function mergeAndScore(state: GraphState) {
  const map = new Map<string, Product>();

  state.keywordResults?.forEach((p) => {
    map.set(p.id, { ...p, inBoth: false });
  });

  state.vectorResults?.forEach((p) => {
    if (map.has(p.id)) {
      map.get(p.id)!.inBoth = true;
      map.get(p.id)!.vectorScore = p.vectorScore;
    } else {
      map.set(p.id, p);
    }
  });

  const merged = Array.from(map.values()).map((p) => ({
    ...p,
    score:
      0.4 * (p.bm25Score ?? 0) +
      0.4 * (p.vectorScore ?? 0) +
      (p.inBoth ? 0.2 : 0),
  }));

  return { mergedResults: merged };
}
