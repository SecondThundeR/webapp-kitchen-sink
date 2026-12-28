import { WebApp } from "@/shared/telegram/web-app";
import { ApiError } from "./api-error";

type Input = Parameters<NonNullable<typeof WebApp.Serverless>["call"]>[1];

export function callEndpoint<T>(name: string, input?: Input): Promise<T> {
  return new Promise((resolve, reject) => {
    if (!WebApp.Serverless?.call) {
      reject(
        new ApiError(
          "Telegram Serverless is unavailable. Open the hosted Mini App in Telegram.",
          503,
        ),
      );
      return;
    }
    WebApp.Serverless.call(name, input, (error, result) => {
      if (error) {
        const unauthorized =
          error.type === "UNAUTHORIZED" ||
          error.parameters?.code === "UNAUTHORIZED";
        reject(new ApiError(error.message, unauthorized ? 401 : error.status));
      } else {
        resolve(result as T);
      }
    });
  });
}
