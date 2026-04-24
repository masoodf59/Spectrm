import React, { useEffect, useMemo, useState } from "react";
import SelectChild from "./features/SelectChild";
import ProgressOverview from "./features/ProgressOverview";
import ProgressOverTime from "./features/ProgressOverTime";
import GoalsByCategory from "./features/GoalsByCategory";
import RecentAchievements from "./features/RecentAchievements";
import {
  useGetAllChildrenOfParentQuery,
  useGetChildProgressQuery,
  useGetGoalsByCategoryQuery,
  useGetParentChildDetailQuery,
  useGetParentDashboardStatsQuery,
  useGetReportProgressBySkillAreaDataQuery,
} from "@/services";
import { formatDate } from "date-fns";

const ParentProgress: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState("");
  const { data: childDetail } = useGetParentDashboardStatsQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const { data: childProgress } = useGetChildProgressQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );
  const { data: goalsByCategory } = useGetGoalsByCategoryQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );
  const { data: getAllChildren } = useGetAllChildrenOfParentQuery();
  const childData = getAllChildren?.payload;

  const childSessionFrequency = childProgress?.payload?.sessionFrequency?.map(
    (val: any, i: number) => {
      const Colors = [
        "#9820A7",
        "#8FD957",
        "#FF611D",
        "#FF1986",
        "#00A687",
        "#FFCC23",
      ];
      return {
        week: `Week ${i + 1}`,
        sessions: val?.count,
        color: Colors[i % Colors.length],
      };
    },
  );

  const { data: ProgressDataList } = useGetReportProgressBySkillAreaDataQuery(
    {
      id: selectedChild,
    },
    { skip: !selectedChild },
  );

  const progressData = useMemo(
    () =>
      ProgressDataList?.payload?.map((val: any) => {
        return {
          date: val?.date,
          communication: val?.communication,
          selfCare: val?.self_care,
          socialSkills: val?.social_skills,
        };
      }),
    [ProgressDataList],
  );

  const formattedGoals = useMemo(() => {
    const payload = goalsByCategory?.payload?.records ?? {};

    return Object.entries(payload)
      .filter(
        ([key, value]) => key === key.toUpperCase() && Array.isArray(value),
      )
      .flatMap(([key, goals]) =>
        goals.map((goal: any) => ({
          category: key
            .toLowerCase()
            .replace(/_/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase()),

          goalCount: goals.length,

          title: goal?.title,
          progress: goal?.progress,

          status: goal?.status
            ? goal.status.charAt(0) + goal.status.slice(1).toLowerCase()
            : "",

          targetDate: goal?.targetDate
            ? new Date(goal.targetDate).toLocaleDateString("en-US")
            : "",
        })),
      );
  }, [goalsByCategory?.payload]);

  useEffect(() => {
    if (childData?.length > 0) {
      setSelectedChild(childData[0]?.id);
    }
  }, [childData]);
  return (
    <div className="space-y-4">
      <SelectChild
        childData={childData}
        selectedChild={selectedChild}
        setSelectedChild={setSelectedChild}
      />
      <ProgressOverview childDetail={childDetail?.payload?.parentStats} />
      <ProgressOverTime
        childSessionFrequency={childSessionFrequency}
        progressData={progressData}
      />
      <GoalsByCategory formattedGoals={formattedGoals} />
      <RecentAchievements selectedChild={selectedChild} />
    </div>
  );
};

export default ParentProgress;
