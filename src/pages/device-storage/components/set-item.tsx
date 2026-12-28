import { deviceStorage, StorageMethodCard } from "@/modules/storage";

export const SetItem = () => {
  return (
    <StorageMethodCard
      methodName="setItem"
      variant="key-value"
      methodHandler={deviceStorage.setItem}
    />
  );
};
