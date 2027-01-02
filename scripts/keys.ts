// bun run keys: makes the two secrets that are ours alone, and the public key that goes into the Pro app. Prints, and keeps nothing.
import { generateKeyPairSync, randomBytes } from "node:crypto";

const { privateKey, publicKey } = generateKeyPairSync("ed25519");
console.log(`# In .env.local, or in Dokploy. Never in git, and other ones for the live server:
BETTER_AUTH_SECRET=${randomBytes(32).toString("base64url")}
PASS_PRIVATE_KEY=${privateKey.export({ format: "der", type: "pkcs8" }).toString("base64")}

# In launchxd-pro, cli/editor/pro-server.json, as "key". It is not a secret:
${publicKey.export({ format: "der", type: "spki" }).toString("base64")}`);
