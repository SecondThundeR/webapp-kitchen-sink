import { z } from "zod";
import {
  ExecuteMethodCard,
  useExecuteMethod,
} from "@/modules/method-execution";
import { DemoLinksContext } from "@/shared/components/demo-links";
import { WebApp } from "@/shared/telegram/web-app";

const demoLinks = {
  docs: "initializing-mini-apps:~:text=sendData",
  source: "src/app/send-data.tsx",
  serverSource: "tgcloud/handlers/message.js",
};

const MAX_DATA_BYTES = 4096;
const encoder = new TextEncoder();
const byteLength = (data: string) => encoder.encode(data).byteLength;

const schema = z.object({
  data: z
    .string()
    .min(1, "Data is required")
    .refine(
      (value) => byteLength(value) <= MAX_DATA_BYTES,
      `Data must be at most ${MAX_DATA_BYTES} bytes`,
    ),
});

export const SendData = () => {
  const { form } = useExecuteMethod({
    methodName: "sendData",
    schema,
    defaultValues: { data: "" },
    onExecute: ({ data }) => WebApp.sendData(data),
  });

  return (
    <DemoLinksContext.Provider value={demoLinks}>
      <ExecuteMethodCard methodName="sendData" form={form}>
        <form.AppField name="data">
          {(field) => (
            <field.TextField
              placeholder="Enter data"
              description={`${byteLength(field.state.value)} / ${MAX_DATA_BYTES} bytes`}
            />
          )}
        </form.AppField>
      </ExecuteMethodCard>
    </DemoLinksContext.Provider>
  );
};
