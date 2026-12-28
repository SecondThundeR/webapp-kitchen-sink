import { StorageMethodCard, secureStorage } from "@/modules/storage";

export const RemoveItem = () => {
  return (
    <StorageMethodCard
      methodName="removeItem"
      variant="key"
      methodHandler={secureStorage.removeItem}
    />
  );
};
