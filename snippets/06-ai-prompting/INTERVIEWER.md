# 06: AI Prompting (10–12 min)

**Prompt:** Here's buggy webhook code **and failing tests** that describe what fixed code should do. You have Cursor open — **don't fix it yourself**. Walk me through how you'd prompt the AI to make the tests pass. First prompt, follow-ups, what you'd verify before merging.

Show: `webhook-handler.ts`, `webhook-handler.test.ts`. Optionally run tests live:

```bash
pnpm test:06
```

All 5 tests should fail against the current handler.

## Planted issues (for your reference — don't reveal upfront)

- No webhook signature verification — anyone can POST fake events
- Trusts raw `req.body` — no event schema validation
- Logs full payload — likely PII/payment data in logs
- Idempotency race — check-then-act on in-memory `Set` (lost on restart, racy under concurrency)
- Failed events never added to `processed` — retries could double-apply
- No error handling — `updateOrder` failure still returns 200
- No timeout/retry on outbound `fetch`
- `event.data.orderId` accessed unsafely — can throw on malformed events

## What strong candidates do in their prompts

- **Scope the task:** "Fix security + idempotency only; minimal diff; keep Express handler shape"
- **Give constraints:** verify HMAC signature via `x-webhook-signature`, return 400 on bad sig, 500 on handler failure so provider retries
- **Ask for tests:** idempotency test, invalid signature test, malformed payload test
- **Incremental:** prompt 1 = signature + validation, prompt 2 = durable idempotency, prompt 3 = error handling — not one vague "fix everything"
- **Verification plan:** run tests, replay webhook twice, check logs for PII, review diff for scope creep
- **Push back on AI:** mention reviewing generated code, not trusting blindly

## Weak signals

- "Fix this webhook handler" with no constraints
- No mention of signature verification or security
- Accepts first output without tests or manual review
- Prompts for a full rewrite instead of targeted fixes
- Doesn't mention what they'd reject from AI output

## Follow-ups

1. "The AI added a Redis dependency you didn't ask for — what do you do?"
2. "AI wrote tests that mock everything — good enough?"
3. "How does your prompt change if this runs on Lambda vs a long-lived pod?"

## Example strong first prompt (reference)

> `pnpm test:06` fails 5 tests. Fix `webhook-handler.ts` so all tests pass. Verify webhook signatures using `rawBody` and the `x-webhook-signature` header — 400 on missing/invalid sig. Return 500 when `updateOrder` fails. Don't log the full payload. Deduplicate failed events like succeeded ones. Minimal diff; don't add new dependencies unless I approve.

## Test contract (what each test expects)

| Test | Expected behavior |
|------|-------------------|
| Missing signature | 400 |
| Invalid signature | 400 |
| updateOrder throws | 500 (not 200) |
| Logging | No full payload / orderId in logs |
| Duplicate failed event | `fetch` called once only |

## Scoring

- **Pass:** Structured prompts, security first, tests + review plan, incremental approach
- **Stretch:** Mentions durable idempotency store, at-least-once delivery semantics, prompt iteration based on bad AI output
- **Yellow flag:** Generic "make this production ready" prompt; treats AI as autopilot
