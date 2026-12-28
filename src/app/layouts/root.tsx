import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import { useEruda } from "@/app/hooks/use-eruda";
import { useTelegramBackButton } from "@/shared/telegram/use-telegram-back-button";
import { Spinner } from "@/shared/ui/spinner";

export const RootLayout = () => {
  useTelegramBackButton();

  const { state } = useNavigation();
  const eruda = useEruda();

  return (
    <>
      <Outlet context={eruda} />
      {state === "loading" ? (
        <div className="pointer-events-none fixed inset-e-4 top-[calc(var(--tg-safe-area-inset-top,0px)+var(--tg-content-safe-area-inset-top,0px)+1rem)] z-20 rounded-full bg-background p-2 shadow-sm">
          <Spinner aria-label="Loading page" />
        </div>
      ) : null}
      <ScrollRestoration />
    </>
  );
};
