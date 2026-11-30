import { DemoLinks } from "@/components/demo-links";
import {
  UnsupportedVersion,
  WebAppVersion,
} from "@/components/web-app-version";
import { Clear } from "./components/clear";
import { GetItem } from "./components/get-item";
import { RemoveItem } from "./components/remove-item";
import { SetItem } from "./components/set-item";

const DeviceStorageComponent = () => {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">
        Device Storage Playground
      </h1>
      <DemoLinks
        source="apps/web/src/pages/device-storage/"
        docs="devicestorage"
      />
      <div className="flex flex-col gap-4">
        <SetItem />
        <GetItem />
        <RemoveItem />
        <Clear />
      </div>
    </div>
  );
};

export const DeviceStorage = () => (
  <WebAppVersion version="9.0" fallback={<UnsupportedVersion version="9.0" />}>
    <DeviceStorageComponent />
  </WebAppVersion>
);
