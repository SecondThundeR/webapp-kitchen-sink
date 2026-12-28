import { useEffect, useEffectEvent, useState } from "react";
import { LogsViewer } from "@/shared/components/logs-viewer";
import { WebAppVersion } from "@/shared/components/web-app-version";
import { useLogs } from "@/shared/hooks/use-logs";
import { booleanToYesNoString } from "@/shared/lib/format";
import { WebApp } from "@/shared/telegram/web-app";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

const IsActiveViewerComponent = () => {
  const [isActive, setIsActive] = useState(() => WebApp.isActive);
  const [logs, addLog] = useLogs();

  const onActivated = useEffectEvent(() => {
    setIsActive(true);
    addLog("Handled activated event");
  });

  const onDeactivated = useEffectEvent(() => {
    setIsActive(false);
    addLog("Handled deactivated event");
  });

  useEffect(() => {
    WebApp.onEvent("activated", onActivated);
    WebApp.onEvent("deactivated", onDeactivated);

    return () => {
      WebApp.offEvent("activated", onActivated);
      WebApp.offEvent("deactivated", onDeactivated);
    };
  }, []);

  return (
    <Card className="grid-cols-2">
      <CardHeader>
        <CardTitle>isActive</CardTitle>
        <CardDescription>{booleanToYesNoString(isActive)}</CardDescription>
      </CardHeader>
      <CardContent>
        <LogsViewer logs={logs} compact />
      </CardContent>
    </Card>
  );
};
export const IsActiveViewer = () => (
  <WebAppVersion version="8.0">
    <IsActiveViewerComponent />
  </WebAppVersion>
);
