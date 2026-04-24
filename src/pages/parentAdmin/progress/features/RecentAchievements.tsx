import React from "react";
import { AwardIcon } from "@/assets/svgIcons";
import { useGetRecentAcheivementsQuery } from "@/services";
import { formatDate } from "date-fns";

interface Achievement {
  title: string;
  description: string;
  date: string;
  icon: React.ReactNode;
  iconBgColor: string;
  cardBgColor: string;
}

const RecentAchievements = ({ selectedChild }: any) => {
  const { data } = useGetRecentAcheivementsQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const newData = data?.payload?.map((val: any) => {
    return {
      title: val?.title,
      description: val?.description,
      date: formatDate(val?.achievedOn, "EEE dd, yyyy"),
      icon: <AwardIcon width="24" height="24" className="text-white" />,
      iconBgColor:
        val?.type == "Mastered" ? "bg-parent-primary" : "bg-orange-500",
      cardBgColor:
        val?.type == "Mastered"
          ? "bg-parent-primary-50 border border-parent-primary"
          : "bg-orange-50 border border-orange-500",
    };
  });

  return (
    <div className="bg-white rounded-[14px] p-6 border border-border-primary">
      {/* Header Section */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-content-heading">
          Recent Achievements
        </h2>
        <p className="text-sm text-content-body-light mt-1">
          Celebrating milestones and successes.
        </p>
      </div>

      {newData?.length > 0 ? (
        <div className="space-y-3">
          {newData?.map((achievement: any, index: number) => (
            <div
              key={index}
              className={`${achievement.cardBgColor} rounded-[8px] p-4 flex items-start gap-4`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-lg ${achievement.iconBgColor} flex items-center justify-center shrink-0`}
              >
                <div className="relative">{achievement.icon}</div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base font-semibold text-content-heading ">
                  {achievement.title}
                </h3>
                <p className="text-sm text-content-body-light mb-1">
                  {achievement.description}
                </p>
                <p className="text-xs text-content-body-light">
                  {achievement.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p className="text-md text-gray-500 text-center">
            Recent achievements not found
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentAchievements;
