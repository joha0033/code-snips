# 03: DI + Testability (10 min)

**Prompt:** Tests are flaky and hard to write. What would you refactor?

Show: `order-service.ts`, `order-route.ts`

## Planted issues

- `paymentClient` singleton — global, hits real HTTPS
- `OrderService` imports singleton directly — no mock seam
- `Date.now()` + `Math.random()` — non-deterministic tests
- Module-level `recentOrders` — shared state across tests
- Route does `new OrderService()` inline — can't inject fakes

## Look for

- Inject payment client via constructor
- Inject clock/ID generator for deterministic tests
- Wire deps at app startup (composition root)
- Mock at boundary; integration test separately

## Follow-ups

1. Where do you construct `OrderService` in plain Express?
2. What do you mock vs integration test?
