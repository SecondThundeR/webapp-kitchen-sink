import type { Eruda } from "eruda";
import { useState } from "react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const ErudaSwitch = () => {
  const [eruda, setEruda] = useState<Eruda | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckedChange = async (checked: boolean) => {
    if (!checked) {
      eruda?.destroy();
      setEruda(null);
      return;
    }

    setIsLoading(true);
    try {
      const { default: instance } = await import("eruda");
      instance.init();
      setEruda(instance);
    } catch (error) {
      toast.error(`Could not enable Eruda: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="mt-auto pt-4">
      <div className="flex items-center gap-2">
        <Switch
          id="eruda-switch"
          checked={eruda !== null}
          disabled={isLoading}
          onCheckedChange={handleCheckedChange}
        />
        <Label htmlFor="eruda-switch">Eruda console</Label>
        {isLoading ? (
          <span role="status" className="text-sm text-muted-foreground">
            Loading…
          </span>
        ) : null}
      </div>
    </footer>
  );
};
