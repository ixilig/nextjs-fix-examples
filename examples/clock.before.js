"use client";
// Bug: the server and the browser render different text, so React reports a hydration error.
export default function Page() {
  return <p id="clock">Now: {new Date().toISOString()}</p>;
}
