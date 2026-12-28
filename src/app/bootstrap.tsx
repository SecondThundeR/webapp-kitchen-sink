import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { launchMode } from "@/shared/telegram/launch-params";
import { WebApp } from "@/shared/telegram/web-app";
import App from "./App";
import { ErrorBoundary } from "./error-boundary";
import { Providers } from "./providers/providers";

WebApp.ready();

if (launchMode !== "minimized") {
  WebApp.expand();
}

createRoot(document.getElementById("root") as HTMLDivElement).render(
  <StrictMode>
    <Providers>
      <div className="flex flex-col flex-1 p-4">
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </div>
    </Providers>
  </StrictMode>,
);
