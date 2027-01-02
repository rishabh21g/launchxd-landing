import { server } from "@/server";

const handle = async (req: Request) => {
  void req.url; // asked for first, so that nothing is made while the site is built
  const on = server();
  return on ? on.auth.handler(req) : Response.json({ error: "off", message: "LaunchXd Pro is not on sale yet." }, { status: 503 });
};
export { handle as GET, handle as POST };
