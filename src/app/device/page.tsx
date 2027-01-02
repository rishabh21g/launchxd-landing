import { Device } from "@/components/account/device";
import { ownPage, Shell } from "@/components/account/shell";
import { pageUser } from "@/server/session";

export const metadata = ownPage("Sign in LaunchXd");

async function Ask({ searchParams }: PageProps<"/device">) {
  const { user_code } = await searchParams;
  const code = typeof user_code === "string" ? user_code.replace(/[^a-zA-Z0-9]/g, "").slice(0, 20).toUpperCase() : "";
  const { user } = await pageUser(code ? `/device?user_code=${code}` : "/device");
  return <Device email={user.email} given={code} />;
}

export default function Page(props: PageProps<"/device">) {
  return (
    <Shell mood="curious">
      <Ask {...props} />
    </Shell>
  );
}
