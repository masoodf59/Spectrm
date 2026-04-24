import React, { useState } from "react";
import { Button, useConfirmDialog } from "@/components";
import {
  CreditCard,
  Building2,
  Trash2,
  Star,
  Plus,
  HouseIcon,
} from "lucide-react";
import { CardIcon } from "@/assets/svgIcons";
import AddPaymentMethodModal from "./AddPaymentMethodModal";

interface PaymentMethod {
  id: string;
  type: "card" | "bank";
  name: string;
  lastDigits: string;
  isDefault: boolean;
  expiryDate?: string;
}

const PaymentMethods: React.FC = () => {
  const { confirm } = useConfirmDialog();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "card",
      name: "Visa",
      lastDigits: "4242",
      isDefault: true,
      expiryDate: "12/2026",
    },
    {
      id: "2",
      type: "bank",
      name: "Chase Bank",
      lastDigits: "6789",
      isDefault: false,
    },
  ]);

  const handleSetAsDefault = (id: string) => {
    setPaymentMethods((prev) =>
      prev.map((method) => ({
        ...method,
        isDefault: method.id === id,
      })),
    );
  };

  const handleDelete = async (id: string) => {
    const method = paymentMethods.find((m) => m.id === id);
    const confirmed = await confirm({
      title: "Delete Payment Method",
      message: `Are you sure you want to delete ${method?.name} •••• ${method?.lastDigits}? This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
      variant: "danger",
    });

    if (confirmed) {
      setPaymentMethods((prev) => prev.filter((method) => method.id !== id));
    }
  };

  const handleAddPaymentMethod = () => {
    setIsAddModalOpen(true);
  };

  const handleAddMethod = (methodData: {
    type: "card" | "bank";
    name: string;
    lastDigits: string;
    expiryDate?: string;
  }) => {
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      ...methodData,
      isDefault: paymentMethods.length === 0,
    };
    setPaymentMethods((prev) => [...prev, newMethod]);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-semibold text-content-heading">
            Payment Methods
          </h2>
          <p className="text-sm text-content-body-light mt-1">
            Manage your payment methods securely
          </p>
        </div>
        <Button
          className="bg-parent-primary! text-white! rounded-md font-dm text-sm font-semibold"
          leftIcon={Plus}
          onClick={handleAddPaymentMethod}
        >
          Add Payment Method
        </Button>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-3">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-4 flex-1">
                {/* Icon */}
                <div className="w-6 h-6 rounded-md bg-icon-primary text-parent-primary flex items-center justify-center shrink-0">
                  {method.type === "card" ? (
                    <CardIcon width="16" height="16" color="#9820a7" />
                  ) : (
                    <HouseIcon width="16" height="16" color="#9820a7" />
                  )}
                </div>

                {/* Payment Method Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base font-semibold text-content-heading">
                      {method.name} •••• {method.lastDigits}
                    </span>
                    {method.isDefault && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-icon-quaternary border border-blue-500 text-blue-500">
                        Default
                      </span>
                    )}
                  </div>
                  {method.expiryDate && (
                    <p className="text-sm text-content-body-light">
                      Expires {method.expiryDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {!method.isDefault && (
                  <Button
                    variant="ghost"
                    className="text-content-heading border font-dm border-content-heading rounded-md text-sm font-semibold h-9  hover:bg-content-heading/10"
                    leftIcon={Star}
                    onClick={() => handleSetAsDefault(method.id)}
                  >
                    Set as Default
                  </Button>
                )}
                <button
                  onClick={() => handleDelete(method.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  aria-label="Delete payment method"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddPaymentMethodModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddMethod}
      />
    </div>
  );
};

export default PaymentMethods;
