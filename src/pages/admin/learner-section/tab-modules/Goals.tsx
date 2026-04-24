import { useGetTherapistLearnersGoalsQuery } from "@/services/therapistServices";
import { formatDate } from "date-fns";
import React, { useMemo } from "react";

interface Goal {
  id: number;
  category: string;
  status: "Active" | "Inactive";
  title: string;
  subtitle: string;
  progress: number; // 0–100
  targetDate: string;
  barColor: string; // tailwind color class
}

const goals: Goal[] = [
  {
    id: 1,
    category: "Communication",
    status: "Active",
    title: 'Answer "wh" questions with 80% accuracy',
    subtitle: "Receptive language",
    progress: 68,
    targetDate: "10/12/2025",
    barColor: "bg-purple-500",
  },
  {
    id: 2,
    category: "Behavior Reduction",
    status: "Active",
    title: 'Answer "wh" questions with 80% accuracy',
    subtitle: "Receptive language",
    progress: 98,
    targetDate: "10/12/2025",
    barColor: "bg-pink-500",
  },
];

export default function Goals({ data }: any) {
  const { data: LearnerGoals, refetch: learnerGoalsRefetch } =
    useGetTherapistLearnersGoalsQuery(
      {
        id: data?.id,
      },
      { skip: !data?.id },
    );

  const LearnerGoalsData = useMemo(
    () =>
      LearnerGoals?.payload?.records?.map((val: any, index: number) => {
        const barColors = ["#8E24AA", "#de43de"];
        return {
          category: val?.goal_category,
          status: val?.goal_status,
          title: val?.goal_name,
          progress: val?.goal_accuracy || 0,
          subtitle: val?.goal_description,
          target: val?.created_at,
          barColor: barColors[index % barColors.length],
        };
      }),
    [LearnerGoals],
  );
  return (
    <>
      {LearnerGoalsData?.length > 0 ? (
        <div className="space-y-4">
          {LearnerGoalsData?.map((val: any) => {
            return (
              <>
                <div className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-medium bg-gray-100 text-content-heading px-3 py-1 rounded-full">
                      {val?.category?.toLowerCase()}
                    </span>
                    {val?.status && (
                      <span
                        className={`text-xs font-semibold ${val?.status === "passed" ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100"}  px-3 py-1 rounded-full`}
                      >
                        {val?.status}
                      </span>
                    )}
                  </div>
                  <div className="mb-4">
                    <p className="text-base font-semibold text-content-heading mb-1">
                      {val?.title}
                    </p>
                    <p className="text-sm text-content-body-light">
                      {val?.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="h-2.5 rounded-full"
                          style={{
                            width: `${val?.progress}%`,
                            backgroundColor: val?.barColor,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-content-heading">
                        {val?.progress || 0}%
                      </p>
                      <p className="text-xs text-content-body-light">
                        Target: {formatDate(val?.target, "dd/MM/yyyy")}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[30vh]">
          <p className="text-md  text-gray-500">Goals not found</p>
        </div>
      )}
    </>
  );
}
