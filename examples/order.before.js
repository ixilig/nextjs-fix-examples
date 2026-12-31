"use client";
import { useState } from "react";
// Bug: nothing stops a second click while the first request is still running.
export default function Page() {
  const [msg, setMsg] = useState("");
  async function buy() {
    await fetch("/api/before/order", { method: "POST" });
    setMsg("Order placed");
  }
  return <main><button id="buy" onClick={buy}>Place order</button><p id="msg">{msg}</p></main>;
}
