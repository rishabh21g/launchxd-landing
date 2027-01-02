import { draft, Legal } from "@/components/legal";

export const metadata = draft("Privacy");

export default function Privacy() {
  return (
    <Legal
      title="Privacy"
      parts={[
        { title: "What stays with you", says: ["Your videos, posts, brands and scripts are on your computer. LaunchXd does not send them to us. What you ask of Claude, Codex or another service goes to that service, under its own terms."] },
        { title: "What we keep", says: ["Your email address, and your name and picture if you sign in with Google. Which plan you have and when it renews. The names of the computers you use Pro on, a code that tells them apart, and when they last checked your plan. The network address and browser of each sign-in."] },
        { title: "Why", says: ["To sign you in, to know that you have a plan, to keep a plan to 2 computers, and to stop abuse. For nothing else: we do not sell it and show no ads."] },
        { title: "Who else sees it", says: ["Dodo Payments handles your payment and holds your card: we never see it. Resend sends our sign-in emails. Google tells us who you are, if you choose to sign in with it."] },
        { title: "Cookies", says: ["One, to keep you signed in."] },
        { title: "Your say", says: ["You can ask for what we have about you, or have it removed."] },
      ]}
    />
  );
}
