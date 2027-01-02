import { Account } from "@/components/account/account";
import { ownPage, Shell } from "@/components/account/shell";
import { LIMIT } from "@/server/computers/service";
import { pageUser } from "@/server/session";

export const metadata = ownPage("Your account");

const day = (d: Date) => d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

async function Mine({ searchParams }: PageProps<"/account">) {
  const q = await searchParams;
  const { on, user } = await pageUser("/account");
  const [{ on: has, subscription: s }, computers] = await Promise.all([on.billing.planOf(user.id), on.computers.of(user.id)]);
  // what Dodo adds to the address is only a hint for what to say: the plan comes from our database
  const back = "paid" in q ? (q.status === "failed" ? "failed" : "waiting") : null;
  return (
    <Account
      paid={back}
      view={{
        email: user.email,
        on: has,
        plan: s && { name: s.plan, status: s.status, until: s.periodEnd && day(s.periodEnd), ends: s.endsAtPeriodEnd, refunded: s.refunded },
        computers: computers.map((c) => ({ id: c.id, name: c.name, seen: day(c.seenAt) })),
        limit: LIMIT,
      }}
    />
  );
}

export default function Page(props: PageProps<"/account">) {
  return (
    <Shell mood="ready">
      <Mine {...props} />
    </Shell>
  );
}
