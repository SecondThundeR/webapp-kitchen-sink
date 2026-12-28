import { StorageMethodCard, secureStorage } from "@/modules/storage";

export const SetItem = () => {
  return (
    <StorageMethodCard
      methodName="setItem"
      variant="key-value"
      methodHandler={secureStorage.setItem}
    />
  );
};
