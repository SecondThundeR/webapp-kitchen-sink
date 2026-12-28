import { toast } from "sonner";
import { WebApp } from "@/shared/telegram/web-app";
import { Button } from "@/shared/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";

export const RequestWriteAccess = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>requestWriteAccess</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => {
            WebApp.requestWriteAccess((success) => {
              if (success) {
                toast.success("Write access was granted");
              } else {
                toast.error("Failed to grant write access");
              }
            });
          }}
        >
          Execute
        </Button>
      </CardFooter>
    </Card>
  );
};
