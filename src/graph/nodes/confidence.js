export function checkConfidence(state) {
    const score = state.rerankedResults?.[0]?.score ?? 0;
    const confidence = score > 0.7 ? 0.9 : 0.4;
    return { confidence };
}
//# sourceMappingURL=confidence.js.map