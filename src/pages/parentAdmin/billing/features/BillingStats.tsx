import React from "react";
import { DollarSign, AlertCircle, RefreshCw, CreditCard } from "lucide-react";
import {
  CardIcon,
  DollarCircleIcon,
  MoneyReceiveIcon,
} from "@/assets/svgIcons";
import { useGetParentBillingSummaryQuery } from "@/services";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  iconBgColor: string;
  subtitleColor?: string;
}

const BillingStats: React.FC = () => {
  const { data } = useGetParentBillingSummaryQuery();
  const stats: StatCard[] = [
    {
      icon: (
        <DollarCircleIcon width="24" height="24" className="text-blue-600" />
      ),
      title: "Outstanding Balance",
      value: `$${data?.payload?.outstandingBalance || 0}`,
      subtitle: "Amount due",
      iconBgColor: "bg-blue-100",
    },
    {
      icon: <AlertCircle size={24} className="text-red-600" />,
      title: "Overdue Invoices",
      value: data?.payload?.overdueInvoices || 0,
      subtitle: "Action Required",
      iconBgColor: "bg-red-100",
    },
    {
      icon: (
        <div className="relative">
          <MoneyReceiveIcon width="24" height="24" className="text-green-600" />
        </div>
      ),
      title: "Total Paid",
      value: `$${data?.payload?.totalPaidYTD || 0}`,
      subtitle: "Year to date",
      iconBgColor: "bg-green-100",
    },
    {
      icon: (
        <CardIcon
          width="24"
          height="24"
          fill="#625AE8"
          color="#625AE8"
          stroke="#625AE8"
        />
      ),
      title: "Payment Methods",
      value: data?.payload?.paymentMethodsCount || 0,
      subtitle: "On file",
      iconBgColor: "bg-purple-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow p-5 border border-gray-100"
        >
          <div className="flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-full ${stat.iconBgColor} flex items-center justify-center flex-shrink-0`}
              >
                {stat.icon}
              </div>
            </div>
            <h3 className="text-base font-medium text-content-heading mb-1">
              {stat.title}
            </h3>
            <p className="text-2xl font-semibold text-content-heading mb-1">
              {stat.value}
            </p>
            <p className={`text-xs text-content-body-light`}>{stat.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BillingStats;
