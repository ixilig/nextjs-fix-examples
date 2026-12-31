// In-memory store for the demo. A real app would use a database with a unique key.
const store = (globalThis.__orders ??= { before: [], after: new Map() });
export default store;
