import { sessionUser } from "../lib/session.js";

/**
 * @param {unknown} _input
 * @param {import("sdk").EndpointContext} ctx
 */
export default function (_input, ctx) {
  return { user: sessionUser(ctx) };
}
