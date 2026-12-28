import { useEffect, useEffectEvent, useState } from "react";
import { toast } from "sonner";
import { WebApp } from "@/shared/telegram/web-app";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

export const AddToHomeScreen = () => {
  const [homeScreenStatus, setHomeScreenStatus] = useState("unknown");
  const [lastStatusCheckTimestamp, setLastStatusCheckTimestamp] = useState(() =>
    Date.now(),
  );

  const syncState = useEffectEvent(() => {
    WebApp.checkHomeScreenStatus((status) => {
      setHomeScreenStatus(status);
      setLastStatusCheckTimestamp(Date.now());
    });
  });

  const homeScreenAddedCallback = useEffectEvent(() => {
    toast.success("App has been added to homescreen");
    syncState();
  });

  useEffect(() => {
    syncState();

    WebApp.onEvent("homeScreenAdded", homeScreenAddedCallback);

    return () => {
      WebApp.offEvent("homeScreenAdded", homeScreenAddedCallback);
    };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>addToHomeScreen</CardTitle>
        <CardDescription className="flex flex-col gap-1">
          <p>Status: {homeScreenStatus}</p>
          <p>
            Last status check:{" "}
            {new Date(lastStatusCheckTimestamp).toLocaleString()}
          </p>
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-wrap gap-2">
        <Button
          className="w-full"
          onClick={() => WebApp.addToHomeScreen()}
          disabled={homeScreenStatus === "unsupported"}
        >
          Add to home screen
        </Button>
        <Button className="w-full" onClick={syncState}>
          Force status check
        </Button>
      </CardFooter>
    </Card>
  );
};
