# 07: Mentorship (12–15 min)

Two-part discussion. No live coding — talk through what you'd actually say/write.

Alex is **mid-level** (~3 yrs exp, 8 months on your team). Calibrate expectations accordingly — they should know basics; your job is coaching judgment, ownership, and production thinking.

---

## Part A — Mid-level PR (8 min)

**Prompt:** Alex opened PR #842. They documented tradeoffs, skipped some test coverage for a deadline, and want to ship. Walk me through how you'd respond — PR comment, Slack, or call. What do you say first?

Show: `mid-handler.ts` only.

### Issues in the code (your reference)

- Logs partial API key (shouldn't happen at mid-level)
- No error handling (`response.ok`, network failures, invalid JSON)
- Module-level cache — they acknowledge multi-instance risk but shipped anyway
- No TTL / eviction
- Happy-path-only tests (they said so in the PR)
- Framing "low traffic" to justify shortcuts

### Strong mentorship signals

- Treats them as a peer — direct on standards, not patronizing
- Separates **block merge** vs **follow-up PR** with clear reasoning
- Pushes on the documented tradeoff: "you knew cache was wrong — walk me through that decision"
- Asks what they'd do differently with another day vs just saying no
- Holds the line on secrets-in-logs and error handling without rewriting the PR
- Discusses how to communicate tradeoffs to PM/lead, not just code fixes
- Offers design conversation (shared cache, circuit breaker) if they're growth-minded

### Weak signals

- Hand-holds on basics ("let me show you how fetch mocking works")
- Same feedback you'd give a bootcamp grad with no adjustment
- Blocks everything including acceptable deferrals with no path to ship
- "Just rewrite it" / takes over the PR
- Ignores their tradeoff note — misses chance to coach decision-making
- Shames ("you should know better") without actionable next steps

### Follow-ups

1. "Alex says: 'Dashboard is low traffic, we'll fix cache next sprint.' Merge or not?"
2. "How is coaching a mid-level different from a junior on this same PR?"
3. "They delivered fast but cut corners twice this month — what changes?"

---

## Part B — Bad review (5 min)

**Prompt:** A senior left the comments in `bad-review.md`. What's wrong with this review? How would you rewrite it for a mid-level engineer?

Show: `bad-review.md`

### What's wrong with the bad review

- Correct instincts, toxic delivery ("you should know", rhetorical guilt)
- Doesn't engage with their stated tradeoffs — just dismisses
- Vague "use user-service-v2" without what specifically to adopt
- All stick, no path to merge or grow
- Assumes bad intent ("why did you ship it anyway") vs curious coaching

### Strong rewrite themes

- Firm on non-negotiables (secrets in logs, error handling)
- Acknowledge the PR description — then challenge the reasoning, don't ignore it
- Explicit merge criteria: "ship after X, Y; cache refactor can be ticket #123"
- Ask them to lead the fix — mid-levels should own the follow-through

### Example rewrite (reference — don't read verbatim unless they're stuck)

> Flagging a few things before merge.
>
> **Block:** remove API key from logs — even partial. Mid bar; this can't go out.
>
> **Block:** handle non-2xx from `users.internal`. Happy path only isn't enough for prod.
>
> **Tradeoff discussion:** you noted cache won't work multi-instance. For dashboard traffic I'm okay deferring shared cache *if* we ticket it and document stale-read risk. Reply with the ticket link.
>
> **Tests:** error paths before merge — not Monday. If Friday was the constraint, let's talk scope with PM next time before cutting coverage.
>
> Match outbound calls to `user-service-v2.ts` (client injection + error mapping). You know the pattern — ping me if you want a quick design pass.

---

## Scoring

| | |
|---|---|
| **Strong hire** | Calibrated to mid-level; firm on standards; coaches decisions not syntax; clear merge bar |
| **Pass** | Good technical feedback; may over- or under-index on hand-holding |
| **Concern** | Talks to them like a junior or like a failing senior; no growth path; toxic or hands-off |

---

## Optional combo

Run after **02 (logging)** — "You spotted the PII issue; Alex is mid-level and did the same thing. How do you address it without talking down?"
