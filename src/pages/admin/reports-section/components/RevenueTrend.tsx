import { useGetRevenueTrendDataQuery } from "@/services";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const RevenueTrendChart = () => {
  const [time, setTime] = useState("day");
  const { data } = useGetRevenueTrendDataQuery({
    interval: time,
  });

  const revenueData = data?.payload?.map((val: any) => {
    return {
      month: val?.label,
      revenue: val?.revenue,
    };
  });
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-xl text-[#1F1F1F]">
            Revenue Trend
          </h3>
          <p className="text-sm text-gray-500">
            Monthly revenue over the past 6 months
          </p>
        </div>

        <div className="relative inline-block">
          <select
            className="
      appearance-none
      bg-white
      border border-[#0E3F66]
      text-[#0E3F66]
      text-sm 
      rounded-md
      pl-3 pr-8 py-2
      focus:outline-none
      cursor-pointer
    "
            onChange={(e: any) => setTime(e.target.value)}
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Monthly</option>
            <option value="year">Year</option>
          </select>

          {/* Custom Arrow */}
          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
            <svg
              className="w-4 h-4 text-gray-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" tick={{ fill: "#6B7280" }} />
            <YAxis tick={{ fill: "#6B7280" }} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center mt-4 text-sm text-indigo-600">
        Revenue
      </div>
    </div>
  );
};
