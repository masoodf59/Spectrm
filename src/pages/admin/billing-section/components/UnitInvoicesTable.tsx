import React, { useState } from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import {
  Button,
  DataTable,
  FormInput,
  Modal,
  useToastContext,
} from "@/components";
import type { TableColumn } from "@/types";
import InvoiceDetail from "./InvoiceDetail";
import { DownloadIcon } from "@/assets/svgIcons";
import { useDebouncedCallback } from "use-debounce";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";

export interface Invoice {
  id: string;
  invoiceId: string;
  learner: string;
  therapist: string;
  totalAmount: string;
  start_date: string;
  end_date: string;
  units: number;
  unitPrice: number;
  status: "paid" | "pending" | "overdue";
}

interface InvoicesTableProps {
  invoices: Invoice[];
  setSearchValue?: any;
  setFromDateValue?: any;
  setToDateValue?: any;
}

const UnitInvoicesTable: React.FC<InvoicesTableProps> = ({
  invoices,
  setSearchValue,
  setFromDateValue,
  setToDateValue,
}) => {
  const navigate = useNavigate();
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState(getTodayDate());
  const [toDate, setToDate] = useState(getTomorrowDate());
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [invoiceId, setInvoiceId] = useState<any>(null);
  const toast = useToastContext();

  const debouncedOnChange = useDebouncedCallback((value) => {
    setSearchValue(value);
  }, 500);
  const debouncedToDateChange = useDebouncedCallback((value) => {
    setToDate(value);
  }, 500);
  const debouncedFromDateChange = useDebouncedCallback((value) => {
    setFromDate(value);
  }, 500);
  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    debouncedOnChange(e.target.value);
  };
  const handleFromDate = (e: any) => {
    setFromDateValue(e.target.value);
    debouncedFromDateChange(e.target.value);
  };
  const handleToDate = (e: any) => {
    setToDateValue(e.target.value);
    debouncedToDateChange(e.target.value);
  };

  const handleExportAllInvoices = () => {
    if (!invoices || invoices.length === 0) {
      toast.error("No invoices available to export");
      return;
    }

    const doc = new jsPDF();

    const tableColumn = [
      "Invoice ID",
      "Learner",
      "Therapist",
      "Total Units",
      "Unit Price",
      "Amount",
      "Status",
      "Start Date",
      "End Date",
    ];

    const tableRows = invoices.map((invoice: any) => [
      invoice.invoiceId,
      invoice.learner,
      invoice.therapist,
      invoice.units,
      invoice.unitPrice,
      invoice.totalAmount,
      invoice.status,
      invoice.start_date,
      invoice.end_date,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save("Invoices.pdf");
  };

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
      name: "Therapist",
      selector: (row: Invoice) => row.therapist,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Total Units",
      selector: (row: Invoice) => row.units,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Unit Price",
      selector: (row: Invoice) => row.unitPrice,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Amount",
      selector: (row: Invoice) => row.totalAmount,
      sortable: true,
      minWidth: "120px",
      cell: (row: Invoice) => (
        <span className="font-semibold text-gray-900">{row.totalAmount}</span>
      ),
    },
    {
      name: "Status",
      selector: (row: Invoice) => row.status,
      sortable: true,
      minWidth: "120px",
      cell: (row: Invoice) => (
        <div>
          <p
            className={`px-3 pt-.5 pb-1 text-sm rounded-full ${row?.status === "pending" ? "bg-orange-100 text-orange-800" : row?.status === "paid" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
          >
            {row?.status}
          </p>
        </div>
      ),
    },
    {
      name: "start Date",
      selector: (row: Invoice) => row.start_date,
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "End Date",
      selector: (row: Invoice) => row.end_date,
      sortable: true,
      minWidth: "120px",
    },
  ];

  return (
    <div className="bg-white rounded-[16px] border border-gray-200 mt-5">
      <div className="p-4 sm:p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <ArrowLeft
              size={23}
              onClick={() => navigate(-1)}
              className="cursor-pointer"
            />
            <p className="text-xl font-semibold text-[#1F1F1F]">
              Unit Invoices
            </p>
          </div>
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
        <div className="flex flex-col sm:flex-row gap-5 ">
          <div className="flex-1">
            <FormInput
              name=""
              placeholder="Date"
              type="date"
              label="From"
              value={fromDate}
              onChange={(e: any) => handleFromDate(e)}
              leftIcon={<CalendarDays size={20} className="text-gray-400" />}
              showFieldBgColor={true}
            />
          </div>
          <div className="flex-1">
            <FormInput
              name=""
              placeholder="Date"
              label="To"
              type="date"
              value={toDate}
              onChange={(e: any) => handleToDate(e)}
              leftIcon={<CalendarDays size={20} className="text-gray-400" />}
              showFieldBgColor={true}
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

export default UnitInvoicesTable;
