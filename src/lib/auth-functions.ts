import { createMiddleware, createServerFn } from "@tanstack/react-start";
import {
  getRequest,
  setResponseHeader,
  setResponseStatus,
} from "@tanstack/react-start/server";
import { auth } from "./auth";

const getAuthUser = async () => {
  const session = await auth.api.getSession({
    headers: getRequest().headers,
    returnHeaders: true,
  });

  // Forward any Set-Cookie headers to the client, e.g. for session/cache refresh
  const cookies = session.headers?.getSetCookie();
  if (cookies?.length) {
    setResponseHeader("Set-Cookie", cookies);
  }

  return session.response?.user || null;
};

export const $getUser = createServerFn({ method: "GET" }).handler(async () => {
  return await getAuthUser();
});

export const $authMiddleware = createMiddleware().server(async ({ next }) => {
  const user = await getAuthUser();
  if (!user) {
    setResponseStatus(401);
    throw new Error("Unauthorized");
  }

  return next({ context: { user } });
});
