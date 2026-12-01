import { api } from "sdk";
import { sessionUser } from "../lib/session.js";

/**
 * @param {unknown} _input
 * @param {import("sdk").EndpointContext} ctx
 */
export default async function (_input, ctx) {
  const { id } = await api.savePreparedInlineMessage({
    user_id: sessionUser(ctx).id,
    result: {
      type: "article",
      id: crypto.randomUUID(),
      title: "Check out my Web App!",
      input_message_content: {
        message_text: "This is a shared message from my Mini App!",
      },
    },
    allow_user_chats: true,
    allow_bot_chats: true,
    allow_group_chats: true,
    allow_channel_chats: true,
  });
  return { id };
}
