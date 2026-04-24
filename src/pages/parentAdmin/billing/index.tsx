import React, { useState } from "react";
import BillingHeader from "./features/BillingHeader";
import BillingStats from "./features/BillingStats";
import OverduePaymentBanner from "./features/OverduePaymentBanner";
import InvoicesTabs from "./features/InvoicesTabs";
import InvoicesList from "./features/InvoicesList";
import PaymentHistory from "./features/PaymentHistory";
import PaymentMethods from "./features/PaymentMethods";
import InsuranceInformation from "./features/InsuranceInformation";
import InvoiceDetailsModal from "./features/InvoiceDetailsModal";
import MakePaymentModal from "./features/MakePaymentModal";
import { useGetParentDueInvoicesListQuery } from "@/services";
import { formatDate } from "date-fns";
import { MakePaymentContainer } from "./features/MakePaymentContainer";

type TabType = "invoices" | "paymentHistory";

interface Invoice {
  id: string;
  invoiceNumber: string;
  child_name?: string;
  status: "pending" | "paid" | "overdue";
  issueDate: string;
  dueDate: any;
  amount: string;
  number_of_sessions: number;
  total_session: number;
  description?: string;
  rate_per_session: string;
  pdfUrl: string;
}

const ParentBilling: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("invoices");
  const [isInvoiceDetailsOpen, setIsInvoiceDetailsOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const { data, refetch } = useGetParentDueInvoicesListQuery();

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsInvoiceDetailsOpen(true);
  };

  const handlePayNow = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsPaymentModalOpen(true);
  };

  const handleBannerPayNow = (val: any) => {
    const overdueInvoice: Invoice = {
      id: val?.id,
      invoiceNumber: `INV-${val?.id}`,
      child_name: val?.child?.kid_name,
      total_session: val?.number_of_sessions,
      rate_per_session: val?.rate_per_session,
      status: val?.status,
      dueDate: formatDate(new Date(val?.due_date), "MMM dd, yyyy"),
      amount: `$${val?.totalAmount}`,
    };
    handlePayNow(overdueInvoice);
  };

  return (
    <div className="space-y-4 text-left">
      <BillingHeader />
      <BillingStats />
      <OverduePaymentBanner
        data={data?.payload}
        onPayNow={(val: any) => handleBannerPayNow(val)}
      />
      <InvoicesTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="mt-4 space-y-4 box_shadow_primary bg-white rounded-xl p-5 border border-border-primary">
        {activeTab === "invoices" && (
          <InvoicesList
            onViewInvoice={(val: any) => handleViewInvoice(val)}
            onPayNow={(val: any) => handlePayNow(val)}
          />
        )}
        {activeTab === "paymentHistory" && <PaymentHistory />}
      </div>

      <InvoiceDetailsModal
        isOpen={isInvoiceDetailsOpen}
        onClose={() => setIsInvoiceDetailsOpen(false)}
        invoice={selectedInvoice}
      />
      <MakePaymentContainer
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        invoice={selectedInvoice}
        refetch={refetch}
      />
    </div>
  );
};

export default ParentBilling;
