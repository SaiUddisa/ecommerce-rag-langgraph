import type { GraphState } from "../state.js";
export declare function mergeAndScore(state: GraphState): {
    mergedResults: {
        score: number;
        id: string;
        title: string;
        description: string;
        price: number;
        rating: number;
        inStock: boolean;
        bm25Score?: number;
        vectorScore?: number;
        inBoth?: boolean;
    }[];
};
//# sourceMappingURL=mergeScore.d.ts.map