declare module "sdk" {
  type Methods = import("@grammyjs/types").ApiMethods<never>;
  export const api: {
    [K in keyof Methods]: (
      ...args: Parameters<Methods[K]>
    ) => Promise<ReturnType<Methods[K]>>;
  };
  export interface EndpointContext {
    initData?: import("telegram-web-app").WebAppInitData;
  }
  export class BotApiError extends Error {
    code: number;
    description: string;
    parameters?: import("@grammyjs/types").ResponseParameters;
  }
  export class EndpointError extends Error {
    constructor(description: string, parameters?: Record<string, unknown>);
  }
}
declare module "*/lib/paymentConfig.js" {
  export const providerToken: string;
}
