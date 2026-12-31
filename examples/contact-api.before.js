// Bug: any missing field or empty body crashes the route with a 500.
export async function POST(req) {
  const { email, message } = await req.json();
  return Response.json({ ok: true, email: email.trim(), length: message.length });
}
