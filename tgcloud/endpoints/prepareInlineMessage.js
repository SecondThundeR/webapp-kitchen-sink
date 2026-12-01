import { api } from "sdk";

export default async function (_input, ctx) {
  const { id } = await api.savePreparedInlineMessage({
    user_id: ctx.initData.user.id,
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
