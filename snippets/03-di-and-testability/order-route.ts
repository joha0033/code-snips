import type { Request, Response } from "express";
import { OrderService } from "./order-service.js";

export async function createOrder(req: Request, res: Response): Promise<void> {
  const service = new OrderService();
  const { email, amountCents } = req.body;

  try {
    const order = await service.createOrder(email, amountCents);
    res.status(201).json(order);
  } catch {
    res.status(502).json({ error: "Payment unavailable" });
  }
}
