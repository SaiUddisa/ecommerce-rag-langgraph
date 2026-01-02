import { vectorSearch } from "../dist/services/vector.js";

async function runTest() {
  console.log("Running Vector Search Test...\n");

  const queries = ["headphones", "wireless", "premium"];

  for (const query of queries) {
    console.log(`--- Query: "${query}" ---`);
    // Note: Results are random because embeddings are random
    const results = await vectorSearch(query, 3);
    if (results.length === 0) {
      console.log("No results found.");
    } else {
      results.forEach((p, i) => {
        console.log(`${i + 1}. ${p.title} (ID: ${p.id})`);
      });
    }
    console.log("\n");
  }
}

runTest();
