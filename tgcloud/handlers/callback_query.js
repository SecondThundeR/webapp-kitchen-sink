import { api } from "sdk";

/** @param {import("@grammyjs/types").CallbackQuery} query */
export default async function (query) {
  if (query.message?.chat.type === "private") {
    await api.answerCallbackQuery({ callback_query_id: query.id });
  }
}
