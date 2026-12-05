import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "@/components/error-boundary";
import { launchMode } from "@/lib/launch-params";
import { WebApp } from "@/lib/web-app";

import "./index.css";

import App from "./App.tsx";
import { Providers } from "./providers/providers.tsx";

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
