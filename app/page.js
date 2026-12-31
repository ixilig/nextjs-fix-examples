const cases = [["Clock (hydration error)", "clock"], ["Order button (double submit)", "order"]];
export default function Home() {
  return <main><h1>Next.js fix examples</h1><p>Each bug has a broken page and a fixed page.</p><ul>{cases.map(([name, path]) =>
    <li key={path}>{name}: <a href={`/before/${path}`}>broken</a>, <a href={`/after/${path}`}>fixed</a></li>)}</ul></main>;
}
