import { convexBetterAuthReactStart } from "@convex-dev/better-auth/react-start";
import { convexConfig } from "@my-better-t-app/env/web";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { getSessionCookie } from "better-auth/cookies";

const auth = convexConfig && convexBetterAuthReactStart(convexConfig);

export const handler = (request: Request) =>
  auth ? auth.handler(request) : new Response(null, { status: 503 });

export async function getInitialToken() {
  // Cookie presence alone never authorizes a redirect or a private query.
  if (!auth || !getSessionCookie(getRequestHeaders())) return null;
  return (await auth.getToken()) ?? null;
}
