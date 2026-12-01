import { api } from "sdk";

/** @param {import("@grammyjs/types").PreCheckoutQuery} query */
export default async function (query) {
  await api.answerPreCheckoutQuery({
    pre_checkout_query_id: query.id,
    ok: true,
  });
}
