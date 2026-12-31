import store from "./store";
export async function POST() {
  await new Promise((r) => setTimeout(r, 300));
  store.before.push(Date.now());
  return Response.json({ total: store.before.length });
}
export async function GET() { return Response.json({ total: store.before.length }); }
