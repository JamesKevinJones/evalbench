// Provider-agnostic judge config: any OpenAI-compatible chat completions endpoint
// (OpenAI, Anthropic's compat layer, Gemini, Groq, OpenRouter, Z.ai, Ollama, ...).
// Switching provider is an .env change, not a code change.

export type LlmConfig = { baseUrl: string; apiKey: string; model: string | undefined };

type Env = Record<string, string | undefined>;

export function llmConfigFromEnv(env: Env = process.env): LlmConfig | null {
  const apiKey = env.LLM_API_KEY || env.OPENAI_API_KEY || "";
  // A base URL alone is enough: local servers like Ollama need no key.
  if (!apiKey && !env.LLM_BASE_URL) return null;
  return {
    baseUrl: env.LLM_BASE_URL || "https://api.openai.com/v1",
    apiKey,
    model: env.LLM_MODEL || undefined,
  };
}

export function chatCompletionsUrl(baseUrl: string) {
  return `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
}
