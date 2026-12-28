import { callEndpoint } from "@/shared/api/api";

export const savePreparedInlineMessage = () =>
  callEndpoint<{ id: string }>("prepareInlineMessage");
export const savePreparedKeyboardButton = () =>
  callEndpoint<{ id: string }>("prepareKeyboardButton");
