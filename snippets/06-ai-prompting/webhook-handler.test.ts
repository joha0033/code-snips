import type { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetWebhookState, webhookHandler } from "./webhook-handler.js";

type MockResponse = Pick<Response, "status" | "send" | "json"> & {
  statusCode: number;
  body: string;
};

function createMockRes(): MockResponse {
  const res: MockResponse = {
    statusCode: 200,
    body: "",
    status(code: number) {
      res.statusCode = code;
      return res as unknown as Response;
    },
    send(body: string) {
      res.body = body;
      return res as unknown as Response;
    },
    json(payload: unknown) {
      res.body = JSON.stringify(payload);
      return res as unknown as Response;
    },
  };
  return res;
}

function createEvent(overrides: Record<string, unknown> = {}) {
  return {
    id: "evt_test_123",
    type: "payment.succeeded",
    data: { orderId: "ord_456" },
    ...overrides,
  };
}

function createMockReq(overrides: {
  body?: Record<string, unknown>;
  headers?: Record<string, string>;
} = {}): Request {
  const event = createEvent(overrides.body);
  return {
    body: overrides.body ?? event,
    headers: overrides.headers ?? {},
    rawBody: JSON.stringify(overrides.body ?? event),
  } as unknown as Request;
}

describe("webhookHandler", () => {
  beforeEach(() => {
    resetWebhookState();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, status: 200 })
    );
    vi.spyOn(console, "log").mockImplementation(() => {});
  });

  it("returns 400 when x-webhook-signature header is missing", async () => {
    const req = createMockReq({ headers: {} });
    const res = createMockRes();

    await webhookHandler(req, res as unknown as Response);

    expect(res.statusCode).toBe(400);
  });

  it("returns 400 when x-webhook-signature is invalid", async () => {
    const req = createMockReq({
      headers: { "x-webhook-signature": "t=123,v1=invalid" },
    });
    const res = createMockRes();

    await webhookHandler(req, res as unknown as Response);

    expect(res.statusCode).toBe(400);
  });

  it("returns 500 when updateOrder fails so the provider retries", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error("orders API down"));

    const req = createMockReq({
      headers: { "x-webhook-signature": "t=123,v1=valid" },
    });
    const res = createMockRes();

    try {
      await webhookHandler(req, res as unknown as Response);
    } catch {
      // Handler throws today instead of returning 500
    }

    expect(res.statusCode).toBe(500);
  });

  it("does not log the full webhook payload", async () => {
    const req = createMockReq({
      headers: { "x-webhook-signature": "t=123,v1=valid" },
    });
    const res = createMockRes();

    await webhookHandler(req, res as unknown as Response);

    const logged = vi.mocked(console.log).mock.calls.flat().join(" ");
    expect(logged).not.toContain("ord_456");
    expect(logged).not.toMatch(/\{"id":"evt_test_123"/);
  });

  it("deduplicates failed events so updateOrder runs only once", async () => {
    const event = createEvent({ type: "payment.failed" });
    const req = {
      body: event,
      headers: { "x-webhook-signature": "t=123,v1=valid" },
      rawBody: JSON.stringify(event),
    } as unknown as Request;

    await webhookHandler(req, createMockRes() as unknown as Response);
    await webhookHandler(req, createMockRes() as unknown as Response);

    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
