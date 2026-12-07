# AI Reasoning Engine — Honest Evaluation

## Finding: No permanently-free, reliable, programmatic AI inference exists without an API key.

Evaluated options:
- **Groq** (free tier with API key): fast, generous free quota, commercial use allowed per ToS. Requires owner to create free key at console.groq.com. Recommended.
- **Google Gemini** (free tier with API key): 1,500 req/day on Flash, requires Google Cloud project. Viable.
- **HuggingFace Inference API**: free tier very limited, rate-limited, unreliable for autonomous ops.
- **Ollama/local**: requires always-on hardware — not available.
- **Arena Agent Mode**: NOT usable as background API. Explicitly excluded.

## Implementation
`omnis-worker` has `aiComplete()` adapter:
- `OMNIS_AI_PROVIDER=none` (default): deterministic templates, zero cost, fully functional for scheduling/reporting/health.
- Set `OMNIS_AI_PROVIDER=groq` + `OMNIS_AI_API_KEY` + `OMNIS_AI_MODEL` in Supabase secrets → AI-enhanced briefings/opportunity analysis.
- Roles (Executive, BI, Marketing, etc.) share the same adapter with different prompts — no rebuild needed.

## Status: BLOCKED on owner providing a free API key (no cost, 2-minute signup). Infrastructure ready.
