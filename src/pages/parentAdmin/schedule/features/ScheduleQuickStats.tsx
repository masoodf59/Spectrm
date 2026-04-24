import React from "react";
import { Calendar, CheckCircle, Clock } from "lucide-react";
import {
  CalendarDotIcon,
  CalendarIcon,
  CalendarTickIcon,
} from "@/assets/svgIcons";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  value: string;
  iconBgColor: string;
}

const ScheduleQuickStats = ({ statsList }: any) => {
  const stats: StatCard[] = [
    {
      icon: (
        <CalendarDotIcon width="24" height="24" className="text-blue-600" />
      ),
      title: "Total Sessions",
      value: statsList?.totalSessions || 0,
      iconBgColor: "bg-blue-50",
    },
    {
      icon: (
        <CalendarTickIcon
          width="24"
          height="24"
          className="text-green-600"
          fill="#00A687"
        />
      ),
      title: "Confirmed",
      value: statsList?.confirmed || 0,
      iconBgColor: "bg-green-50",
    },
    {
      icon: (
        <Clock size={24} className="text-yellow-600" width="24" height="24" />
      ),
      title: "Pending",
      value: statsList?.pending || 0,
      iconBgColor: "bg-yellow-50",
    },
    {
      icon: <CalendarIcon width="24" height="24" className="text-pink-600" />,
      title: "This Month",
      value: statsList?.thisMonth || 0,
      iconBgColor: "bg-pink-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow p-5 border border-border-primary box_shadow_primary"
        >
          <div className="flex flex-col items-center text-center">
            <div
              className={`w-10 h-10 rounded-full ${stat.iconBgColor} flex items-center justify-center mb-1`}
            >
              {stat.icon}
            </div>
            <p className="text-sm font-semibold text-content-heading mb-1">
              {stat.title} {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleQuickStats;
