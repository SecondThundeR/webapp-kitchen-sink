import { WebAppVersion } from "@/shared/components/web-app-version";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { Field } from "@/shared/ui/field";
import { Label } from "@/shared/ui/label";
import { useSettingsButton } from "../hooks";

const SettingsButtonComponent = () => {
  const { isVisible, handleIsVisible } = useSettingsButton();

  return (
    <Card>
      <CardHeader>
        <CardTitle>isVisible</CardTitle>
      </CardHeader>
      <CardContent>
        <Field orientation="horizontal">
          <Checkbox
            id="settings-is-visible"
            name="settings-is-visible"
            checked={isVisible}
            onCheckedChange={(checked) => {
              handleIsVisible(checked);
            }}
          />
          <Label htmlFor="settings-is-visible">
            {isVisible ? "Hide" : "Show"}
          </Label>
        </Field>
      </CardContent>
    </Card>
  );
};

export const SettingsButton = () => (
  <WebAppVersion version="7.0">
    <SettingsButtonComponent />
  </WebAppVersion>
);
