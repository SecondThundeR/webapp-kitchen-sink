import { callEndpoint } from "@/shared/api/api";
import type { WebApp } from "@/shared/telegram/web-app";

export const validateSession = () =>
  callEndpoint<{ user: NonNullable<typeof WebApp.initDataUnsafe.user> }>(
    "validateSession",
  );
