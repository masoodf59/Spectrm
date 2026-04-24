import React, { useEffect, useRef, useState } from "react";
import { Modal, Button, useToastContext } from "@/components";
import { CheckCircleIcon } from "lucide-react";
import { CardIcon } from "@/assets/svgIcons";
import {
  useStripe,
  useElements,
  PaymentElement,
} from "@stripe/react-stripe-js";

interface Invoice {
  id: string;
  invoiceNumber: string;
  dueDate: string;
  amount: string;
  child_name?: string;
  rate_per_session?: number;
  total_session?: number;
}

interface MakePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
}

const MakePaymentModal: React.FC<MakePaymentModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const toast = useToastContext();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!stripe || !elements) {
      toast.error("Stripe is not ready");
      return;
    }

    setLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "https://api.spectrmaba.com/parent/billing",
      },
    });

    if (error) {
      toast.error(error.message || "Payment failed");
      setLoading(false);
      return;
    }

    onClose();
  };

  return (
    <Modal
      title="Make Payment"
      description={`Pay invoice ${invoice.invoiceNumber}`}
      isOpen={isOpen}
      onClose={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-red-600 font-medium font-dm"
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            onClick={handlePayment}
            disabled={loading || !stripe}
            leftIcon={<CardIcon width="16" height="16" />}
            className="bg-parent-primary! rounded-lg font-medium font-dm"
          >
            {loading ? "Processing..." : `Pay ${invoice.amount}`}
          </Button>
        </div>
      }
      size="md"
    >
      <div className="space-y-6 h-[70vh] overflow-y-scroll scrollbar-hide">
        <div className="bg-gray-50 rounded-xl p-4">
          <Row label="Child Name" value={invoice.child_name} />
          <Row label="Total Sessions" value={invoice.total_session} />
          <Row
            label="Rate Per Session"
            value={`$${invoice.rate_per_session}`}
          />
          <Row label="Due Date" value={invoice.dueDate} />

          <div className="flex justify-between mt-4">
            <span className="text-sm text-gray-600">Invoice Amount</span>
            <span className="text-xl font-semibold text-parent-primary">
              {invoice.amount}
            </span>
          </div>
        </div>

        <PaymentElement />
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex gap-3">
          <CheckCircleIcon size={18} className="text-green-500" />
          <p className="text-sm text-gray-700">
            Your payment is securely processed by Stripe.
          </p>
        </div>
      </div>
    </Modal>
  );
};

const Row = ({ label, value }: { label: string; value?: any }) => (
  <div className="flex justify-between mb-2">
    <span className="text-sm text-gray-600">{label}:</span>
    <span className="text-sm text-gray-700">{value || "-"}</span>
  </div>
);

export default MakePaymentModal;
