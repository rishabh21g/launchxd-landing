import { betterAuth } from "better-auth";
import { bearer, deviceAuthorization, magicLink } from "better-auth/plugins";
import type { Db } from "./db";
import type { Env } from "./env";
import type { Mail } from "./mail/mail";

/** What the apps call themselves when they ask to be signed in. */
export const CLIENT = "launchxd";
const DAY = 86_400;

export const createAuth = ({ env, db, mail }: { env: Env; db: Db; mail: Mail }) =>
  betterAuth({
    appName: "LaunchXd",
    baseURL: env.site,
    secret: env.authSecret,
    database: db,
    trustedOrigins: [env.site],
    // an app that is opened once in a while stays signed in
    session: { expiresIn: 90 * DAY, updateAge: DAY },
    rateLimit: { enabled: true, storage: "database" },
    socialProviders: env.google ? { google: env.google } : {},
    plugins: [
      magicLink({
        expiresIn: 15 * 60,
        storeToken: "hashed",
        // the link opens a page with a button: a mail scanner that opens every link would use it up
        sendMagicLink: ({ email, url, token }) => mail.signInLink(email, `${env.site}/sign-in/confirm?${new URLSearchParams({ token, next: new URL(url).searchParams.get("callbackURL") ?? "/account" })}`),
      }),
      deviceAuthorization({ verificationUri: "/device", expiresIn: "15m", interval: "5s", validateClient: (id) => id === CLIENT }),
      bearer(),
    ],
  });

export type Auth = ReturnType<typeof createAuth>;
