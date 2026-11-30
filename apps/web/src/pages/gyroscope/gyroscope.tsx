import { AlertCircleIcon } from "lucide-react";
import { DemoLinks } from "@/components/demo-links";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  UnsupportedVersion,
  WebAppVersion,
} from "@/components/web-app-version";
import { booleanToYesNoString } from "@/utils/format";
import { useGyroscope } from "./hooks";

const GyroscopeComponent = () => {
  const {
    data: { isStarted, x, y, z, error },
    handleStart,
    handleStop,
  } = useGyroscope();

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight pb-2">
        Gyroscope Playground
      </h1>
      <DemoLinks source="apps/web/src/pages/gyroscope/" docs="gyroscope" />
      {error && (
        <Alert variant="destructive" className="max-w-md">
          <AlertCircleIcon />
          <AlertTitle>Gyroscope failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Card>
        <CardHeader>
          <CardTitle>isStarted</CardTitle>
        </CardHeader>
        <CardContent>{booleanToYesNoString(isStarted)}</CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Coordinates</CardTitle>
          <CardDescription>Refresh rate: 1000ms</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <p>x: {x}</p>
          <p>y: {y}</p>
          <p>z: {z}</p>
        </CardContent>
      </Card>
      <Button onClick={isStarted ? handleStop : handleStart}>
        {isStarted ? "Stop" : "Start"}
      </Button>
    </div>
  );
};

export const Gyroscope = () => (
  <WebAppVersion version="8.0" fallback={<UnsupportedVersion version="8.0" />}>
    <GyroscopeComponent />
  </WebAppVersion>
);
