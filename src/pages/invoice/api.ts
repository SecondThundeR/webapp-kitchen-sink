import { callEndpoint } from "@/shared/api/api";
import type { regularInvoicePayload } from "./regular-invoice-payload";
import type { BaseInvoiceSchema } from "./schemas";

export const createInvoiceLink = (
  body: ReturnType<typeof regularInvoicePayload>,
) => callEndpoint<{ url: string }>("createRegularInvoice", body);

export const createStarsInvoiceLink = (
  body: BaseInvoiceSchema & { subscription_period?: number },
) => callEndpoint<{ url: string }>("createStarsInvoice", body);
