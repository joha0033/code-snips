/**
 * PR #842 — "Add user lookup endpoint"
 * Author: @doug (mid-level, ~3 yrs exp, 8 months on team)
 *
 * Description:
 *   Dashboard needs user lookup. Added happy-path tests locally.
 *   Skipped error-path coverage to hit Friday — can follow up Monday.
 *   Used module cache for perf; know it's not ideal multi-instance but
 *   dashboard is low traffic. Open to moving to shared cache in v2.
 */

import type { Request, Response } from "express";

const cache: Record<string, unknown> = {};

export async function getUser(req: Request, res: Response): Promise<void> {
  const userId = req.params.id as string;
  const apiKey = process.env.ADMIN_API_KEY;

  console.log(`Looking up user ${userId} with key ${apiKey?.slice(0, 8)}`);

  if (cache[userId]) {
    res.json(cache[userId]);
    return;
  }

  const response = await fetch(`https://users.internal/api/${userId}`, {
    headers: { Authorization: apiKey ?? "" },
  });

  const user = await response.json();
  cache[userId] = user;
  res.json(user);
}
