import type { regularInvoicePayload } from "@/pages/invoice/regular-invoice-payload";
import type { BaseInvoiceSchema } from "@/pages/invoice/schemas";
import { callEndpoint } from "./api";
import type { WebApp } from "./web-app";

export const validateSession = () =>
  callEndpoint<{ user: NonNullable<typeof WebApp.initDataUnsafe.user> }>(
    "validateSession",
  );

export const createInvoiceLink = (
  body: ReturnType<typeof regularInvoicePayload>,
) => callEndpoint<{ url: string }>("createRegularInvoice", body);

export const createStarsInvoiceLink = (
  body: BaseInvoiceSchema & { subscription_period?: number },
) => callEndpoint<{ url: string }>("createStarsInvoice", body);

export const savePreparedInlineMessage = () =>
  callEndpoint<{ id: string }>("prepareInlineMessage");
export const savePreparedKeyboardButton = () =>
  callEndpoint<{ id: string }>("prepareKeyboardButton");

export type Emoji = {
  id: string;
  file_path: string;
  is_animated: boolean;
  is_video: boolean;
};

export async function getTestEmojiSet(): Promise<{ emojis: Emoji[] }> {
  const lowEnd =
    /Telegram-Android\/[\d.]+\s+\([^;]+;\s+Android\s+[^;]+;\s+SDK\s+\d+;\s+(LOW|AVERAGE)\)/.test(
      navigator.userAgent,
    );
  const pack = lowEnd ? "NecoMoji" : "ApplicationEmoji";
  const response = await fetch(`/emoji/${pack}.json`);
  if (!response.ok)
    throw new Error(`Could not load ${pack} (HTTP ${response.status})`);
  return response.json();
}
