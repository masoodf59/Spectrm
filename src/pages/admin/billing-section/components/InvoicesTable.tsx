import React, { useMemo, useState } from "react";
import { Eye, Send, Download, Search, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import {
  Button,
  DataTable,
  FormInput,
  FormSelect,
  Modal,
  useToastContext,
} from "@/components";
import type { TableColumn } from "@/types";
import InvoiceDetail from "./InvoiceDetail";
import { DownloadIcon } from "@/assets/svgIcons";
import { useDebouncedCallback } from "use-debounce";
import { useSendReminderMutation } from "@/services";

export interface Invoice {
  id: string;
  invoiceId: string;
  learner: string;
  amount: string;
  issued: string;
  dueDate: string;
  sessions: number;
  learnerId?: number;
  funding: string;
  status: "paid" | "pending" | "overdue";
}

interface InvoicesTableProps {
  invoices: Invoice[];
  setSearchValue?: any;
  setStatusValue?: any;
}

const InvoicesTable: React.FC<InvoicesTableProps> = ({
  invoices,
  setSearchValue,
  setStatusValue,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [invoiceId, setInvoiceId] = useState<any>(null);
  const toast = useToastContext();

  const [sendReminder, { isLoading: sendReminderLoading }] =
    useSendReminderMutation();
  const debouncedOnChange = useDebouncedCallback((value) => {
    setSearchValue(value);
  }, 500);
  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    debouncedOnChange(e.target.value);
  };

  const getStatusBadge = (status: Invoice["status"]) => {
    const styles = {
      paid: "bg-green-100 text-green-800",
      pending: "bg-orange-100 text-orange-800",
      overdue: "bg-red-100 text-red-800",
    };

    return (
      <span
        className={cn(
          "px-2.5 py-1 rounded-full text-xs font-semibold",
          styles[status],
        )}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const handleSendReminder = async (id: any) => {
    try {
      const payload = {
        invoice_ids: [id],
      };
      const resp = await sendReminder(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Reminder send successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const handleExportAllInvoices = () => {
    if (!invoices || invoices.length === 0) {
      toast.error("No invoices available to export");
      return;
    }
    const headers = [
      "Invoice ID",
      "Learner",
      "Amount",
      "Issued",
      "Due Date",
      "Sessions",
      "Funding",
      "Status",
    ];

    const rows = invoices?.map((invoice) => [
      invoice.invoiceId,
      invoice.learner,
      invoice.amount,
      invoice.issued,
      invoice.dueDate,
      invoice.sessions,
      invoice.funding,
      invoice.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "invoices.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleExportSingleInvoice = (data: Invoice) => {
    if (!data) {
      toast.error("Invoice data not found");
      return;
    }

    const headers = [
      "Invoice ID",
      "Learner",
      "Amount",
      "Issued",
      "Due Date",
      "Sessions",
      "Funding",
      "Status",
    ];

    const row = [
      data.invoiceId,
      data.learner,
      data.amount,
      data.issued,
      data.dueDate,
      data.sessions,
      data.funding,
      data.status,
    ];

    const csvContent = [headers, row]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${data.invoiceId}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleViewDetail = async (data: any) => {
    setInvoiceId(data);
    setOpen(true);
  };

  const StatusOptions = [
    { label: "Pending", value: "PENDING" },
    { label: "Overdue", value: "DUE" },
    { label: "Paid", value: "PAID" },
  ];

  const columns: TableColumn<Invoice>[] = [
    {
      name: "Invoice ID",
      selector: (row: Invoice) => row.invoiceId,
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "Learner",
      selector: (row: Invoice) => row.learner,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Amount",
      selector: (row: Invoice) => row.amount,
      sortable: true,
      minWidth: "120px",
      cell: (row: Invoice) => (
        <span className="font-semibold text-gray-900">{row.amount}</span>
      ),
    },
    {
      name: "Issued",
      selector: (row: Invoice) => row.issued,
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "Due Date",
      selector: (row: Invoice) => row.dueDate,
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "Sessions",
      selector: (row: Invoice) => row.sessions,
      sortable: true,
      minWidth: "100px",
    },
    {
      name: "Funding",
      selector: (row: Invoice) => row.funding,
      sortable: true,
      minWidth: "180px",
    },
    {
      name: "Status",
      selector: (row: Invoice) => row.status,
      sortable: true,
      minWidth: "120px",
      cell: (row: Invoice) => getStatusBadge(row.status),
    },
    {
      name: "Actions",
      selector: (row: Invoice) => "",
      cell: (row: Invoice) => (
        <div className="flex items-center gap-2">
          <button
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
            aria-label="View invoice"
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetail(row);
            }}
          >
            <Eye className="w-4 h-4 text-[#1C1C1C]" />
          </button>
          <button
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
            aria-label="Send invoice"
            onClick={(e) => {
              e.stopPropagation();
              handleSendReminder(row?.id);
            }}
          >
            <Send className="w-4 h-4 text-[#1C1C1C]" />
          </button>
          <button
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
            aria-label="Download invoice"
            onClick={() => handleExportSingleInvoice(row)}
          >
            <DownloadIcon className="w-4 h-4 text-gray-600" fill="#1C1C1C" />
          </button>
        </div>
      ),
      minWidth: "120px",
    },
  ];

  return (
    <div className="bg-white rounded-[16px] border border-gray-200">
      <div className="p-4 sm:p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-semibold text-gray-900">Invoices</h2>
          {invoices?.length > 0 && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<DownloadIcon className="w-5 h-5" />}
              className="!bg-[#00A4FF] rounded-lg font-medium font-dm"
              onClick={handleExportAllInvoices}
            >
              Export Data
            </Button>
          )}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-5 mt-4">
          <div className="flex-1">
            <FormInput
              name=""
              placeholder="Search Invoices"
              value={searchTerm}
              onChange={(e: any) => handleSearch(e)}
              leftIcon={<Search size={20} className="text-gray-400" />}
              showFieldBgColor={true}
            />
          </div>
          <div className="sm:w-48">
            <FormSelect
              name="statusFilter"
              value={statusFilter}
              options={StatusOptions}
              placeholder="Select status"
              onChange={(e: any) => {
                setStatusValue(e.target.value);
                setStatusFilter(e.target.value);
              }}
            />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className=" sm:p-6">
        <DataTable<Invoice>
          columns={columns}
          data={invoices}
          pagination={true}
          paginationPerPage={10}
          className="border-0 shadow-none"
        />
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Invoice Details"
        size="lg"
        description={`Inv-${invoiceId?.id}-${invoiceId?.learner}`}
        children={<InvoiceDetail invoiceId={invoiceId?.id} />}
      />
    </div>
  );
};

export default InvoicesTable;
