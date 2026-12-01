import { EndpointError } from "sdk";

export default function (_input, ctx) {
  const user = ctx.initData?.user;
  if (!user?.id)
    throw new EndpointError("Telegram session has no user", {
      code: "UNAUTHORIZED",
    });
  return { user };
}
