import React from "react";
import { Clock, CheckCircle, MoreVertical } from "lucide-react";
import {
  CalendarIcon,
  CalendarTickIcon,
  CalendarDotIcon,
} from "@/assets/svgIcons";
import { useGetTherapistScheduleStatsQuery } from "@/services/therapistServices";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  iconBgColor: string;
}

const ScheduleStats: React.FC = () => {
  const { data: scheduleStats } = useGetTherapistScheduleStatsQuery();
  const stats: StatCard[] = [
    {
      icon: (
        <div className="relative w-6 h-6">
          <CalendarIcon width="24" height="24" />
        </div>
      ),
      title: "Total Sessions",
      value: scheduleStats?.payload?.upcoming_sessions || 0,
      description: "All Time",
      iconBgColor: "bg-parent-primary-50 text-parent-primary",
    },
    {
      icon: <Clock size={24} className="text-orange-500" />,
      title: "Upcoming Sessions",
      value: scheduleStats?.payload?.completed_sessions || 0,
      description: "Scheduled sessions",
      iconBgColor: "bg-orange-100 text-orange-500",
    },
    {
      icon: (
        <CalendarTickIcon
          width="24"
          height="24"
          fill="currentColor"
          className="text-therapist-primary"
        />
      ),
      title: "Completed",
      value: scheduleStats?.payload?.total_sessions || 0,
      description: "Sessions completed",
      iconBgColor: "bg-teal-100 text-therapist-primary",
    },
    {
      icon: <CalendarDotIcon width="24" height="24" />,
      title: "Today",
      value: scheduleStats?.payload?.today_sessions || 0,
      description: "Sessions today",
      iconBgColor: "bg-pink-100 text-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary"
        >
          <div className="">
            <div
              className={`w-12 h-12 rounded-full ${stat.iconBgColor} flex items-center justify-center mb-3`}
            >
              {stat.icon}
            </div>
            <h3 className="text-base font-medium text-content-heading mb-1">
              {stat.title}
            </h3>
            <p className="text-3xl font-bold text-content-heading mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-content-body-light">
              {stat.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleStats;
