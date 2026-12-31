import { notFound } from "next/navigation";
import ClockBefore from "../../../examples/clock.before";
import ClockAfter from "../../../examples/clock.after";
import OrderBefore from "../../../examples/order.before";
import OrderAfter from "../../../examples/order.after";
const pages = { "before/clock": ClockBefore, "after/clock": ClockAfter, "before/order": OrderBefore, "after/order": OrderAfter };
export default async function Page({ params }) {
  const { version, page } = await params;
  const Example = pages[`${version}/${page}`];
  if (!Example) notFound();
  return <Example />;
}
