import { api } from "sdk";
import { invoice } from "../lib/invoice.js";
import { providerToken } from "../lib/paymentConfig.js";

/** @param {unknown} input */
export default async function (input) {
  return {
    url: await api.createInvoiceLink({
      ...invoice(input, false),
      provider_token: providerToken,
    }),
  };
}
