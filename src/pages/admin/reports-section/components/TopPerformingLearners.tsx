import React from "react";
import { ChartNoAxesCombined, TrendingUp } from "lucide-react";
import { cn } from "@/utils/cn";
import { useGetTopPerformingLearnersDataQuery } from "@/services";

interface Learner {
  rank: number;
  name: string;
  progress: string;
  percentage: number;
  badgeColor: string;
}

// const learnersData: Learner[] = [
//   {
//     rank: 1,
//     name: "Emma Wilson",
//     progress: "12 goals • 8 day streak",
//     percentage: 95,
//     badgeColor: "bg-orange-500",
//   },
//   {
//     rank: 2,
//     name: "Liam Anderson",
//     progress: "10 goals • 6 day streak",
//     percentage: 92,
//     badgeColor: "bg-blue-500",
//   },
//   {
//     rank: 3,
//     name: "Olivia Martinez",
//     progress: "14 goals • 5 day streak",
//     percentage: 85,
//     badgeColor: "bg-purple-500",
//   },
//   {
//     rank: 4,
//     name: "Noah Johnson",
//     progress: "11 goals • 7 day streak",
//     percentage: 82,
//     badgeColor: "bg-gray-500",
//   },
// ];

const colors = ["bg-orange-500", "bg-blue-500", "bg-purple-500", "bg-gray-500"];

const TopPerformingLearners: React.FC = () => {
  const { data } = useGetTopPerformingLearnersDataQuery();
  const learnerData = data?.payload?.map((val: any, i: number) => {
    return {
      rank: i + 1,
      name: val?.name,
      progress: `${val?.goalsCount} goals • ${val?.streak} day streak`,
      percentage: val?.progress,
      badgeColor: colors[i % colors?.length],
    };
  });
  console.log(data, "jkdhfklgjfklgjhklg");
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-semibold text-xl text-[#1F1F1F]">
          Top Performing Learners
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Highest progress this month
        </p>
      </div>

      {/* Learners List */}
      <div className="space-y-3">
        {learnerData?.map((learner: any) => (
          <div
            key={learner.rank}
            className="flex items-center justify-between p-4 rounded-lg border border-gray-200 bg-white hover:shadow-sm transition-shadow"
          >
            {/* Left side */}
            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0",
                  learner.badgeColor
                )}
              >
                {learner.rank}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-medium text-gray-900">
                  {learner.name}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">
                  {learner.progress}
                </p>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <p className="text-sm sm:text-base font-semibold text-gray-900">
                {learner.percentage}%
              </p>
              <ChartNoAxesCombined className="w-4 h-4 text-green-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPerformingLearners;
