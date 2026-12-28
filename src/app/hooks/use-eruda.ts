import type { Eruda } from "eruda";
import { useState } from "react";
import { toast } from "sonner";

export const useEruda = () => {
  const [eruda, setEruda] = useState<Eruda | "loading" | null>(null);

  const toggle = async () => {
    if (eruda === "loading") return;
    if (eruda) {
      eruda.destroy();
      setEruda(null);
      return;
    }

    setEruda("loading");
    try {
      const { default: instance } = await import("eruda");
      instance.init();
      setEruda(instance);
    } catch (error) {
      setEruda(null);
      toast.error(`Could not enable Eruda: ${error}`);
    }
  };

  return { enabled: eruda !== null, loading: eruda === "loading", toggle };
};
