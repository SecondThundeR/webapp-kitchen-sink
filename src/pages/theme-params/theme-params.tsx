import { ColorCard } from "@/shared/components/color-card";
import { DemoLinks } from "@/shared/components/demo-links";
import { DynamicColorCard } from "@/shared/components/dynamic-color-card";
import { useTransparentBodyBackground } from "@/shared/hooks/use-transparent-body-background";
import { isVersionAtLeastFilter } from "@/shared/telegram/web-app-version";
import {
  CUSTOMIZABLE_THEME_FIELDS,
  NON_CUSTOMIZABLE_THEME_FIELDS,
} from "./constants";
import { changeColorsTheme, resetColorsTheme } from "./helpers";
import { useBottomButton, useThemeParams } from "./hooks";

export const ThemeParamsPage = () => {
  const themeParams = useThemeParams();

  useBottomButton();
  useTransparentBodyBackground();

  const filteredCustomizableThemeFields = CUSTOMIZABLE_THEME_FIELDS.filter(
    isVersionAtLeastFilter,
  );

  const filteredNonCustomizableThemeFields =
    NON_CUSTOMIZABLE_THEME_FIELDS.filter(isVersionAtLeastFilter);

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">
        Theme Params Playground
      </h1>
      <DemoLinks source="src/pages/theme-params/" docs="themeparams" />
      <h2 className="text-xl">Customizable colors</h2>
      <p>
        Due to limitations of Telegram Mini Apps API, custom colors aren't
        present in themeParams or in CSS vars, so there is no live preview of
        color
      </p>
      <div className="flex flex-col gap-2">
        {filteredCustomizableThemeFields.map(({ theme }) => (
          <DynamicColorCard
            key={theme}
            title={theme}
            color={themeParams[theme]}
            onChange={(color) => changeColorsTheme(theme, color)}
            onReset={() => resetColorsTheme(theme)}
          />
        ))}
      </div>
      <h2 className="text-xl">Non customizable colors</h2>
      <div className="flex flex-col gap-2">
        {filteredNonCustomizableThemeFields.map(({ theme }) => (
          <ColorCard key={theme} title={theme} color={themeParams[theme]} />
        ))}
      </div>
    </div>
  );
};
