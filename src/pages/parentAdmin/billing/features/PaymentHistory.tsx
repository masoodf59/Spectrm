import React, { useMemo } from "react";
import { Button } from "@/components";
import { FileText, Download } from "lucide-react";
import { ImportIcon, ReceipetItemIcon } from "@/assets/svgIcons";
import { useGetParentPayementHistoryQuery } from "@/services";
import { formatInTimeZone } from "date-fns-tz";

interface Payment {
  id: string;
  invoiceNumber: string;
  paymentDate: string;
  paymentMethod: string;
  lastDigits: string;
  amount: string;
  iconColor: "purple" | "blue";
}

const PaymentHistory: React.FC = () => {
  const { data } = useGetParentPayementHistoryQuery();

  const payments = useMemo(
    () =>
      data?.payload?.map((val: any) => ({
        id: val?.id,
        invoiceNumber: val?.invoiceNumber,
        paymentDate: val?.date || "",
        paymentMethod: val?.method,
        amount: val?.amount,
        iconColor: "purple",
        pdfUrl: val?.pdfUrl,
      })) ?? [],
    [data?.payload],
  );

  // const payments: Payment[] = [
  //   {
  //     id: "1",
  //     invoiceNumber: "INV-2025-002",
  //     paymentDate: "Oct 12, 2025",
  //     paymentMethod: "Visa",
  //     lastDigits: "4242",
  //     amount: "$1500.00",
  //     iconColor: "purple",
  //   },
  //   {
  //     id: "2",
  //     invoiceNumber: "INV-2025-003",
  //     paymentDate: "Sep 10, 2025",
  //     paymentMethod: "Visa",
  //     lastDigits: "4242",
  //     amount: "$1125.00",
  //     iconColor: "purple",
  //   },
  //   {
  //     id: "3",
  //     invoiceNumber: "INV-2025-004",
  //     paymentDate: "Aug 14, 2025",
  //     paymentMethod: "Bank",
  //     lastDigits: "6789",
  //     amount: "$1000.00",
  //     iconColor: "blue",
  //   },
  // ];

  const handleDownload = (pdfUrl: string) => {
    if (!pdfUrl) return;

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-content-heading">
          Payment History
        </h2>
        <p className="text-sm text-content-body-light mt-1">
          View all past payments and download receipts
        </p>
      </div>
      {payments?.length > 0 ? (
        <div className="space-y-4">
          {payments?.map((payment: any, index: number) => (
            <div
              key={payment.id}
              className="flex items-center justify-between py-4 border-b border-border-primary box_shadow_primary"
            >
              <div className="flex gap-3 flex-1">
                {/* Invoice Icon */}
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                    payment.iconColor === "purple"
                      ? "bg-parent-primary-50 text-parent-primary"
                      : "bg-blue-50 text-blue-500"
                  }`}
                >
                  <ReceipetItemIcon width="16" height="16" />
                </div>

                {/* Payment Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-semibold text-content-heading">
                      {payment.invoiceNumber}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-500 border border-green-500">
                      Paid
                    </span>
                  </div>
                  <p className="text-sm text-content-body-light">
                    {formatInTimeZone(
                      payment?.paymentDate,
                      "UTC",
                      "EEE MM, yyyy",
                    )}{" "}
                    • {payment.paymentMethod}
                  </p>
                </div>
              </div>

              {/* Amount and Receipt Button */}
              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  <p className="text-xl font-semibold text-content-heading">
                    ${payment.amount}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  className="text-content-heading border border-content-heading rounded-md font-dm text-sm font-semibold h-9"
                  leftIcon={<ImportIcon width="16" height="16" />}
                  onClick={() => handleDownload(payment?.pdfUrl)}
                >
                  Receipt
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-md text-gray-500">Payment history not found</p>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
