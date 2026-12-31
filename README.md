# Next.js fix examples

Three common bugs, each with a broken version, a fixed version and a test that proves the difference. These are practice examples I wrote, not client work.

| Bug | What you see | Cause | Fix |
| --- | --- | --- | --- |
| Hydration error | React error in the console, content flickers | Server and browser render different text | Same first render, set the value in `useEffect` |
| Double order | A quick double click creates two orders | No lock in the page or on the server | Block the button and send one `Idempotency-Key` per order |
| Contact form 500 | An empty form crashes the API route | Fields are used before they are checked | Check input first, return a 400 with a message per field |

The code is in `examples/`, with the `before` and `after` files side by side.

## Run it

```bash
npm install
npm run build
npm test
```

The tests use Chrome. To use another Chromium browser, set `CHROMIUM_PATH`.

Orders are kept in memory for the demo. In a real app, store the key in the database with a unique constraint.
