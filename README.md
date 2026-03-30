# Aletheia Gemini Memory

This repo scaffolds Gemini-facing memory tooling on top of Aletheia so Gemini can share the same long-term memory store as ChatGPT, Claude Code, and Grok.

## Shared Memory Contract

Use the same values across providers:

- `ALETHEIA_BASE_URL`
- `ALETHEIA_API_KEY`
- `ALETHEIA_ENTITY_ID`

## Files

- `src/aletheia-client.js`: shared HTTP client
- `src/gemini-memory.js`: Gemini tool wrapper and executor
- `examples/basic.js`: smoke example

## Usage

```js
import { createGeminiMemoryToolkit } from "@aletheia/gemini-memory";

const toolkit = createGeminiMemoryToolkit({
  baseUrl: "http://143.110.246.15:3000",
  apiKey: "XXX1111AAA",
  entityId: "user-123"
});
```

Set `ALETHEIA_BASE_URL=http://143.110.246.15:3000` to target the deployed backend through environment configuration.
