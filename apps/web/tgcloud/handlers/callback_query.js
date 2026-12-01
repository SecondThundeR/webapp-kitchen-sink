import { api } from "sdk";

export default async function (query) {
  if (query.message?.chat.type === "private") {
    await api.answerCallbackQuery({ callback_query_id: query.id });
  }
}
