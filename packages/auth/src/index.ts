
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { env } from "@Talk2unclock/env/server";
import { db } from "@Talk2unclock/db";
import * as schema from "@Talk2unclock/db/schema/auth";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
provider: "pg",


		schema: schema,
	}),
	trustedOrigins: [
		env.CORS_ORIGIN,
	],
	emailAndPassword: {
		enabled: true,
	},
	plugins: [
        nextCookies()
    ],
});



