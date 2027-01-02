import { draft, Legal } from "@/components/legal";
import { PRO_PRICE } from "@/lib/pricing";

export const metadata = draft("Terms");

export default function Terms() {
  return (
    <Legal
      title="Terms"
      parts={[
        { title: "What you buy", says: [`LaunchXd Pro is an app for your Mac, for ${PRO_PRICE}. A plan is for one person, on 2 computers at a time. The app comes with a licence of its own, which you accept by using it.`, "You need your own Claude or Codex plan. Those, and the sites you use with the app, have terms of their own."] },
        { title: "Paying", says: ["Dodo Payments sells the plan to you as the merchant of record. They take the payment, add tax where it is due, and send your invoice.", "A plan renews by itself until you cancel. You cancel on your account page, and keep Pro until the end of the time you paid for."] },
        { title: "When a plan ends", says: ["What you made stays on your computer and stays yours. You can still look at it, export it and remove it. Making new things needs a plan."] },
        { title: "Fair use", says: ["Do not share your account, give others the app, or get around the check of your plan. We may end a plan that is used that way."] },
        { title: "No warranty", says: ["LaunchXd Pro is provided as it is. As far as the law allows, we are not liable for more than what you paid in the last twelve months. Rights that the law gives you as a customer stay as they are."] },
      ]}
    />
  );
}
