import React from "react";
import {
  PersonalCardIcon,
  CalendarTickIcon,
  CalendarIcon,
  ChartSquareIcon,
  UserIcon,
  ProfileTickIcon,
  StatusUpIcon,
} from "@/assets/svgIcons";
import { useGetTherapistLearnerStatsQuery } from "@/services/therapistServices";
import { LoaderCircle } from "lucide-react";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  iconBgColor: string;
}

const LearnerStats: React.FC = () => {
  const { data: LearnerStats, isLoading } = useGetTherapistLearnerStatsQuery();
  const stats: StatCard[] = [
    {
      icon: <ProfileTickIcon width="24" height="24" stroke="#9820a7" />,
      title: "My Caseload",
      value: LearnerStats?.payload?.active_caseload || 0,
      description: "Assigned learners",
      iconBgColor: "bg-purple-100",
    },
    {
      icon: (
        <CalendarIcon width="24" height="24" stroke="#FF611D" color="#FF611D" />
      ),
      title: "Active Goals",
      value: LearnerStats?.payload?.active_goals || 0,
      description: "Total behavioral targets",
      iconBgColor: "bg-orange-100",
    },
    {
      icon: (
        <CalendarIcon width="24" height="24" stroke="#00A687" color="#00A687" />
      ),
      title: "Sessions This Week",
      value: LearnerStats?.payload?.sessions_this_week || 0,
      description: "Completed sessions",
      iconBgColor: "bg-teal-100",
    },
    {
      icon: <StatusUpIcon width="24" height="24" stroke="#EC4899" />,
      title: "Avg Progress",
      value: `${LearnerStats?.payload?.avg_progress || 0}%`,
      description: "Caseload average",
      iconBgColor: "bg-pink-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary"
        >
          <div className="flex items-start flex-col gap-4">
            <div
              className={`w-12 h-12 rounded-full ${stat?.iconBgColor} flex items-center justify-center shrink-0`}
            >
              {stat?.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-medium text-content-heading mb-1">
                {stat?.title}
              </h3>
              <p className="text-2xl font-bold text-content-heading mb-1">
                {isLoading ? (
                  <LoaderCircle
                    color="green"
                    size={20}
                    className="loader-spin-180"
                  />
                ) : (
                  stat?.value
                )}
              </p>
              <p className="text-sm text-content-body-light">
                {stat?.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LearnerStats;
