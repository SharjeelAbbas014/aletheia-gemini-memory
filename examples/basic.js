import { createGeminiMemoryToolkit } from "../src/index.js";

const toolkit = createGeminiMemoryToolkit({
  entityId: process.env.ALETHEIA_ENTITY_ID || "shared-user"
});

const recall = await toolkit.runToolCall({
  name: "aletheia_recall",
  arguments: {
    query: "What important prior context exists for this user?",
    limit: 3
  }
});

console.log(JSON.stringify(recall, null, 2));

