# Demo script (2 min)
1. Problem: agents paying without guardrails leak private data.
2. `npm test` — 6 tests pass.
3. `npm run demo` — 1 XLM allowlisted allowed; 50 XLM blocked;
   non-allowlist blocked; outbound shows {{profile.*}} placeholders.
4. Live: `npm run quickstart` — tenant DID, KV allowlist,
   delegation read-back.
5. Audit log lines, secrets stripped.
