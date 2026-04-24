import { useGetDashboardBillingSummaryQuery } from "@/services";
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type BillingItem = {
  label: string;
  amount: string;
  invoices: string;
  color: string;
  bg: string;
  dot: string;
};

// Pie chart dataset

export default function BillingSummary() {
  const { data, isLoading } = useGetDashboardBillingSummaryQuery();
  const billingData: BillingItem[] = [
    {
      label: "Paid",
      amount: data?.payload?.PAID,
      invoices: "0 invoices",
      color: "#0BB89C",
      bg: "bg-[#DDF7F2]",
      dot: "bg-[#0BB89C]",
    },
    {
      label: "Pending",
      amount: data?.payload?.PAYMENT_PENDING,
      invoices: "Review",
      color: "#FF9A4C",
      bg: "bg-[#FFE8DB]",
      dot: "bg-[#FF9A4C]",
    },
    {
      label: "Overdue",
      amount: data?.payload?.PAST_DUE,
      invoices: "0 invoices",
      color: "#EA4C89",
      bg: "bg-[#FFE1F0]",
      dot: "bg-[#EA4C89]",
    },
  ];
  const pieData = [
    { name: "Paid", value: data?.payload?.PAID, color: "#0BB89C" },
    { name: "Overdue", value: data?.payload?.PAST_DUE, color: "#EA4C89" },
    {
      name: "Pending",
      value: data?.payload?.PAYMENT_PENDING,
      color: "#FF9A4C",
    },
  ];
  return (
    <div className="w-full h-full bg-white p-6 rounded-2xl shadow space-y-1.5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl text-[#1F1F1F] font-semibold">
            Billing Summary
          </h2>
          <p className="text-sm text-[#626262]">Financial overview</p>
        </div>
      </div>

      {data?.payload?.PAID == 0 ||
      data?.payload?.PAYMENT_PENDING == 0 ||
      data?.payload?.PAST_DUE == 0 ? (
        <div className="text-center h-[50vh] flex items-center justify-center ">
          <p className="text-md  text-gray-500">No Billing Data</p>
        </div>
      ) : (
        <>
          {/* Pie Chart */}
          <div className="w-full h-45">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius="75%"
                  outerRadius="100%"
                  paddingAngle={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Billing Items */}
          <div className="space-y-3">
            {billingData.map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between p-4 rounded-xl ${item.bg}`}
              >
                {/* Left side */}
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${item.dot}`}></span>
                  <span className="font-medium">{item.label}</span>
                </div>

                {/* Right side */}
                <div className="text-right">
                  <p className="font-semibold">{item.amount}</p>
                  <p
                    className={`text-sm ${
                      item.label === "Pending"
                        ? "text-orange-600 font-medium"
                        : item.label === "Overdue"
                          ? "text-pink-600 font-medium"
                          : "text-gray-600"
                    }`}
                  >
                    {item.invoices}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
