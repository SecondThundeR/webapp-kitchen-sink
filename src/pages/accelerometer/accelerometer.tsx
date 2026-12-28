import { AlertCircleIcon } from "lucide-react";
import { DemoLinks } from "@/shared/components/demo-links";
import {
  UnsupportedVersion,
  WebAppVersion,
} from "@/shared/components/web-app-version";
import { booleanToYesNoString } from "@/shared/lib/format";
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { useAccelerometer } from "./hooks";

const AccelerometerComponent = () => {
  const {
    data: { isStarted, x, y, z, error },
    handleStart,
    handleStop,
  } = useAccelerometer();

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">
        Accelerometer Playground
      </h1>
      <DemoLinks source="src/pages/accelerometer/" docs="accelerometer" />
      {error && (
        <Alert variant="destructive" className="max-w-md">
          <AlertCircleIcon />
          <AlertTitle>Accelerometer failed</AlertTitle>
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

export const Accelerometer = () => (
  <WebAppVersion version="8.0" fallback={<UnsupportedVersion version="8.0" />}>
    <AccelerometerComponent />
  </WebAppVersion>
);
