import { api } from "sdk";

/** @param {import("@grammyjs/types").ShippingQuery} query */
export default async function (query) {
  await api.answerShippingQuery({
    shipping_query_id: query.id,
    ok: true,
    shipping_options: [
      {
        id: "today",
        title: "Deliver today",
        prices: [{ label: "today", amount: 10000 }],
      },
      {
        id: "yesterday",
        title: "Deliver yesterday",
        prices: [{ label: "yesterday", amount: 1000000 }],
      },
      {
        id: "instant",
        title: "Deliver right after pay",
        prices: [{ label: "instant", amount: 100000000 }],
      },
      {
        id: "pochta",
        title: "Почта России",
        prices: [{ label: "pochta", amount: 0 }],
      },
    ],
  });
}
