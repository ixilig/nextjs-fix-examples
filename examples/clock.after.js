"use client";
import { useEffect, useState } from "react";
// Fix: render the same placeholder on both sides, then set the time in the browser.
export default function Page() {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(new Date().toISOString()); }, []);
  return <p id="clock">Now: {now ?? "..."}</p>;
}
