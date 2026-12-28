import { useRef } from "react";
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
import { Field } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

export const HideKeyboard = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle>hideKeyboard</CardTitle>
        <CardDescription>
          Use input to trigger on-screen keyboard or button to trigger focus on
          input
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <Input ref={inputRef} placeholder="I'm just a dummy input" />
        </Field>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button
          className="w-full"
          onClick={() => {
            WebApp.hideKeyboard();
          }}
        >
          Execute
        </Button>
        <Button
          className="w-full"
          onClick={() => {
            inputRef.current?.focus();
          }}
        >
          Trigger input focus
        </Button>
      </CardFooter>
    </Card>
  );
};
