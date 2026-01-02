import { graph } from "./graph/graph.js";
async function run() {
    const result = await graph.invoke({
        query: "best wireless mouse under 1000 for gaming",
        retries: 0,
    });
    console.log(result.response);
}
run();
//# sourceMappingURL=index.js.map