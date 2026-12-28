import { cloudStorage, StorageMethodCard } from "@/modules/storage";

export const GetItem = () => {
  return (
    <StorageMethodCard
      methodName="getItem"
      variant="key"
      methodHandler={cloudStorage.getItem}
      renderResult={(value) => value && <p>Value: {value}</p>}
    />
  );
};
