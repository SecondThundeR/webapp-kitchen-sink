import { useState } from "react";
import { WebApp } from "@/shared/telegram/web-app";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

export const ServerlessCall = () => {
  const [pending, setPending] = useState(false);
  const [reply, setReply] = useState("");
  const serverless = WebApp.Serverless;
  const isHosted = /^app[a-z0-9-]+\.tgcloud\.ai$/.test(
    window.location.hostname,
  );

  let description = "Call the ping endpoint and inspect its response.";
  if (!isHosted) {
    description =
      "This endpoint runs when the Mini App is hosted on Telegram Serverless.";
  } else if (!serverless?.call) {
    description = "This Telegram WebApp SDK does not expose Serverless.call.";
  } else if (!WebApp.initData) {
    description =
      "Open the Mini App from Telegram with init data to call this endpoint.";
  }

  const callEndpoint = () => {
    if (!isHosted || !serverless?.call || !WebApp.initData) return;
    setPending(true);
    setReply("");
    try {
      serverless.call("ping", (error, result) => {
        setReply(error ? error.message : JSON.stringify(result, null, 2));
        setPending(false);
      });
    } catch (error) {
      setReply(error instanceof Error ? error.message : String(error));
      setPending(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Serverless.call</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {reply && (
        <CardContent>
          <pre className="whitespace-pre-wrap">{reply}</pre>
        </CardContent>
      )}
      <CardFooter>
        <Button
          className="w-full"
          disabled={
            pending || !isHosted || !serverless?.call || !WebApp.initData
          }
          onClick={callEndpoint}
        >
          {pending ? "Calling…" : "Call ping"}
        </Button>
      </CardFooter>
    </Card>
  );
};
