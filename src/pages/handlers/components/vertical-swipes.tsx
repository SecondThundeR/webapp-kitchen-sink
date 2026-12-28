import { useState } from "react";
import { booleanToYesNoString } from "@/shared/lib/format";
import { WebApp } from "@/shared/telegram/web-app";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

export const VerticalSwipes = () => {
  const [isVerticalSwipesEnabled, setIsVerticalSwipesEnabled] = useState(
    () => WebApp.isVerticalSwipesEnabled,
  );

  const syncState = () => {
    setIsVerticalSwipesEnabled(WebApp.isVerticalSwipesEnabled);
  };

  const handleVerticalSwipesChange = (value: boolean) => () => {
    if (value) {
      WebApp.enableVerticalSwipes();
    } else {
      WebApp.disableVerticalSwipes();
    }
    syncState();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>isVerticalSwipesEnabled</CardTitle>
        <CardDescription>
          {booleanToYesNoString(isVerticalSwipesEnabled)}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-wrap gap-2">
        <Button className="w-full" onClick={handleVerticalSwipesChange(true)}>
          Enable
        </Button>
        <Button className="w-full" onClick={handleVerticalSwipesChange(false)}>
          Disable
        </Button>
      </CardFooter>
    </Card>
  );
};
