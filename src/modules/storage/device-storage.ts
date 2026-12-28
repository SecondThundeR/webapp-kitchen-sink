import { WebApp } from "@/shared/telegram/web-app";
import { createStorageApi, fromStorageCallback } from "./storage";

export const deviceStorage = {
  ...createStorageApi(() => WebApp.DeviceStorage),
  clear: () =>
    fromStorageCallback<boolean>(
      (callback) => WebApp.DeviceStorage.clear(callback),
      false,
    ),
};
