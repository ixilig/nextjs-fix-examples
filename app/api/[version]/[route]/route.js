import * as contactBefore from "../../../../examples/contact-api.before";
import * as contactAfter from "../../../../examples/contact-api.after";
import * as orderBefore from "../../../../examples/order-api.before";
import * as orderAfter from "../../../../examples/order-api.after";
const routes = { "before/contact": contactBefore, "after/contact": contactAfter, "before/order": orderBefore, "after/order": orderAfter };
async function run(method, req, { params }) {
  const { version, route } = await params;
  const handler = routes[`${version}/${route}`]?.[method];
  return handler ? handler(req) : Response.json({ error: "Not found" }, { status: 404 });
}
export const GET = (req, ctx) => run("GET", req, ctx);
export const POST = (req, ctx) => run("POST", req, ctx);
