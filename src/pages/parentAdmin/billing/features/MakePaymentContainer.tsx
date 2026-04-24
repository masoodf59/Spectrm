import { Elements } from "@stripe/react-stripe-js";
import MakePaymentModal from "./MakePaymentModal";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  useAddInvoicePaymentMutation,
  useConfirmInvoicePaymentMutation,
} from "@/services";
import { stripePromise } from "@/utils/Stripe";
import { useSearchParams } from "react-router-dom";
import { useToastContext } from "@/components";

export const MakePaymentContainer = ({
  isOpen,
  onClose,
  invoice,
  refetch,
}: any) => {
  const toast = useToastContext();
  const [clientSecret, setClientSecret] = useState("");
  const [addInvoicePayment] = useAddInvoicePaymentMutation();
  const [searchParams, setSearchParams] = useSearchParams();
  const hasConfirmedRef = useRef(false);
  const [confirmInvoicePayment] = useConfirmInvoicePaymentMutation();

  const AddPaymentFuc = async () => {
    await addInvoicePayment({ invoice_id: invoice.id })
      .unwrap()
      .then((res) => setClientSecret(res?.payload?.client_secret));
  };

  useEffect(() => {
    if (invoice) {
      AddPaymentFuc();
    }
  }, [invoice]);

  useEffect(() => {
    const paymentIntent = searchParams.get("payment_intent");
    if (!paymentIntent) {
      return;
    }

    hasConfirmedRef.current = true;

    confirmInvoicePayment({ payment_intent_id: paymentIntent })
      .unwrap()
      .then(() => {
        toast.success("Payment successful");
        refetch();
      })
      .catch(() => {
        toast.error("Payment confirmation failed");
      })
      .finally(() => {
        setSearchParams({});
      });
  }, []);

  if (!clientSecret || !invoice) return null;
  return (
    <Elements
      stripe={stripePromise}
      options={{ clientSecret, appearance: { theme: "stripe" } }}
    >
      <MakePaymentModal isOpen={isOpen} onClose={onClose} invoice={invoice} />
    </Elements>
  );
};
