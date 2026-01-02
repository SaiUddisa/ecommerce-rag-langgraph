import type { Product } from "../types/product.js";
export declare const GraphAnnotation: import("@langchain/langgraph").AnnotationRoot<{
    query: {
        (): import("@langchain/langgraph").LastValue<string>;
        (annotation: import("@langchain/langgraph").SingleReducer<string, string>): import("@langchain/langgraph").BinaryOperatorAggregate<string, string>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    intent: {
        (): import("@langchain/langgraph").LastValue<"search" | "compare" | "filter">;
        (annotation: import("@langchain/langgraph").SingleReducer<"search" | "compare" | "filter", "search" | "compare" | "filter">): import("@langchain/langgraph").BinaryOperatorAggregate<"search" | "compare" | "filter", "search" | "compare" | "filter">;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    keywordResults: {
        (): import("@langchain/langgraph").LastValue<Product[]>;
        (annotation: import("@langchain/langgraph").SingleReducer<Product[], Product[]>): import("@langchain/langgraph").BinaryOperatorAggregate<Product[], Product[]>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    vectorResults: {
        (): import("@langchain/langgraph").LastValue<Product[]>;
        (annotation: import("@langchain/langgraph").SingleReducer<Product[], Product[]>): import("@langchain/langgraph").BinaryOperatorAggregate<Product[], Product[]>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    mergedResults: {
        (): import("@langchain/langgraph").LastValue<Product[]>;
        (annotation: import("@langchain/langgraph").SingleReducer<Product[], Product[]>): import("@langchain/langgraph").BinaryOperatorAggregate<Product[], Product[]>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    rerankedResults: {
        (): import("@langchain/langgraph").LastValue<Product[]>;
        (annotation: import("@langchain/langgraph").SingleReducer<Product[], Product[]>): import("@langchain/langgraph").BinaryOperatorAggregate<Product[], Product[]>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    confidence: {
        (): import("@langchain/langgraph").LastValue<number>;
        (annotation: import("@langchain/langgraph").SingleReducer<number, number>): import("@langchain/langgraph").BinaryOperatorAggregate<number, number>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    finalResults: {
        (): import("@langchain/langgraph").LastValue<Product[]>;
        (annotation: import("@langchain/langgraph").SingleReducer<Product[], Product[]>): import("@langchain/langgraph").BinaryOperatorAggregate<Product[], Product[]>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    response: {
        (): import("@langchain/langgraph").LastValue<string>;
        (annotation: import("@langchain/langgraph").SingleReducer<string, string>): import("@langchain/langgraph").BinaryOperatorAggregate<string, string>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
    retries: {
        (): import("@langchain/langgraph").LastValue<number>;
        (annotation: import("@langchain/langgraph").SingleReducer<number, number>): import("@langchain/langgraph").BinaryOperatorAggregate<number, number>;
        Root: <S extends import("@langchain/langgraph").StateDefinition>(sd: S) => import("@langchain/langgraph").AnnotationRoot<S>;
    };
}>;
export type GraphState = typeof GraphAnnotation.State;
//# sourceMappingURL=state.d.ts.map