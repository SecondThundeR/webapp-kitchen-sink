import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { WebApp } from "@/shared/telegram/web-app";
import { createInvoiceLink, createStarsInvoiceLink } from "./api";
import { regularInvoicePayload } from "./regular-invoice-payload";
import type { InvoiceSchema, StarsInvoiceSchema } from "./schemas";

type HandlePaymentData = InvoiceSchema | StarsInvoiceSchema;

const SUBSCRIPTION_30_DAYS_IN_SECONDS = 2592000;

export const useInvoice = () => {
  const [isInvoicePending, setIsInvoicePending] = useState(false);
  const { mutateAsync: mutateInvoiceAsync } = useMutation({
    mutationFn: createInvoiceLink,
  });
  const { mutateAsync: mutateStarsInvoiceAsync } = useMutation({
    mutationFn: createStarsInvoiceLink,
  });

  const handlePayment = async (data: HandlePaymentData) => {
    try {
      let url: string;

      if ("currency" in data) {
        const result = await mutateInvoiceAsync(regularInvoicePayload(data));
        url = result.url;
      } else {
        const { is_subscription_enabled, ...invoiceData } = data;
        const result = await mutateStarsInvoiceAsync({
          ...invoiceData,
          subscription_period: is_subscription_enabled
            ? SUBSCRIPTION_30_DAYS_IN_SECONDS
            : undefined,
        });
        url = result.url;
      }

      setIsInvoicePending(true);

      WebApp.openInvoice(url, (status) => {
        switch (status) {
          case "paid":
            toast.success("Invoice was successfully paid");
            break;
          case "cancelled":
            toast.warning("Payment was cancelled");
            break;
          case "pending":
            toast.info("Payment is still processing");
            break;
          case "failed":
            toast.error("Failed to pay for invoice");
            break;
        }
        setIsInvoicePending(false);
      });
    } catch (e) {
      toast.error(String(e));
      setIsInvoicePending(false);
    }
  };

  // The mutations' own pending state is not exposed: the forms await this
  // handler inside onSubmit, so TanStack Form's isSubmitting already covers it
  return {
    handlePayment,
    isInvoicePending,
  };
};
