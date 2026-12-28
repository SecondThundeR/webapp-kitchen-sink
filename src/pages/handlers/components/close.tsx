import { WebApp } from "@/shared/telegram/web-app";
import { Button } from "@/shared/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";

export const Close = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>close</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => {
            WebApp.close();
          }}
        >
          Execute
        </Button>
      </CardFooter>
    </Card>
  );
};
