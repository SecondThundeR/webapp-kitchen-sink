import { api } from "sdk";
import { invoice } from "../lib/invoice.js";

/** @param {unknown} input */
export default async function (input) {
  return { url: await api.createInvoiceLink(invoice(input, true)) };
}
