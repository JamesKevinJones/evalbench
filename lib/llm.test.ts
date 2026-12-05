import { test } from "node:test";
import assert from "node:assert/strict";
import { chatCompletionsUrl, llmConfigFromEnv } from "./llm.ts";

test("no key and no base URL means no live judge", () => {
  assert.equal(llmConfigFromEnv({}), null);
});

test("legacy OPENAI_API_KEY alone still targets OpenAI", () => {
  assert.deepEqual(llmConfigFromEnv({ OPENAI_API_KEY: "k" }), {
    baseUrl: "https://api.openai.com/v1",
    apiKey: "k",
    model: undefined,
  });
});

test("LLM_* vars point the judge at any OpenAI-compatible provider", () => {
  assert.deepEqual(
    llmConfigFromEnv({ LLM_BASE_URL: "https://api.groq.com/openai/v1", LLM_API_KEY: "g", LLM_MODEL: "llama", OPENAI_API_KEY: "ignored" }),
    { baseUrl: "https://api.groq.com/openai/v1", apiKey: "g", model: "llama" },
  );
});

test("a keyless local endpoint such as Ollama counts as configured", () => {
  assert.deepEqual(llmConfigFromEnv({ LLM_BASE_URL: "http://localhost:11434/v1" }), {
    baseUrl: "http://localhost:11434/v1",
    apiKey: "",
    model: undefined,
  });
});

test("chat completions URL tolerates a trailing slash", () => {
  assert.equal(chatCompletionsUrl("http://localhost:11434/v1/"), "http://localhost:11434/v1/chat/completions");
});
