import { EndpointError } from "sdk";

/** @param {import("sdk").EndpointContext} ctx */
export function sessionUser(ctx) {
  const user = ctx.initData?.user;
  if (!user?.id)
    throw new EndpointError("Telegram session has no user", {
      code: "UNAUTHORIZED",
    });
  return user;
}
