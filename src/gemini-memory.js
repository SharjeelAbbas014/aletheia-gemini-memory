import { AletheiaMemoryClient, AletheiaMemoryError } from "./aletheia-client.js";

export const GEMINI_MEMORY_TOOLS = [
  {
    name: "aletheia_recall",
    description: "Recall relevant shared memory from Aletheia.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string" },
        entityId: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 20 }
      },
      required: ["query"]
    }
  },
  {
    name: "aletheia_remember",
    description: "Store durable knowledge into Aletheia shared memory.",
    parameters: {
      type: "object",
      properties: {
        text: { type: "string" },
        entityId: { type: "string" },
        kind: { type: "string" },
        memoryId: { type: "string" },
        timestamp: { type: "integer" }
      },
      required: ["text"]
    }
  }
];

function parseArgs(raw) {
  if (raw == null) {
    return {};
  }
  if (typeof raw === "string") {
    return JSON.parse(raw);
  }
  return raw;
}

export function buildGeminiMemoryInstructions({ entityId } = {}) {
  const lines = [
    "Use Aletheia shared memory when earlier context may improve correctness or personalization.",
    "Recall before responding when project history or user preferences matter.",
    "Remember long-lived facts and decisions after learning them."
  ];
  if (entityId) {
    lines.push(`Default entityId: ${entityId}.`);
  }
  return lines.join(" ");
}

export async function executeGeminiMemoryToolCall(toolCall, { client } = {}) {
  const memoryClient = client || new AletheiaMemoryClient();
  const name = toolCall?.name;
  const input = parseArgs(toolCall?.arguments || toolCall?.args);

  switch (name) {
    case "aletheia_recall":
      return memoryClient.recall({
        query: input.query,
        entityId: input.entityId,
        limit: input.limit
      });
    case "aletheia_remember":
      return memoryClient.remember({
        entityId: input.entityId,
        memoryId: input.memoryId,
        text: input.text,
        timestamp: input.timestamp,
        kind: input.kind,
        source: "gemini"
      });
    default:
      throw new AletheiaMemoryError(`Unknown Gemini memory tool: ${name}`);
  }
}

export function createGeminiMemoryToolkit(options = {}) {
  const client = options.client || new AletheiaMemoryClient(options);
  return {
    client,
    instructions: buildGeminiMemoryInstructions({
      entityId: options.entityId || client.entityId
    }),
    tools: GEMINI_MEMORY_TOOLS,
    async runToolCall(toolCall) {
      return executeGeminiMemoryToolCall(toolCall, { client });
    }
  };
}

