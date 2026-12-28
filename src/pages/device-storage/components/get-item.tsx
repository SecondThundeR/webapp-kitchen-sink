import { deviceStorage, StorageMethodCard } from "@/modules/storage";

export const GetItem = () => {
  return (
    <StorageMethodCard
      methodName="getItem"
      variant="key"
      methodHandler={deviceStorage.getItem}
      renderResult={(value) => value && <p>Value: {value}</p>}
    />
  );
};
