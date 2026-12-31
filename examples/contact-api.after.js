// Fix: check the input first and tell the caller what is wrong.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address";
  if (!message) errors.message = "Write a message";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });
  return Response.json({ ok: true, email, length: message.length });
}
