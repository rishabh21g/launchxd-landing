import { server } from "./server";

/** Before the first request: a server with a setting missing stops here and says which. */
try {
  if (!server()) console.log("LaunchXd: only the site runs here. No account settings are set.");
} catch (e) {
  console.error(`LaunchXd: ${(e as Error).message}`);
  process.exit(1);
}
