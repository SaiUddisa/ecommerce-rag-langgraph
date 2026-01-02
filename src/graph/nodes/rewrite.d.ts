import type { GraphState } from "../state.js";
export declare function rewrite(state: GraphState): Promise<{
    query?: never;
    retries?: never;
} | {
    query: string;
    retries: number;
}>;
//# sourceMappingURL=rewrite.d.ts.map