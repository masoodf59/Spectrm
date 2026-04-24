import React from "react";
import { Button } from "@/components";
import { TrendingUp, Calendar, Download, ImportIcon } from "lucide-react";
import {
  DiagramsIcon,
  MessageTextIcon,
  DocumentsIcon,
  Folder2Icon,
} from "@/assets/svgIcons";

interface StatCard {
  icon: React.ReactNode;
  title: string;
  iconBgColor: string;
  iconColor: string;
  content: React.ReactNode;
}

const ProgressOverview = ({ childDetail }: any) => {
  const stats: StatCard[] = [
    {
      icon: <DiagramsIcon className="w-6 h-6 text-blue" />,
      title: "Overall Progress",
      iconBgColor: "bg-blue-100",
      iconColor: "text-blue",
      content: (
        <div className="space-y-2">
          <p className="text-sm font-medium text-content-heading">
            {childDetail?.overallProgress || 0}%
          </p>
          <div className="w-full bg-content-body-light rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${childDetail?.overallProgress || 0}%` }}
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
            {childDetail?.thisWeekSessions?.total || 0} Sessions
          </p>
          <p className="text-sm text-content-body-light">
            {" "}
            {childDetail?.thisWeekSessions?.upcoming || 0} upcoming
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
            {childDetail?.unreadMessages || 0} Unread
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
          color="#EC4899"
          className="text-pink"
        />
      ),
      title: "Documents",
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      content: (
        <div className="space-y-1">
          <p className="text-sm font-medium text-content-heading">
            {childDetail?.documentsCount || 0} Files
          </p>
          <p className="text-sm text-content-body-light">Reports & notes</p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-semibold text-content-heading">
            Progress Overview
          </h1>
          <p className="text-sm text-content-body-light mt-1">
            Track goals, milestones, and session data.
          </p>
        </div>
        <Button
          className="bg-parent-primary! rounded-lg font-medium text-white font-dm"
          leftIcon={<ImportIcon className="w-5 h-5 text-white" />}
        >
          Download Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-[14px] shadow p-4 border border-border-primary"
          >
            <div className="">
              <div
                className={`w-10 h-10 rounded-full ${stat.iconBgColor} flex items-center justify-center shrink-0`}
              >
                {stat.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-medium text-content-heading mt-2 mb-1">
                  {stat.title}
                </h3>
                {stat.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressOverview;
