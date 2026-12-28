import { createBrowserRouter } from "react-router";
import { LoadingScreen } from "@/shared/components/loading-screen";
import { RootLayout } from "./layouts/root";
import { RouteError } from "./layouts/route-error";
import { PLAYGROUND_ROUTES } from "./playground-routes";

export const createAppRouter = () =>
  createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      HydrateFallback: LoadingScreen,
      ErrorBoundary: RouteError,
      children: [
        {
          index: true,
          lazy: async () => ({ Component: (await import("./home")).Home }),
        },
        ...PLAYGROUND_ROUTES.map(({ path, lazy }) => ({ path, lazy })),
      ],
    },
  ]);
