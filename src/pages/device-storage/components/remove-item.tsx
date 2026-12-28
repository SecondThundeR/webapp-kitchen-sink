import { deviceStorage, StorageMethodCard } from "@/modules/storage";

export const RemoveItem = () => {
  return (
    <StorageMethodCard
      methodName="removeItem"
      variant="key"
      methodHandler={deviceStorage.removeItem}
    />
  );
};
