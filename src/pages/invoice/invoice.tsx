import { DemoLinks } from "@/shared/components/demo-links";
import {
  UnsupportedVersion,
  WebAppVersion,
} from "@/shared/components/web-app-version";
import { useTransparentBodyBackground } from "@/shared/hooks/use-transparent-body-background";
import { WebApp } from "@/shared/telegram/web-app";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { CurrencyInvoice } from "./components/currency-invoice";
import { StarsInvoice } from "./components/stars-invoice";

const InvoicePageComponent = () => {
  // Telegram Desktop adds confetti (bruh), so shadcn's background color interfere with them
  useTransparentBodyBackground(WebApp.platform === "tdesktop");

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">
        Invoice Playground
      </h1>
      <DemoLinks
        source="src/pages/invoice/"
        docs="initializing-mini-apps:~:text=openInvoice"
        serverSource="tgcloud/lib/invoice.js"
      />
      <div className="flex flex-col gap-2">
        <Tabs defaultValue="stars">
          <TabsList variant="line">
            <TabsTrigger value="stars">Stars</TabsTrigger>
            <TabsTrigger value="currency">Currency</TabsTrigger>
          </TabsList>
          <TabsContent value="stars">
            <StarsInvoice />
          </TabsContent>
          <TabsContent value="currency">
            <CurrencyInvoice />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export const InvoicePage = () => (
  <WebAppVersion version="6.1" fallback={<UnsupportedVersion version="6.1" />}>
    <InvoicePageComponent />
  </WebAppVersion>
);
