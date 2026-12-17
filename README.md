# PayGuard T3 — Terminal 3 Build+Scale

PayGuard is an agent that pays inside hard policy guardrails. This
Terminal 3 integration adds tenant identity (DID), private tenant KV
for the allowlist, member delegation grants, and `{{profile.*}}`
placeholders so private data is substituted inside the enclave and
never enters agent code or logs.

Builder: Dirga Rahman. Existing PayGuard build extended for
Terminal 3 (allowed by event rules).

## Try it in 3 steps (testers)

1. **Claim your key** — sign in with a work email at
   https://www.terminal3.io/claim-page and save the API key it
   shows once. Never share this key with anyone, including us.
2. **Run the quickstart** — clone this repo, then:
   ```bash
   npm install
   T3N_API_KEY=<your-key> npm run quickstart
   ```
   It prints your `tenantDid: did:t3n:...`, reads your private
   KV allowlist and delegation, and shows a blocked
   non-allowlist payment with placeholder-only outbound data.
3. **Share only your DID** — send the `did:t3n:...` line (not
   your key) to Dirga on Telegram (@mrcryptodb) or Discord
   (dirgarahman), or reply to the Build+Scale post on X
   (@bitcoinraw99). That is how your run counts toward the
   traction list. Feedback on the delegation flow is welcome.

Your key never leaves your machine, no credits of your own are
spent beyond the free test credits, and there is nothing to
install besides Node.js. If the
quickstart errors, send the error text (with any key removed)
and we will help debug it.

## Run
```bash
npm install
npm test          # 6 policy/delegation/placeholder tests
npm run demo      # offline policy demo + audit log
# Live sandbox (needs claimed API key):
# claim at https://www.terminal3.io/claim-page (work email sign-in)
T3N_API_KEY=... npm run quickstart
```
Quickstart: `setEnvironment("sandbox")`, `T3nClient` with
`resolveTrustAnchor`, handshake, `authenticate(createEthAuthInput)`,
prints tenant DID, `TenantClient.tenant.me()`, creates private
`payguard` KV map, stores allowlist, reads delegation, evaluates
a payment. Secrets only via env; `.env` gitignored.

## Policy
Allowlist-only, 5 XLM per payment, 10 XLM/day, human approval
above 2 XLM, append-only audit log (secrets stripped).

## Live proof (17 Dec 2026)
Live sandbox quickstart executed with the builder's claimed
Terminal 3 key (key never committed or printed):

- Tenant DID: `did:t3n:1c1d4882c4d02a6a75474ba426545a0320f6e1f1`
- Tenant status: `active`, label `testnet-dev`
- Private KV allowlist read back from the tenant `payguard` map
- Delegation state read back (no grants yet — honest empty state)
- Payment evaluation ran against the live tenant context;
  non-allowlist destination blocked, outbound payload carried only
  `{{profile.full_name}}` / `{{profile.email}}` placeholders

## Status / honesty
Offline demo + 6/6 tests verified, and the live DID/KV/delegation
read path above is proven. Traction starts with this single real
tenant DID; no other DIDs or users are claimed until real testers
run the quickstart themselves and share their tenant DIDs.
