import store from "./store";
export async function POST(req) {
  const key = req.headers.get("idempotency-key");
  if (!key) return Response.json({ error: "Missing Idempotency-Key header" }, { status: 400 });
  // Reserve the key before any await, so two requests at the same time cannot both pass.
  if (!store.after.has(key)) store.after.set(key, Date.now());
  await new Promise((r) => setTimeout(r, 300));
  return Response.json({ total: store.after.size });
}
export async function GET() { return Response.json({ total: store.after.size }); }
