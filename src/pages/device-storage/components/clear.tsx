import { deviceStorage, StorageMethodCard } from "@/modules/storage";

export const Clear = () => {
  return (
    <StorageMethodCard methodName="clear" methodHandler={deviceStorage.clear} />
  );
};
