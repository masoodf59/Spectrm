import React from "react";
import { cn } from "@/utils/cn";
import { useGetReportProgressBySkillAreaDataQuery } from "@/services";

interface SkillArea {
  id: number;
  name: string;
  activeGoals: number;
  completion: number;
  color: string;
  badgeColor: string;
}

const skillData: SkillArea[] = [
  {
    id: 1,
    name: "Communication",
    activeGoals: 24,
    completion: 82,
    color: "#10b981", // Green
    badgeColor: "bg-green-500",
  },
  {
    id: 2,
    name: "Social Skills",
    activeGoals: 18,
    completion: 48,
    color: "#ec4899", // Dark pink/magenta
    badgeColor: "bg-pink-600",
  },
  {
    id: 3,
    name: "Self-Care",
    activeGoals: 15,
    completion: 78,
    color: "#f97316", // Orange
    badgeColor: "bg-orange-500",
  },
  {
    id: 4,
    name: "Motor Skills",
    activeGoals: 16,
    completion: 62,
    color: "#f472b6", // Bright pink/magenta
    badgeColor: "bg-pink-400",
  },
];

const ProgressBySkillArea: React.FC = () => {
  const { data } = useGetReportProgressBySkillAreaDataQuery();

  const newData = data?.payload;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mt-5">
      {/* Header */}
      <div className="mb-6">
        <p className="font-semibold text-xl text-[#1F1F1F]">
          Progress by Skill Area
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Average progress across different skill categories
        </p>
      </div>

      {/* Skill Areas List */}
      <div className="space-y-4">
        {newData?.map((skill: any) => (
          <div key={skill.id} className="space-y-2">
            {/* Skill Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 sm:gap-4">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0",
                    skill.badgeColor
                  )}
                >
                  {skill.id}
                </div>
                <div>
                  <p className="text-sm sm:text-base font-medium text-gray-900">
                    {skill.name}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {skill.activeGoals} active goals
                  </p>
                </div>
              </div>
              <p className="text-md sm:text-base font-semibold text-gray-900">
                {skill.completion}% <br />{" "}
                <span className="text-sm text-gray-600 ">completion</span>
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${skill.completion}%`,
                  backgroundColor: skill.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBySkillArea;
