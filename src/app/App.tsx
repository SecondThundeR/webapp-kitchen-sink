import { useQuery } from "@tanstack/react-query";
import { BanIcon, CircleAlertIcon } from "lucide-react";
import { lazy, Suspense } from "react";
import { RouterProvider } from "react-router";
import { ApiError } from "@/shared/api/api-error";
import { LoadingScreen } from "@/shared/components/loading-screen";
import { launchMode } from "@/shared/telegram/launch-params";
import { WebApp } from "@/shared/telegram/web-app";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert";
import { Button } from "@/shared/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/ui/empty";
import { useThemeSync } from "./hooks/use-theme-sync";
import { createAppRouter } from "./routes";
import { validateSession } from "./session/api";

const router = WebApp.initData ? createAppRouter() : null;

const SendData = lazy(() =>
  import("./send-data").then(({ SendData }) => ({
    default: SendData,
  })),
);

function App() {
  const {
    error: validationError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["validate"],
    queryFn: validateSession,
    enabled: router !== null,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });

  useThemeSync();

  if (!router) {
    if (launchMode === "keyboard" && WebApp.platform !== "unknown") {
      return (
        <div className="flex flex-col gap-2">
          <Empty className="flex-1">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CircleAlertIcon />
              </EmptyMedia>
              <EmptyTitle>Limited mode</EmptyTitle>
              <EmptyDescription>
                You launched this application via KeyboardButton
                <br />
                <br />
                In this mode, Telegram provides no init data for the API to
                validate.
                <br />
                <br />
                However, in this mode you can use sendData API to communicate
                with the bot. Be aware that after you execute sendData,
                application will close
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
          <Suspense fallback={<LoadingScreen label="Loading Send Data…" />}>
            <SendData />
          </Suspense>
        </div>
      );
    }

    return (
      <Empty className="flex-1">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <BanIcon />
          </EmptyMedia>
          <EmptyTitle>Access Denied</EmptyTitle>
          <EmptyDescription>
            This application can only be accessed through Telegram. Please open
            this app via Telegram bot
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <>
      {validationError && (
        <Alert className="mb-3 gap-y-1 px-4 py-4">
          <CircleAlertIcon className="size-5 text-muted-foreground" />
          <AlertTitle>
            {validationError instanceof ApiError
              ? validationError.status === 401
                ? "Telegram session rejected"
                : "API session check failed"
              : "Could not reach the API"}
          </AlertTitle>
          <AlertDescription className="space-y-3">
            <p className="mb-2">
              {validationError instanceof ApiError
                ? validationError.message
                : "Check your internet connection and try again."}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isFetching}
              onClick={() => void refetch()}
            >
              {isFetching ? "Retrying…" : "Retry session check"}
            </Button>
          </AlertDescription>
        </Alert>
      )}
      <RouterProvider router={router} />
    </>
  );
}

export default App;
