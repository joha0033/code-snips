# 04: Async Data Access (10 min)

**Prompt:** This endpoint is slow and sometimes returns wrong data under load. What do you see?

Show: `user-service.ts`

## Planted issues

- Sequential `await` in loop — O(N) latency (500 IDs = seconds)
- No batch API, timeout, or retry
- `catch` returns `[]` — outage looks like empty result
- Unbounded `cache` Map — no TTL or eviction

## Look for

- Batch fetch or bounded concurrency (`p-limit`)
- Distinguish not-found from error (throw, don't return `[]`)
- Cache TTL / max size
- Timeout + retry on remote calls

## Follow-ups

1. How would this change on an SQS consumer?
2. Cache-aside vs write-through?
