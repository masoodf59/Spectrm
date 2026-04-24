import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { ChevronDown } from "lucide-react";
import FormSelect from "@/components/form/FormSelect";
import type { SelectOption } from "@/types";
import {
  useGetAllLearnersQuery,
  useGetGoalDistributionDataQuery,
} from "@/services";

interface GoalStatus {
  name: string;
  value: number;
  count: number;
  percentage: number;
  color: string;
}

const learnerOptions: SelectOption[] = [
  { value: "all", label: "All Learners" },
  { value: "alex-williams", label: "Alex Williams" },
  { value: "sofia-martinez", label: "Sofia Martinez" },
  { value: "marcus-johnson", label: "Marcus Johnson" },
  { value: "emma-davis", label: "Emma Davis" },
];

const GoalProgressDistribution: React.FC = () => {
  const [selectedLearner, setSelectedLearner] = useState<string>("");

  const { data: AllLearners, refetch } = useGetAllLearnersQuery({
    limit: 50,
    page: 1,
    status: "",
    name: "",
  });

  const AllLearnersList = AllLearners?.payload?.records?.map((val: any) => {
    return {
      label: val?.kid_name,
      value: val?.id,
    };
  });
  const { data } = useGetGoalDistributionDataQuery({
    child_id: selectedLearner,
  });

  const goalStatusData: GoalStatus[] = [
    {
      name: "On Track",
      value: data?.payload?.onTrack?.count,
      count: data?.payload?.onTrack?.count,
      percentage: data?.payload?.onTrack?.percentage,
      color: "#3b82f6", // Bright blue
    },
    {
      name: "Achieved",
      value: data?.payload?.achieved?.count,
      count: data?.payload?.achieved?.count,
      percentage: data?.payload?.achieved?.percentage,
      color: "#14b8a6",
    },
    {
      name: "Needs Attention",
      value: data?.payload?.needsAttention?.percentage,
      count: data?.payload?.needsAttention?.percentage,
      percentage: data?.payload?.needsAttention?.percentage,
      color: "#ec4899", // Dark pink/magenta
    },
    {
      name: "Not Started",
      value: data?.payload?.notStarted?.percentage,
      count: data?.payload?.notStarted?.percentage,
      percentage: data?.payload?.notStarted?.percentage,
      color: "#f97316", // Orange
    },
  ];

  const totalGoals = goalStatusData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="font-semibold text-xl text-[#1F1F1F]">
            Goal Progress Distribution
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Status breakdown of all active goals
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
            onChange={(e: any) => setSelectedLearner(e.target.value)}
          >
            {AllLearnersList?.map((val: any) => {
              return <option value={val?.value}>{val?.label}</option>;
            })}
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

      {/* Chart and Data List */}
      <div className="flex lg:flex-row gap-3 lg:gap-5 items-center lg:items-start">
        {/* Pie Chart */}
        <div className="flex-1 max-w-sm mx-auto lg:max-w-none">
          <div className="relative lg:h-64 h-80 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={goalStatusData as unknown as Record<string, unknown>[]}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  innerRadius={0}
                  paddingAngle={2}
                >
                  {goalStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Data List */}
        <div className=" space-y-4 lg:min-w-0 md:min-w-0 w-full">
          {goalStatusData?.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 p-3 bg-gray-100 sm:p-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div
                  className="w-4 h-4 rounded flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-medium text-gray-900">
                    {item.name}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.count} goals
                  </p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm sm:text-base font-semibold text-gray-900">
                  {item.percentage}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GoalProgressDistribution;
