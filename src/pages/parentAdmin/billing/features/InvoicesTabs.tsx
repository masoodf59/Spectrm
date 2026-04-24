import React from "react";

type TabType = "invoices" | "paymentHistory";

interface InvoicesTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const InvoicesTabs: React.FC<InvoicesTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs: { key: TabType; label: string }[] = [
    { key: "invoices", label: "Invoices" },
    { key: "paymentHistory", label: "Payment History" },
    // { key: "paymentMethods", label: "Payment Methods" },
    // { key: "insurance", label: "Insurance Information" },
  ];

  return (
    <div className="flex gap-2 bg-[#ECECF0] p-2 rounded-md overflow-x-auto md:w-fit">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`px-4 py-2 min-w-[140px] text-center rounded-md text-sm font-medium transition ${
            activeTab === tab.key
              ? "bg-white text-content-heading shadow"
              : "text-content-body-light hover:text-content-heading"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default InvoicesTabs;
