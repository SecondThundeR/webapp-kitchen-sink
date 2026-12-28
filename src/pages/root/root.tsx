import { TerminalIcon } from "lucide-react";
import { Link } from "react-router";
import {
  DemoLinks,
  demoPillClassName,
  demoPillTargetClassName,
} from "@/shared/components/demo-links";
import { cn } from "@/shared/lib/utils";
import { useColorScheme } from "@/shared/telegram/use-color-scheme";
import { WebApp } from "@/shared/telegram/web-app";
import { Card, CardHeader, CardTitle } from "@/shared/ui/card";
import { Spinner } from "@/shared/ui/spinner";
import { InitDataViewer } from "./components/init-data-viewer";
import { IsActiveViewer } from "./components/is-active-viewer";
import { SafeAreaViewer } from "./components/safe-area-viewer";
import { ViewportViewer } from "./components/viewport-viewer";

export const RootPage = ({
  links,
  eruda,
}: {
  eruda: { enabled: boolean; loading: boolean; toggle: () => void };
  links: readonly { path: string; title: string }[];
}) => {
  const colorScheme = useColorScheme();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1 mb-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Telegram Mini Apps Kitchen Sink
        </h1>
        <DemoLinks
          source="src/pages/root/"
          docs="webappinitdata"
          action={
            ["ios", "android"].includes(WebApp.platform) ? (
              <button
                type="button"
                className={demoPillTargetClassName}
                aria-pressed={eruda.enabled}
                aria-busy={eruda.loading}
                disabled={eruda.loading}
                onClick={eruda.toggle}
              >
                <span
                  className={cn(
                    demoPillClassName,
                    "px-3 py-1.5 text-xs",
                    eruda.enabled &&
                      "border-primary bg-primary text-primary-foreground group-hover/pill:bg-primary/90 group-hover/pill:text-primary-foreground",
                  )}
                >
                  {eruda.loading ? (
                    <Spinner aria-hidden="true" className="size-3.5" />
                  ) : (
                    <TerminalIcon aria-hidden="true" size={14} />
                  )}
                  Eruda
                </span>
              </button>
            ) : null
          }
        />
        <p className="text-sm text-muted-foreground">
          Bot API: {WebApp.version} · Platform: {WebApp.platform} · Color
          scheme: {colorScheme}
        </p>
      </div>
      <h2 className="text-xl">Quick Info</h2>
      <InitDataViewer />
      <ViewportViewer />
      <SafeAreaViewer />
      <IsActiveViewer />
      <h2 className="text-xl">Playgrounds</h2>
      <div className="grid grid-cols-2 gap-2">
        {links.map(({ path, title }, index) => (
          <Link
            key={path}
            to={path}
            className={cn({
              "col-span-2":
                // Is last element and amount of elements is not even
                index === links.length - 1 && links.length % 2 !== 0,
            })}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};
