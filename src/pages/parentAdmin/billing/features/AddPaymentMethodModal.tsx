import React, { useState } from "react";
import { Modal, Button, FormInput, FormSelect } from "@/components";
import { CardIcon } from "@/assets/svgIcons";
import { SelectOption } from "@/types";

interface AddPaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (method: {
    type: "card" | "bank";
    name: string;
    lastDigits: string;
    expiryDate?: string;
  }) => void;
}

const AddPaymentMethodModal: React.FC<AddPaymentMethodModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [paymentType, setPaymentType] = useState<string>("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");

  const paymentTypeOptions: SelectOption[] = [
    { value: "card", label: "Credit/Debit Card" },
    { value: "bank", label: "Bank Account" },
  ];

  const handleSubmit = () => {
    if (paymentType === "card") {
      if (!cardNumber || !cardholderName || !expiryDate || !cvv) {
        return;
      }
      const lastDigits = cardNumber.slice(-4);
      const cardName = cardNumber.startsWith("4")
        ? "Visa"
        : cardNumber.startsWith("5")
          ? "Mastercard"
          : cardNumber.startsWith("3")
            ? "American Express"
            : "Card";
      onAdd({
        type: "card",
        name: cardName,
        lastDigits,
        expiryDate,
      });
    } else if (paymentType === "bank") {
      if (!bankName || !accountNumber || !routingNumber) {
        return;
      }
      const lastDigits = accountNumber.slice(-4);
      onAdd({
        type: "bank",
        name: bankName,
        lastDigits,
      });
    }
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setPaymentType("");
    setCardNumber("");
    setCardholderName("");
    setExpiryDate("");
    setCvv("");
    setBankName("");
    setAccountNumber("");
    setRoutingNumber("");
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const isFormValid = () => {
    if (paymentType === "card") {
      return (
        cardNumber.length >= 16 &&
        cardholderName.trim() !== "" &&
        expiryDate.trim() !== "" &&
        cvv.length >= 3
      );
    } else if (paymentType === "bank") {
      return (
        bankName.trim() !== "" &&
        accountNumber.length >= 4 &&
        routingNumber.length >= 9
      );
    }
    return false;
  };

  const footer = (
    <div className="flex justify-end items-center gap-2">
      <Button variant="ghost" onClick={handleClose} className="text-red-600">
        Cancel
      </Button>
      <Button
        className="bg-parent-primary! text-white! rounded-md text-sm font-semibold h-9"
        leftIcon={<CardIcon width="16" height="16" />}
        onClick={handleSubmit}
        disabled={!isFormValid()}
      >
        Add Payment Method
      </Button>
    </div>
  );

  return (
    <Modal
      title="Add Payment Method"
      description="Add a new payment method to your account"
      isOpen={isOpen}
      onClose={handleClose}
      footer={footer}
      size="md"
    >
      <div className="space-y-4">
        <FormSelect
          label="Payment Type"
          name="paymentType"
          value={paymentType}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPaymentType(e.target.value)}
          options={paymentTypeOptions}
          placeholder="Select payment type"
        />

        {paymentType === "card" && (
          <>
            <FormInput
              label="Card Number"
              name="cardNumber"
              value={cardNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 16);
                setCardNumber(value);
              }}
              placeholder="1234 5678 9012 3456"
            />
            <FormInput
              label="Cardholder Name"
              name="cardholderName"
              value={cardholderName}
              onChange={(e) => setCardholderName(e.target.value)}
              placeholder="John Doe"
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Expiry Date"
                name="expiryDate"
                value={expiryDate}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, "");
                  if (value.length >= 2) {
                    value = value.slice(0, 2) + "/" + value.slice(2, 4);
                  }
                  setExpiryDate(value);
                }}
                placeholder="MM/YY"
                maxLength={5}
              />
              <FormInput
                label="CVV"
                name="cvv"
                type="password"
                value={cvv}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 4);
                  setCvv(value);
                }}
                placeholder="123"
                maxLength={4}
              />
            </div>
          </>
        )}

        {paymentType === "bank" && (
          <>
            <FormInput
              label="Bank Name"
              name="bankName"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="Chase Bank"
            />
            <FormInput
              label="Account Number"
              name="accountNumber"
              type="password"
              value={accountNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setAccountNumber(value);
              }}
              placeholder="Enter account number"
            />
            <FormInput
              label="Routing Number"
              name="routingNumber"
              value={routingNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 9);
                setRoutingNumber(value);
              }}
              placeholder="Enter routing number"
            />
          </>
        )}
      </div>
    </Modal>
  );
};

export default AddPaymentMethodModal;

