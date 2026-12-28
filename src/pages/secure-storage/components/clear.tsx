import { StorageMethodCard, secureStorage } from "@/modules/storage";

export const Clear = () => {
  return (
    <StorageMethodCard methodName="clear" methodHandler={secureStorage.clear} />
  );
};
