import { cap, clock, receipt, users } from "@/assets/icons";
import {
  ChartSquareIcon,
  DataIcon,
  FlashIcon,
  NoteAddIcon,
} from "@/assets/svgIcons";
import { Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import QuickProgressLogModal from "./QuickProgressLogModal";
import { useState } from "react";

export default function QuickActions() {
  const [isQuickLogOpen, setIsQuickLogOpen] = useState(false);
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/therapist/sessions");
  };
  const handleNavigateLearners = () => {
    navigate("/therapist/learners");
  };
  const handleLogOpen = () => {
    setIsQuickLogOpen(true);
  };
  const DashboardStatsData = [
    {
      icon: <Clock width="24" height="24" className="text-blue-500" />,
      label: "Start Session",
      bgColor: "bg-blue-50",
      onClick: handleNavigate,
    },
    {
      icon: <DataIcon width="24" height="24" className="text-parent-primary" />,
      label: "Collect Data",
      bgColor: "bg-parent-primary-50",
      onClick: handleNavigate,
    },
    {
      icon: <NoteAddIcon width="24" height="24" className="text-orange-500" />,
      label: "Quick Log",
      bgColor: "bg-orange-50",
      onClick: handleLogOpen,
    },
    {
      icon: <ChartSquareIcon width="24" height="24" className="text-pink" />,
      label: "View Progress",
      bgColor: "bg-pink-50",
      onClick: handleNavigateLearners,
    },
  ];
  return (
    <>
      <div className="flex items-center gap-1">
        <FlashIcon width="24" height="24" className="text-therapist-primary" />
        <h1 className="text-xl font-semibold text-content-heading">
          Quick Actions
        </h1>
      </div>
      <div className="grid grid-cols-1  lg:grid-cols-4 md:grid-cols-3 gap-3 sm:grid-cols-2 mt-5">
        {DashboardStatsData?.map((val: any, index: number) => {
          return (
            <>
              <div
                key={index}
                className="bg-white rounded-lg p-5 box_shadow_primary border border-border-primary flex flex-col items-center gap-2 cursor-pointer"
                onClick={val?.onClick}
              >
                <span
                  className={`w-10 h-10 ${val?.bgColor} rounded-full flex items-center justify-center`}
                >
                  {val?.icon}
                </span>
                <p className="font-semibold text-sm">{val?.label} </p>
              </div>
            </>
          );
        })}
      </div>
      <QuickProgressLogModal
        isOpen={isQuickLogOpen}
        onClose={() => setIsQuickLogOpen(false)}
      />
    </>
  );
}
