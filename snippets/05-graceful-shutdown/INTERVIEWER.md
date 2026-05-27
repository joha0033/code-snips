# 05: Graceful Shutdown (8 min, reserve)

**Prompt:** K8s deploys cause 502s. What's wrong?

Show: `server.ts`

## Planted issues

- No SIGTERM/SIGINT handler — pod killed mid-request
- 2s delayed response — in-flight work dropped
- `setInterval` never cleared on shutdown
- `uncaughtException` → immediate exit, no drain

## Look for

- `server.close()` + drain in-flight requests
- Clear intervals; await background work
- K8s: `terminationGracePeriodSeconds`, readiness probe during drain

## Follow-ups

1. What if shutdown exceeds the grace period?
2. Idempotency for at-least-once queue processing?
