"use client";
import { useRef, useState } from "react";
// Fix: one key per order. The button is blocked while sending, and the server ignores repeats of the same key.
export default function Page() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const key = useRef(null);
  async function buy() {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    key.current ??= crypto.randomUUID();
    try {
      const res = await fetch("/api/after/order", { method: "POST", headers: { "Idempotency-Key": key.current } });
      if (!res.ok) throw new Error();
      key.current = null;
      setMsg("Order placed");
    } catch {
      setMsg("Could not place the order. Try again, you will not be charged twice.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  return <main><button id="buy" onClick={buy} disabled={busy}>{busy ? "Sending..." : "Place order"}</button><p id="msg" role="status">{msg}</p></main>;
}
