import React from "react";
import { Modal, Button } from "@/components";
import { ImportIcon } from "@/assets/svgIcons";

interface Invoice {
  id: string;
  invoiceNumber: string;
  status: "pending" | "paid" | "overdue";
  issueDate: string;
  dueDate: string;
  amount: string;
  number_of_sessions: number;
  description?: string;
  rate_per_session: string;
  total_session: number;
  child_name: string;
  pdfUrl?: string;
}

interface InvoiceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice | null;
}

const InvoiceDetailsModal: React.FC<InvoiceDetailsModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  if (!invoice) return null;

  const getStatusBadgeStyle = (status: Invoice["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "paid":
        return "bg-green-100 text-green-700";
      case "overdue":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };
  const services = [
    {
      description: invoice?.description ?? "",
      sessions: Number(invoice?.number_of_sessions ?? 0),
      rate: Number(invoice?.rate_per_session ?? 0),
      total:
        Number(invoice?.number_of_sessions ?? 0) *
        Number(invoice?.rate_per_session ?? 0),
    },
  ];

  const handleDownload = (pdfUrl: string) => {
    if (!pdfUrl) return;

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const footer = (
    <div className="flex justify-end items-center gap-2">
      <Button
        variant="ghost"
        onClick={onClose}
        className="text-red-600 font-dm"
      >
        Cancel
      </Button>
      <Button
        className="bg-parent-primary! text-white! rounded-md text-sm font-semibold font-dm"
        leftIcon={<ImportIcon width="16" height="16" />}
        onClick={() => handleDownload(invoice?.pdfUrl)}
      >
        Download PDF
      </Button>
    </div>
  );

  return (
    <Modal
      title="Invoice Details"
      description={invoice.invoiceNumber}
      isOpen={isOpen}
      onClose={onClose}
      footer={footer}
      size="lg"
    >
      <div className="space-y-6">
        {/* Invoice Summary */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Issue Date</p>
              <p className="text-sm font-semibold text-content-heading">
                {invoice.issueDate}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Due Date</p>
              <p className="text-sm font-semibold text-content-heading">
                {invoice.dueDate}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Status</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeStyle(
                  invoice.status,
                )}`}
              >
                {invoice.status.charAt(0).toUpperCase() +
                  invoice.status.slice(1)}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Amount</p>
              <p className="text-sm font-semibold text-content-heading">
                {invoice.amount}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-content-heading mb-4">
            Services
          </h3>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                    Sessions
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                    Rate
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, index) => (
                  <tr key={index} className="border-t border-gray-200">
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {service.description}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {service.sessions}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {service.rate}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">
                      {service.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-4 border-t border-gray-200 flex justify-end">
              <div className="text-right">
                <p className="text-sm font-semibold text-content-heading mb-1">
                  Total Amount
                </p>
                <p className="text-2xl font-semibold text-parent-primary">
                  {invoice.amount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default InvoiceDetailsModal;
