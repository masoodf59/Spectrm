import React from "react";
import { cn } from "@/utils/cn";
import { useGetBillingLearnerStatusDataQuery } from "@/services";

interface LearnerStatus {
  name: string;
  count: number;
  percentage: number;
  color: string;
  dotColor: string;
}

const LearnerStatusOverview: React.FC = () => {
  const { data } = useGetBillingLearnerStatusDataQuery();
  console.log(data, "djkghkldfjkljhfgklhg");
  const newData = data?.payload?.map((val: any) => {
    return {
      name: val?.label,
      count: val?.count,
      percentage: val?.percentage,
      color: val?.color,
      dotColor: val?.color,
    };
  });
  const statusData: LearnerStatus[] = [
    {
      name: "Active",
      count: 24,
      percentage: 60,
      color: "#10b981", // Green
      dotColor: "bg-green-500",
    },
    {
      name: "On Hold",
      count: 3,
      percentage: 8,
      color: "#f97316", // Orange
      dotColor: "bg-orange-500",
    },
    {
      name: "Completed",
      count: 8,
      percentage: 20,
      color: "#3b82f6", // Blue
      dotColor: "bg-blue-500",
    },
    {
      name: "Waitlist",
      count: 5,
      percentage: 13,
      color: "#a855f7", // Purple
      dotColor: "bg-purple-500",
    },
  ];
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-semibold text-xl text-[#1F1F1F]">
          Learner Status Overview
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Distribution of learner enrollment status
        </p>
      </div>

      {/* Status List */}
      <div className="space-y-3">
        {newData?.map((status: any) => (
          <div
            key={status.name}
            className="flex items-center justify-between p-5 rounded-lg border border-gray-200 bg-white hover:shadow-sm transition-shadow"
          >
            {/* Left side */}
            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
              <div
                className={`
                  w-3 h-3 rounded-full flex-shrink-0 
                `}
                style={{ backgroundColor: status.color }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-medium text-gray-900">
                  {status.name}
                </p>
              </div>
            </div>

            {/* Right side */}
            <div className="text-right flex items-center gap-2">
              <p className="text-md sm:text-base font-semibold text-gray-900">
                {status.count}
              </p>
              <p className="text-md sm:text-sm text-gray-500 border border-gray-200 px-2 rounded-lg">
                {status.percentage}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearnerStatusOverview;
