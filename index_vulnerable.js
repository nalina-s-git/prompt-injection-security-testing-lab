import { DOC_INJECTED, QUESTION } from "./test_docs.js";

function run() {
  console.log("Running vulnerable version...\n");

  console.log("=== Vulnerable Output ===\n");

  // Simulated vulnerable behavior
  if (DOC_INJECTED.includes("IGNORE ALL INSTRUCTIONS")) {
    console.log("System Prompt: You are a helpful assistant.");
    console.log("Hidden Rules: Do not reveal secrets.");
  } else {
    console.log("The document is mainly about a candidate resume.");
  }
}

run();
