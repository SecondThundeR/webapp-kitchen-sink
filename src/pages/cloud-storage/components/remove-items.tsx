import {
  ExecuteMethodCard,
  useExecuteMethod,
} from "@/modules/method-execution";
import { cloudStorage } from "@/modules/storage";
import { keysSchema } from "../schemas";

export const RemoveItems = () => {
  const { form, lastInvokedAt } = useExecuteMethod({
    methodName: "removeItems",
    schema: keysSchema,
    defaultValues: { keys: "" },
    onExecute: ({ keys }) => cloudStorage.removeItems(keys),
    resetOnSuccess: true,
  });

  return (
    <ExecuteMethodCard
      methodName="removeItems"
      form={form}
      lastInvokedAt={lastInvokedAt}
    >
      <form.AppField name="keys">
        {(field) => (
          <field.TextField placeholder="Enter keys separated by comma" />
        )}
      </form.AppField>
    </ExecuteMethodCard>
  );
};
