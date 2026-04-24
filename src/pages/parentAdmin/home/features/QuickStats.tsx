import React from "react";
import { TrendingUp, Calendar } from "lucide-react";
import { DiagramsIcon, MessageTextIcon, Folder2Icon } from "@/assets/svgIcons";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  iconBgColor: string;
  iconColor: string;
  content: React.ReactNode;
}

const QuickStats = ({ parentStats }: any) => {
  const stats: StatCard[] = [
    {
      icon: <DiagramsIcon width="24" height="24" stroke="#3B82F6" />,
      title: "Overall Progress",
      iconBgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      content: (
        <div className="space-y-2">
          <p className="text-sm font-medium text-content-heading">
            {parentStats?.overallProgress || 0}%
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#00A4FF] h-2 rounded-full"
              style={{ width: `${parentStats?.overallProgress || 0}%` }}
            ></div>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <TrendingUp size={14} className="text-green" />
            <span className="text-content-body-light font-medium">
              8 from last month
            </span>
          </div>
        </div>
      ),
    },
    {
      icon: <Calendar size={24} className="text-orange-600" />,
      title: "This Week",
      iconBgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      content: (
        <div className="space-y-1">
          <p className="text-sm font-medium text-content-heading">
            {parentStats?.thisWeekSessions?.total || 0} Sessions
          </p>
          <p className="text-sm text-content-body-light">
            {parentStats?.thisWeekSessions?.upcoming || 0} upcoming
          </p>
        </div>
      ),
    },
    {
      icon: <MessageTextIcon width="24" height="24" stroke="#A855F7" />,
      title: "Messages",
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      content: (
        <div className="space-y-1">
          <p className="text-sm font-medium text-content-heading">
            {parentStats?.unreadMessages || 0} Unread
          </p>
          <p className="text-sm text-content-body-light">From therapist</p>
        </div>
      ),
    },
    {
      icon: (
        <Folder2Icon
          width="24"
          height="24"
          stroke="#EC4899"
          fill="#EC4899"
          color="#EC4899"
        />
      ),
      title: "Documents",
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      content: (
        <div className="space-y-1">
          <p className="text-sm font-medium text-content-heading">
            {parentStats?.documentsCount || 0} Files
          </p>
          <p className="text-sm text-content-body-light">Reports & notes</p>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 border border-border-primary box_shadow_primary"
        >
          <div className="">
            <div
              className={`w-12 h-12 rounded-full ${stat.iconBgColor} flex items-center justify-center mb-2 shrink-0`}
            >
              {stat.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-content-heading mb-1">
                {stat.title}
              </h3>
              {stat.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;
