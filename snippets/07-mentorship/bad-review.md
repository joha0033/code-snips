# PR #842 review (left by a previous reviewer — do not treat as gospel)

**@senior-dev** — 2 hours ago

You're mid-level — you should know not to log API keys. This isn't a junior mistake.

Please rewrite using `user-service-v2.ts`. I shouldn't have to explain this.

---

**@senior-dev** — 2 hours ago

"No error-path tests to hit Friday" is not how we ship. Block merge until coverage is there.

Not going to debate the cache — read how every other service does it.

---

**@senior-dev** — 2 hours ago

If you knew the cache was wrong for multi-instance, why did you ship it anyway?

**Request changes** 🔴
