import { cap, coins, session, users } from "@/assets/icons";
import {
  CalendarIcon,
  NoteIcon,
  PlayIcon,
  SaveIcon,
  StatusUpIcon,
  TeacherIcon,
} from "@/assets/svgIcons";
import { Button } from "@/components";
import React from "react";
import QuickProgressLogModal from "./QuickProgressLogModal";
import StartNewSessionModal from "./StartNewSessionModal";
import { useGetTherapistDashboardStatsQuery } from "@/services/therapistServices";
import { LoaderCircle } from "lucide-react";

export default function TherapistDashboard() {
  const [isQuickLogOpen, setIsQuickLogOpen] = React.useState(false);
  const [isStartSessionOpen, setIsStartSessionOpen] = React.useState(false);
  const { data: dashboardStats, isLoading } =
    useGetTherapistDashboardStatsQuery();
  const Data = dashboardStats?.payload;
  const statsData: any = [
    {
      title: "Assigned Learners",
      value: Data?.active_caseload || 0,
      subtitle: "Active caseload",
      icon: (
        <TeacherIcon width="24" height="24" className="text-parent-primary" />
      ),
      bgColor: "bg-parent-primary-50",
    },
    {
      title: "Today's Sessions",
      value: Data?.todays_sessions || 0,
      subtitle: "Scheduled",
      icon: <CalendarIcon width="24" height="24" className="text-orange-500" />,
      bgColor: "bg-orange-50",
    },
    {
      title: "Pending Notes",
      value: Data?.pending_notes || 0,
      subtitle: "Need Completion",
      icon: (
        <NoteIcon width="24" height="24" className="text-therapist-primary" />
      ),
      bgColor: "bg-green-50",
    },
    {
      title: "Avg Progress",
      value: `${Data?.avg_progress || 0}%`,
      subtitle: "Caseload average",
      icon: <StatusUpIcon width="24" height="24" className="text-pink" />,
      bgColor: "bg-pink-50",
    },
  ];
  return (
    <>
      <div className="mt-5 flex flex-wrap gap-4 items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-content-heading">
            Therapist Dashboard
          </p>
          <p className="text-sm text-content-body-light ">
            Track progress, milestones, and session information
          </p>
        </div>
      </div>

      <QuickProgressLogModal
        isOpen={isQuickLogOpen}
        onClose={() => setIsQuickLogOpen(false)}
      />

      <StartNewSessionModal
        isOpen={isStartSessionOpen}
        onClose={() => setIsStartSessionOpen(false)}
      />
      <div className="mt-5">
        <div className="grid grid-cols-1  lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4">
          {statsData.map((item: any, idx: number) => (
            <div
              key={idx}
              className="flex flex-col justify-between bg-white box_shadow_primary border border-border-primary rounded-xl p-5 min-h-[150px]"
            >
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full ${item.bgColor}`}
              >
                {item?.icon}
              </div>
              <h3 className="text-content-heading text-md font-medium mt-3">
                {item.title}
              </h3>

              <p className="text-2xl font-bold text-content-heading mt-1">
                {isLoading ? (
                  <LoaderCircle
                    color="green"
                    size={20}
                    className="loader-spin-180"
                  />
                ) : (
                  item.value
                )}
              </p>

              {item.subtitle && (
                <p className="text-sm text-content-body-light mt-1">
                  {item.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
