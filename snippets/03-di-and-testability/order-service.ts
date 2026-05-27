import https from "node:https";

export const paymentClient = {
  async charge(amount: number): Promise<string> {
    return new Promise((resolve, reject) => {
      https.request("https://api.payments.example.com/charge", { method: "POST" }, (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve(JSON.parse(data).id));
      }).on("error", reject).end(JSON.stringify({ amount }));
    });
  },
};

const recentOrders: unknown[] = [];

export class OrderService {
  async createOrder(email: string, amountCents: number) {
    const id = `ord_${Date.now()}_${Math.random()}`;
    const txnId = await paymentClient.charge(amountCents);

    const order = { id, email, amountCents, txnId, createdAt: Date.now() };
    recentOrders.push(order);
    return order;
  }
}
