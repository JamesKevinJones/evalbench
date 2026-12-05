# Project State

> Updated at the end of every session, by whichever agent was driving.

**Last updated:** 2026-12-05 by claude-code

## Where things stand

The judge is provider-agnostic (uncommitted): `lib/llm.ts` reads `LLM_BASE_URL`,
`LLM_API_KEY`, `LLM_MODEL` (legacy `OPENAI_API_KEY` still works) and the route calls any
OpenAI-compatible chat completions endpoint. `npm test` (node:test, 5/5), `tsc`, eslint
and `next build` pass. Live-tested 2026-12-05 with Ollama gemma3:4b from the UI:
`mode: live`, all 3 candidates scored with rationales.

## Next step

`/security-review`, then push `feat/provider-agnostic-llm` and open a PR.
