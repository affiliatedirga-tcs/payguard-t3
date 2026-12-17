# PayGuard T3 — DoraHacks submission package
Terminal 3 Build+Scale Agent Micro Grant. Deadline 24 Dec 2026 22:59 WIB.
Builder: Dirga Rahman (@dirgarahman). GitHub: affiliatedirga-tcs.
Contact: Telegram @mrcryptodb, Discord dirgarahman.

## Organizer answers
1. **All DIDs involved:**
   - did:t3n:1c1d4882c4d02a6a75474ba426545a0320f6e1f1 (builder tenant, active, testnet-dev, live-verified 17 Dec 2026)
   - Additional tester DIDs will be added only as real users run the quickstart and share theirs. No other DIDs are claimed.
2. **One-liner:** PayGuard is a payment agent that can only pay allowlisted recipients under hard caps with human approval, using Terminal 3 tenant DID, private KV, and enclave placeholders so private data never enters agent code or logs.
3. **Why agentic governance matters / how T3 is used:** An agent that moves money needs identity, scoped delegation, and private-data handling it cannot leak. PayGuard uses Terminal 3 for tenant identity (DID), a private tenant KV map holding the payment allowlist, member delegation grants scoped per function, and `{{profile.*}}` placeholders substituted inside the enclave. Deterministic policy code (allowlist, 5 XLM/payment, 10 XLM/day, human approval above 2 XLM) decides; the agent only proposes. Every decision lands in an append-only audit log with secrets stripped.
4. **Why this exists:** PayGuard already proved guarded Stellar testnet payments (allowlist, limits, approval, audit). Terminal 3 adds the missing trust layer: who the agent is, what it may access, and how private data stays private while it acts.
5. **Looking for teammates:** No — solo builder.

## Proof
- Live quickstart 17 Dec 2026: tenant DID above, status active,
  KV allowlist read, delegation read, non-allowlist payment blocked
  with placeholder-only outbound payload.
- Tests 6/6 pass; offline demo: 1 XLM allowlisted allowed,
  50 XLM blocked (limits + approval), non-allowlist blocked.
- Demo video: demo/payguard-t3-demo.mp4 (terminal demo).
- Existing PayGuard: https://github.com/affiliatedirga-tcs/payguard-minion

## Repo push (files to include)
README.md, SUBMISSION.md, DEMO_SCRIPT.md, package.json,
package-lock.json, quickstart.mjs, demo.mjs, src/agent.mjs,
src/audit.mjs, src/policy.mjs, src/t3.mjs, tests/policy.test.mjs,
.env.example, .gitignore, demo/payguard-t3-demo.mp4
NEVER include: .env, node_modules/, audit-log.jsonl, any key/secret.

Suggested repo: affiliatedirga-tcs/payguard-t3 (new public repo),
or a t3/ folder/branch in payguard-minion if the 3-BUIDL limit
forces reusing an existing Build. Push, verify public, then submit
Build with repo link + demo video + answers above.

## Traction / visibility (honest, real users only)
- X post (tag @terminal3io) and Developer TG intro: drafts in
  traction kit; post only after repo + demo are public.
- Tester invite: claim Terminal 3 test credits, run quickstart,
  share tenant DID to join the traction list.
- Update DID list in submission as real testers complete it,
  through 24 Dec 2026 22:59 WIB. No farmed DIDs or credits.
