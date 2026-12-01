import { api } from "sdk";
import { sessionUser } from "../lib/session.js";

/**
 * @param {unknown} _input
 * @param {import("sdk").EndpointContext} ctx
 */
export default async function (_input, ctx) {
  const { id } = await api.savePreparedKeyboardButton({
    user_id: sessionUser(ctx).id,
    button: {
      text: "Button",
      request_chat: {
        request_id: Math.floor(Date.now() / 1000),
        chat_is_channel: false,
        request_title: true,
        request_username: true,
        request_photo: true,
      },
    },
  });
  return { id };
}
