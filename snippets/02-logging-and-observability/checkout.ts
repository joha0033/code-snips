import type { Request, Response } from "express";

export async function checkout(req: Request, res: Response): Promise<void> {
  const { email, amountCents } = req.body as { email: string; amountCents: number };
  const auth = req.headers.authorization;

  console.log(`Checkout for ${email} amount=${amountCents} auth=${auth?.slice(0, 20)}`);

  try {
    if (!email || amountCents <= 0) {
      console.error(`Checkout OK validation failed for ${email}`);
      res.status(400).json({ error: "Invalid" });
      return;
    }

    const paymentId = await charge(email, amountCents);
    console.log(`Paid ${paymentId} for ${email}`);
    res.json({ paymentId });
  } catch (err) {
    console.error(`Checkout failed for ${email}: ${err}`);
    res.status(500).json({ error: "Internal error" });
  }
}

async function charge(email: string, amount: number): Promise<string> {
  await new Promise((r) => setTimeout(r, 50));
  return `pay_${Date.now()}`;
}
