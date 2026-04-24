import React, { useCallback, useEffect, useState } from "react";
import DashboardOverview from "./features/DashboardOverview";
import QuickStats from "./features/QuickStats";
import GoalsAndSessions from "./features/GoalsAndSessions";
import RecentUpdates from "./features/RecentUpdates";
import {
  useGetAllChildrenOfParentQuery,
  useGetCurrentGoalsandProgressQuery,
  useGetParentChildRecentUpdatesQuery,
  useGetParentDashboardStatsQuery,
  useGetParentUpCommingSessionsQuery,
} from "@/services";
import { format, formatDate, formatDistanceToNow } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import {
  Chart2Icon,
  PersonalCardIcon,
  TrendingUpIcon,
} from "@/assets/svgIcons";

const ParentHome: React.FC = () => {
  const [parentStats, setParentStats] = useState(null);
  const { data: getAllChildren } = useGetAllChildrenOfParentQuery();
  const [selectedChild, setSelectedChild] = useState("");
  const { data: childDetail } = useGetParentDashboardStatsQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );
  const { data: currentGoals } = useGetCurrentGoalsandProgressQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const { data: upcommingSessions } = useGetParentUpCommingSessionsQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const ChildDetailData = childDetail?.payload;

  const sessionsData = upcommingSessions?.payload?.map((val: any) => {
    return {
      day: format(val?.start_date, "EEEE"),
      date: format(val?.start_date, "EEEE, MMM d"),
      time: format(val?.start_date, "HH:mm"),
      duration: Math?.round(val?.duration),
      therapist: val?.therapist?.name,
      room: val?.location,
      status: val?.status?.toLowerCase(),
    };
  });

  const { data } = useGetParentChildRecentUpdatesQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const updatedData = data?.payload?.map((val: any, index: number) => {
    const iconArray = [
      <TrendingUpIcon className="w-6 h-6 text-white" />,
      <Chart2Icon className="w-6 h-6 text-white" />,
      <PersonalCardIcon className="w-6 h-6 text-white" />,
    ];

    const iconBgColorArray = [
      "bg-[#9820A7] text-white",
      "bg-orange",
      "bg-blue",
    ];

    const bgColorArray = [
      "bg-[#F5E9F6] border border-[#9820A766]",
      "bg-[#FFEFE8] border border-[#FF611D66]",
      "bg-[#E6F6FF] border border-[#00A4FF66]",
    ];
    return {
      icon: (
        <div className="relative">{iconArray[index % iconArray.length]}</div>
      ),

      iconBgColor: iconBgColorArray[index % iconBgColorArray.length],

      bgColor: bgColorArray[index % bgColorArray.length],

      title: val?.title,
      description: val?.description,
      metadata: formatDistanceToNow(new Date(val?.date), {
        addSuffix: true,
      }),
      author: val?.author,
    };
  });

  const allowedCategories = ["COMMUNICATION", "SOCIAL_SKILLS", "SELF_CARE"];

  const filteredGoals = Object.values(
    (currentGoals?.payload ?? [])
      .filter(
        (goal: any) =>
          allowedCategories.includes(goal.category) &&
          goal.category === goal.category.toUpperCase(),
      )
      .reduce((acc: any, goal: any) => {
        if (!acc[goal.category]) {
          acc[goal.category] = goal; // keep first occurrence
        }
        return acc;
      }, {}),
  );

  const formateGoalsData = currentGoals?.payload
    ?.slice(0, 3)
    ?.map((val: any) => {
      return {
        category:
          val?.goal_category === "COMMUNICATION"
            ? "Communication"
            : val?.goal_category === "SOCIAL_SKILLS"
              ? "Social skills"
              : "Self care",
        categoryColor:
          val?.goal_category === "COMMUNICATION"
            ? "bg-green-50 text-green-700 border border-green-300"
            : val?.goal_category === "SOCIAL_SKILLS"
              ? "bg-orange-100 text-orange-600 border border-orange-300"
              : "bg-blue-100 text-blue-600 border border-blue-300",
        goal: val?.goal_name,

        progress: val?.goal_trials,
        progressColor:
          val?.goal_category === "COMMUNICATION"
            ? "bg-green-700"
            : val?.goal_category === "SOCIAL_SKILLS"
              ? "bg-orange-600"
              : "bg-blue-600",
        targetDate: formatDate(new Date(val?.session_start_date), "MM/dd/yyyy"),
      };
    });

  useEffect(() => {
    if (getAllChildren?.payload?.length > 0 && !selectedChild) {
      setSelectedChild(getAllChildren.payload[0]?.id);
      setParentStats(ChildDetailData?.parentStats);
    }
  }, [getAllChildren, selectedChild]);
  return (
    <div className="space-y-4">
      <DashboardOverview
        getAllChildren={getAllChildren?.payload}
        childId={selectedChild}
        setChildId={setSelectedChild}
        ChildDetailData={childDetail?.payload}
      />
      <QuickStats parentStats={parentStats} />
      <GoalsAndSessions
        sessionsData={sessionsData}
        formateGoalsData={formateGoalsData}
      />
      <RecentUpdates updatedData={updatedData} />
    </div>
  );
};

export default ParentHome;
