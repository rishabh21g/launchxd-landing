import { draft, Legal } from "@/components/legal";

export const metadata = draft("Refunds");

export default function Refunds() {
  return (
    <Legal
      title="Refunds"
      parts={[
        { title: "To be decided by the owner", says: ["How many days after a payment someone can ask for their money back, and how they ask."] },
        { title: "What happens then", says: ["Dodo Payments pays you back the way you paid. After a full refund Pro turns off. What you made stays on your computer and stays yours."] },
        { title: "Cancelling", says: ["Cancelling stops the next payment. You keep Pro until the end of the time you paid for."] },
      ]}
    />
  );
}
