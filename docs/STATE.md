# Project State

> Updated at the end of every session, by whichever agent was driving.

**Last updated:** 2026-12-05 by claude-code

## Where things stand

The judge is provider-agnostic (uncommitted): `lib/llm.ts` reads `LLM_BASE_URL`,
`LLM_API_KEY`, `LLM_MODEL` (legacy `OPENAI_API_KEY` still works) and the route calls any
OpenAI-compatible chat completions endpoint. `npm test` (node:test, 5/5), `tsc`, eslint
and `next build` pass. Not run against a live provider.

## Next step

Run one live judge with Ollama (`LLM_BASE_URL=http://localhost:11434/v1`,
`LLM_MODEL=qwen3:4b`), then commit.
