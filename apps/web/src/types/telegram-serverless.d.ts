import "telegram-web-app";

type JsonValue = string | number | boolean | null | JsonValue[] | JsonObject;
type JsonObject = { [key: string]: JsonValue };

interface ServerlessError extends Error {
  status: number;
  type?: string;
  parameters?: JsonObject;
}

type ServerlessCallback = (
  ...response:
    | [error: ServerlessError, result: null]
    | [error: null, result: JsonValue]
) => void;

// @types/telegram-web-app 10.1.0 predates the Serverless SDK.
// TODO: Update to 10.1.1
declare module "telegram-web-app" {
  interface WebApp {
    readonly Serverless?: {
      call(name: string, callback?: ServerlessCallback): void;
      call(
        name: string,
        input: Record<string, JsonValue | undefined> | undefined,
        callback?: ServerlessCallback,
      ): void;
    };
  }
}
