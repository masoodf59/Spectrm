import React, { useCallback, useState } from "react";
import {
  Plus,
  Layers,
  CheckCircle2,
  Clock,
  AlertCircle,
  CircleAlert,
  Send,
  ScrollText,
} from "lucide-react";
import { Button, Modal, useToastContext } from "@/components";
import SummaryCard from "./components/SummaryCard";
import InvoicesTable, { type Invoice } from "./components/InvoicesTable";
import {
  blueCoin,
  coins,
  money,
  moneyRed,
  moneyTime,
  receipt,
} from "@/assets/icons";
import { receiptGenerate } from "@/assets/images";
import GenerateInvoiceForm from "../forms/GenerateInvoiceForm";
import {
  useGetAllDueInvoicesQuery,
  useGetAllInvoicesQuery,
  useGetInvoiceStatsDataQuery,
  useSendReminderMutation,
} from "@/services";
import { formatDate } from "@/utils/dateUtils";
import { useNavigate } from "react-router-dom";

const BillingIndex: React.FC = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const toast = useToastContext();
  const [searchValue, setSearchValue] = useState("");
  const [statusValue, setStatusValue] = useState("PENDING");
  const [sendReminder, { isLoading: sendReminderLoading }] =
    useSendReminderMutation();

  const { data: InvoiceStats } = useGetInvoiceStatsDataQuery();

  const { data, refetch } = useGetAllInvoicesQuery({
    limit: 10,
    page: 1,
    status: statusValue,
    kid_name: searchValue,
  });
  const updatedInvoiceData = useCallback(
    data?.payload?.records?.map((val: any) => {
      return {
        id: val?.id,
        invoiceId: `inv-${val?.id}`,
        learner: val?.child?.kid_name,
        learnerId: val?.child?.id,
        amount: val?.totalAmount,
        issued: formatDate(val?.created_at, "dd/mm/yyyy"),
        dueDate: formatDate(val?.due_date, "dd/mm/yyyy"),
        sessions: val?.number_of_sessions,
        funding: val?.fundind_source,
        status: val?.status?.toLowerCase(),
      };
    }),
    [data],
  );
  const { data: dueInvoices } = useGetAllDueInvoicesQuery();
  const AllDueInvoicesList = dueInvoices?.payload;

  const TotalAmount = AllDueInvoicesList?.reduce(
    (sum: number, invoices: any) => sum + Number(invoices?.totalAmount || 0),
    0,
  );

  const GetAllDueIds = AllDueInvoicesList?.map((val: any) => val?.id);

  const handleSendReminder = async () => {
    try {
      const payload = {
        invoice_ids: GetAllDueIds,
      };
      const resp = await sendReminder(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Reminder send to all due invoices successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const summaryCards = [
    {
      icon: blueCoin,
      title: "Total Revenue",
      amount: InvoiceStats?.payload?.total?.amount || 0,
      subtitle: "All Time",
      iconBgColor: "bg-blue-50",
    },
    {
      icon: money,
      title: "Paid",
      amount: InvoiceStats?.payload?.paid?.amount || 0,
      subtitle: `${InvoiceStats?.payload?.paid?.count || 0} invoices`,
      iconBgColor: "bg-green-50",
    },
    {
      icon: moneyTime,
      title: "Pending",
      amount: InvoiceStats?.payload?.pending?.amount || 0,
      subtitle: `${InvoiceStats?.payload?.pending?.count || 0} invoices`,
      iconBgColor: "bg-orange-50",
    },
    {
      icon: moneyRed,
      title: "Overdue",
      amount: InvoiceStats?.payload?.overdue?.amount || 0,
      subtitle: `${InvoiceStats?.payload?.overdue?.count || 0} invoices`,
      iconBgColor: "bg-red-50",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col lg:flex-row lg:justify-between gap-4">
        <div>
          <p className="text-xl font-semibold text-[#1F1F1F]">
            Billing & Invoices
          </p>
          <p className="text-sm  text-gray-600">
            Manage invoices and track payments
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            className=" rounded-lg font-medium w-fit flex items-center gap-2 px-3 py-2.5 text-black border "
            onClick={() => navigate("/admin/unit-invoices")}
          >
            Unit Invoices
          </button>
          <button
            className="!bg-[#00A4FF] rounded-lg font-medium w-fit flex items-center gap-2 px-3 py-3 text-white"
            onClick={() => setOpen(true)}
          >
            <img src={receiptGenerate} alt="" /> Generate Invoice
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {summaryCards.map((card, index) => (
          <SummaryCard
            key={index}
            icon={card.icon}
            title={card.title}
            amount={card.amount}
            subtitle={card.subtitle}
            iconBgColor={card.iconBgColor}
          />
        ))}
      </div>
      <div className="bg-[#FFDDDD4D] px-3 py-8 border-l-7 flex lg:items-center md:items-center items-start gap-6 border-[#E84648] rounded-xl">
        <CircleAlert className="text-[#E84648]" />
        <div className="flex items-center flex-wrap gap-3 justify-between w-full">
          <div>
            <p className="text-[#E84648] font-semibold text-lg">
              Overdue Invoices Require Attention
            </p>
            <p className="text-sm text-[#8A8A8A]">
              {AllDueInvoicesList?.length} invoices totaling ${TotalAmount} are
              overdue, Consider sending payment reminders.
            </p>
          </div>
          {AllDueInvoicesList?.length > 0 && (
            <Button
              className="!bg-[#E84648] font-medium font-dm rounded-lg"
              leftIcon={Send}
              onClick={handleSendReminder}
              loading={sendReminderLoading}
              disabled={sendReminderLoading}
            >
              Send Reminder
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 sm:mt-8">
        <InvoicesTable
          invoices={updatedInvoiceData}
          setSearchValue={setSearchValue}
          setStatusValue={setStatusValue}
        />
      </div>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Generate New Invoice"
        description="Create an invoice for a learner"
        children={<GenerateInvoiceForm setOpen={setOpen} refetch={refetch} />}
      />
    </div>
  );
};

export default BillingIndex;
