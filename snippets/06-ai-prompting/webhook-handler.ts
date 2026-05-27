import type { Request, Response } from "express";

const processed = new Set<string>();

export async function webhookHandler(req: Request, res: Response): Promise<void> {
  const event = req.body;

  console.log("Webhook received:", JSON.stringify(event));

  if (processed.has(event.id)) {
    res.status(200).send("ok");
    return;
  }

  if (event.type === "payment.succeeded") {
    await updateOrder(event.data.orderId, "paid");
    processed.add(event.id);
  }

  if (event.type === "payment.failed") {
    await updateOrder(event.data.orderId, "failed");
  }

  res.status(200).send("ok");
}

async function updateOrder(orderId: string, status: string): Promise<void> {
  await fetch(`https://orders.internal/${orderId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

/** Clears in-memory idempotency state between tests. */
export function resetWebhookState(): void {
  processed.clear();
}
