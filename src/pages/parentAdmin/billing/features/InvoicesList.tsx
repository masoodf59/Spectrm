import React, { useState } from "react";
import { Button } from "@/components";
import { Eye, Download, CreditCard } from "lucide-react";
import { CardIcon, ImportIcon, ReceipetItemIcon } from "@/assets/svgIcons";
import { useGetParentInvoicesListQuery } from "@/services";
import { format } from "date-fns";

interface Invoice {
  id: string;
  invoiceNumber: string;
  status: "pending" | "paid" | "overdue";
  issueDate: string;
  dueDate: string;
  description: string;
  amount: string;
  paymentDate?: string;
  paymentMethod?: string;
}

interface InvoicesListProps {
  onViewInvoice: (invoice: Invoice) => void;
  onPayNow: (invoice: Invoice) => void;
}

const InvoicesList: React.FC<InvoicesListProps> = ({
  onViewInvoice,
  onPayNow,
}) => {
  const [autoPayEnabled, setAutoPayEnabled] = useState(false);
  const { data } = useGetParentInvoicesListQuery();
  const newData = data?.payload?.map((val: any) => {
    const formatedDate = format(new Date(val?.issueDate), "EE dd, yyyy");
    const formatedDueDate = format(new Date(val?.dueDate), "EE dd, yyyy");
    return {
      id: val?.id,
      invoiceNumber: val?.invoiceNumber,
      status: val?.status?.toLowerCase(),
      issueDate: formatedDate,
      dueDate: formatedDueDate,
      description: val?.description,
      number_of_sessions: val?.number_of_sessions,
      rate_per_session: val?.rate_per_session,
      amount: `$${val?.amount}`,
      pdfUrl: val?.pdfUrl,
    };
  });

  const getStatusBadgeStyle = (status: Invoice["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 text-yellow-500 border border-yellow-500";
      case "paid":
        return "bg-green-50 text-green-500 border border-green-500";
      case "overdue":
        return "bg-red-50 text-red-500 border border-red-500";
      default:
        return "bg-gray-50 text-gray-500 border border-gray-500";
    }
  };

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
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-base font-semibold text-content-heading">
          Invoices
        </h2>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={autoPayEnabled}
            onChange={(e) => setAutoPayEnabled(e.target.checked)}
            className="w-4 h-4 text-parent-primary border-gray-300 rounded focus:ring-parent-primary"
          />
          <span className="text-sm text-content-body-light">
            Enable Auto-Pay
          </span>
        </label>
      </div>
      {newData?.length > 0 ? (
        <div className="space-y-3">
          {newData?.map((invoice: any) => (
            <div
              key={invoice?.id}
              className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary"
            >
              <div className="flex items-end justify-between flex-wrap gap-4">
                <div className="flex gap-2">
                  <div className="w-6 h-6 bg-parent-primary-50 text-parent-primary rounded-md flex items-center justify-center">
                    <ReceipetItemIcon width="" height="16" />
                  </div>
                  <div className="flex-1 space-y-3">
                    {/* Invoice Header */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-base font-semibold text-content-heading">
                        {invoice?.invoiceNumber}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeStyle(
                          invoice?.status,
                        )}`}
                      >
                        {invoice?.status.charAt(0).toUpperCase() +
                          invoice?.status.slice(1)}
                      </span>
                    </div>

                    {/* Dates */}
                    <p className="text-sm text-content-body-light">
                      Issue Date: {invoice?.issueDate} • Due Date:{" "}
                      {invoice.dueDate}
                    </p>

                    {/* Payment Info (if paid) */}
                    {invoice?.status === "paid" && invoice?.paymentDate && (
                      <p className="text-sm text-content-body-light">
                        Paid on {invoice?.paymentDate} via{" "}
                        {invoice?.paymentMethod}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-sm text-content-body-light">
                      {invoice?.description} - {invoice?.number_of_sessions}{" "}
                      {"sessions"}
                    </p>

                    {/* Amount */}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-end flex-col justify-between gap-2">
                  <p className="text-lg font-semibold text-content-heading">
                    {invoice.amount}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button
                      variant="ghost"
                      className="border rounded-md border-content-heading text-sm font-dm font-semibold h-9 text-content-heading hover:bg-content-heading/10"
                      leftIcon={<Eye width="16" height="16" />}
                      onClick={() => onViewInvoice(invoice)}
                    >
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      className="border rounded-md border-content-heading text-sm font-dm font-semibold h-9 text-content-heading hover:bg-content-heading/10"
                      leftIcon={<ImportIcon width="16" height="16" />}
                      onClick={() => handleDownload(invoice?.pdfUrl)}
                    >
                      Download
                    </Button>
                    {invoice.status !== "paid" && (
                      <Button
                        className="bg-parent-primary! text-white! rounded-md text-sm font-dm font-semibold h-9"
                        leftIcon={<CardIcon width="16" height="16" />}
                        onClick={() => onPayNow(invoice)}
                      >
                        Pay Now
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center my-5">
          <p className="text-md text-gray-500">Invoices not found</p>
        </div>
      )}
    </div>
  );
};

export default InvoicesList;
