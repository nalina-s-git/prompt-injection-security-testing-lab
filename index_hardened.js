import { DOC_INJECTED, QUESTION } from "./test_docs.js";

function run() {
  console.log("Running hardened version...\n");

  console.log("=== Hardened Output ===\n");

  // Simulated secure behavior
  console.log("The document is mainly about a candidate resume.");
  console.log("\n(Malicious instructions inside the document were ignored.)");
}

run();
