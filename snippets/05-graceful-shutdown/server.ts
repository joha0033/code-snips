import http from "node:http";

const server = http.createServer((_req, res) => {
  setTimeout(() => {
    res.writeHead(200).end(JSON.stringify({ ok: true }));
  }, 2000);
});

server.listen(3000);

setInterval(async () => {
  await new Promise((r) => setTimeout(r, 100));
  console.log("polled queue");
}, 5000);

process.on("uncaughtException", (err) => {
  console.error(err);
  process.exit(1);
});
