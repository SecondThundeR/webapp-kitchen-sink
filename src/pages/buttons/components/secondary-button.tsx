import { lazy, Suspense } from "react";
import { DynamicColorCard } from "@/shared/components/dynamic-color-card";
import { LoadingScreen } from "@/shared/components/loading-screen";
import { WebAppVersion } from "@/shared/components/web-app-version";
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
import { Checkbox } from "@/shared/ui/checkbox";
import { Field } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { useSecondaryButton } from "../hooks";

const POSITIONS = ["top", "right", "bottom", "left"] as const;

const LazyCustomEmojiPicker = lazy(() =>
  import("@/modules/custom-emoji").then(({ CustomEmojiPicker }) => ({
    default: CustomEmojiPicker,
  })),
);

export const SecondaryButton = () => {
  const {
    data: {
      text,
      isVisible,
      isActive,
      hasShineEffect,
      isProgressVisible,
      color,
      textColor,
      position,
      iconCustomEmojiId,
    },
    handlers: {
      handleSetText,
      handleShow,
      handleHide,
      handleEnable,
      handleDisable,
      handleHasShineEffect,
      handleIsProgressVisible,
      handleSetColor,
      handleSetTextColor,
      handleSetPosition,
      handleIconCustomEmojiId,
    },
  } = useSecondaryButton();

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>isVisible</CardTitle>
        </CardHeader>
        <CardContent>
          <Field orientation="horizontal">
            <Checkbox
              id="secondary-is-visible"
              name="secondary-is-visible"
              checked={isVisible}
              onCheckedChange={(checked) => {
                if (checked) {
                  handleShow();
                  return;
                }

                handleHide();
              }}
            />
            <Label htmlFor="secondary-is-visible">
              {isVisible ? "Hide" : "Show"}
            </Label>
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>isActive</CardTitle>
        </CardHeader>
        <CardContent>
          <Field orientation="horizontal">
            <Checkbox
              id="secondary-is-active"
              name="secondary-is-active"
              checked={isActive}
              onCheckedChange={(checked) => {
                if (checked) {
                  handleEnable();
                  return;
                }

                handleDisable();
              }}
            />
            <Label htmlFor="secondary-is-active">
              {isActive ? "Disable" : "Enable"}
            </Label>
          </Field>
        </CardContent>
      </Card>
      <WebAppVersion version="7.10">
        <Card>
          <CardHeader>
            <CardTitle>hasShineEffect</CardTitle>
          </CardHeader>
          <CardContent>
            <Field orientation="horizontal">
              <Checkbox
                id="secondary-has-shine-effect"
                name="secondary-has-shine-effect"
                checked={hasShineEffect}
                onCheckedChange={(checked) => {
                  handleHasShineEffect(checked);
                }}
              />
              <Label htmlFor="secondary-has-shine-effect">
                {hasShineEffect ? "Disable" : "Enable"}
              </Label>
            </Field>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>position</CardTitle>
          </CardHeader>
          {position && <CardContent>{position}</CardContent>}
          <CardFooter className="grid grid-cols-2 gap-2">
            {POSITIONS.map((position) => (
              <Button
                key={position}
                onClick={() => handleSetPosition(position)}
              >
                {position}
              </Button>
            ))}
          </CardFooter>
        </Card>
      </WebAppVersion>
      <Card>
        <CardHeader>
          <CardTitle>isProgressVisible</CardTitle>
        </CardHeader>
        <CardContent>
          <Field orientation="horizontal">
            <Checkbox
              id="secondary-is-progress-visible"
              name="secondary-is-progress-visible"
              checked={isProgressVisible}
              onCheckedChange={(checked) => {
                handleIsProgressVisible(checked);
              }}
            />
            <Label htmlFor="secondary-is-progress-visible">
              {isProgressVisible ? "Disable" : "Enable"}
            </Label>
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>text</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            id="secondary-text"
            value={text}
            onChange={(e) => handleSetText(e.currentTarget.value)}
            placeholder="Enter text"
          />
        </CardContent>
      </Card>
      {WebApp.isVersionAtLeast("9.5") && (
        <Card>
          <CardHeader>
            <CardTitle>iconCustomEmojiId</CardTitle>
            <CardDescription>
              Note: Some clients do not update icon if you already have one
              (e.g. Telegram iOS). Reset current icon using button below and
              then set new icon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<LoadingScreen label="Loading picker" />}>
              <LazyCustomEmojiPicker
                value={iconCustomEmojiId}
                onChange={handleIconCustomEmojiId}
                bypassPremiumCheck
                paginationConfig={{ itemsPerPage: 20 }}
              />
            </Suspense>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              disabled={!iconCustomEmojiId}
              onClick={() => {
                handleIconCustomEmojiId("");
              }}
            >
              Reset icon
            </Button>
          </CardFooter>
        </Card>
      )}
      <DynamicColorCard
        title="color"
        color={color}
        onChange={(color) => handleSetColor(color)}
        onReset={() => handleSetColor(false)}
      />
      <DynamicColorCard
        title="textColor"
        color={textColor}
        onChange={(color) => handleSetTextColor(color)}
        onReset={() => handleSetTextColor(false)}
      />
    </div>
  );
};
