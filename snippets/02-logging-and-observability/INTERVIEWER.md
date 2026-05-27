# 02: Logging (8 min)

**Prompt:** Support can't trace a failed checkout across services. What's wrong with this logging?

Show: `checkout.ts`

## Planted issues

- Unstructured `console.log` strings — can't query in CloudWatch/Grafana
- No request/correlation ID
- Logs email and auth header — PII/secrets
- Validation failure logged at `error` with wrong message
- `catch` logs `${err}` without stack

## Look for

- Structured JSON logs (level, requestId, timestamp)
- Redact PII; never log auth tokens
- Correct levels: 4xx = warn/info, 5xx = error + stack
- `x-request-id` middleware

## Follow-ups

1. What goes on a dashboard vs debug logs?
2. How do you test that secrets never hit logs?
