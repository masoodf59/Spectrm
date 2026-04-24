import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { cn } from "@/utils/cn";
import { useGetBillingSummaryDataQuery } from "@/services";

interface BillingItem {
  label: string;
  amount: string;
  invoices: string;
  value: number;
  color: string;
  bgColor: string;
  isClickable?: boolean;
}

const BillingSummaryChart: React.FC = () => {
  const { data } = useGetBillingSummaryDataQuery();

  const billingData: BillingItem[] = [
    {
      label: "Paid",
      amount: data?.payload?.paid?.amountFormatted,
      invoices: `${data?.payload?.paid?.count} invoices`,
      value: data?.payload?.paid?.amount,
      color: "#14b8a6", // Teal green
      bgColor: "bg-green-50",
    },
    {
      label: "Pending",
      amount: data?.payload?.pending?.amountFormatted,
      invoices: `${data?.payload?.pending?.count} Review`,
      value: data?.payload?.pending?.amount,
      color: "#f97316", // Orange
      bgColor: "bg-orange-50",
      isClickable: true,
    },
    {
      label: "Overdue",
      amount: data?.payload?.overdue?.amountFormatted,
      invoices: `${data?.payload?.overdue?.count} invoices`,
      value: data?.payload?.overdue?.amount,
      color: "#ec4899", // Dark pink/magenta
      bgColor: "bg-pink-50",
      isClickable: true,
    },
  ];
  const total = billingData.reduce((sum, item) => sum + item.value, 0);
  const handleItemClick = (item: BillingItem) => {
    if (item.isClickable) {
      // Handle click action - navigate or open modal
      console.log(`Clicked on ${item.label}`);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-semibold text-xl text-[#1F1F1F]">
          Billing Summary
        </h2>
        <p className="text-sm text-gray-500 mt-1">Financial overview</p>
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-3 mt-4 ">
        <div>
          <div className="relative lg:h-64 h-80 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={billingData as unknown as Record<string, unknown>[]}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                >
                  {billingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          {billingData.map((item) => (
            <div
              key={item.label}
              onClick={() => handleItemClick(item)}
              className={cn(
                "flex items-center justify-between gap-4 p-3 sm:p-4 rounded-lg mt-3 transition-colors",
                item.bgColor,
                item.isClickable && "cursor-pointer hover:opacity-90",
              )}
            >
              {/* Left side */}
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-medium text-gray-900">
                    {item.label}
                  </p>
                </div>
              </div>

              {/* Right side */}
              <div className="text-right flex-shrink-0">
                <p className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                  {item.amount}
                </p>
                {item.isClickable ? (
                  <button className="text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900 underline">
                    {item.invoices}
                  </button>
                ) : (
                  <p className="text-xs sm:text-sm text-gray-600">
                    {item.invoices}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BillingSummaryChart;
