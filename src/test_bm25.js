import { keywordSearch } from "./services/elastic.js";
async function runTest() {
    console.log("Running BM25 Test...\n");
    const queries = ["headphones", "wireless", "premium", "smart watch", "nonexistentproduct"];
    for (const query of queries) {
        console.log(`--- Query: "${query}" ---`);
        const results = await keywordSearch(query, 3);
        if (results.length === 0) {
            console.log("No results found.");
        }
        else {
            results.forEach((p, i) => {
                console.log(`${i + 1}. ${p.title} (ID: ${p.id})`);
                // console.log(`   ${p.description}`);
            });
        }
        console.log("\n");
    }
}
runTest();
//# sourceMappingURL=test_bm25.js.map