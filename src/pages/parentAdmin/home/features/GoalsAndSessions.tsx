import React from "react";
import { Button } from "@/components";
import { Eye, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  useGetCurrentGoalsandProgressQuery,
  useGetParentUpCommingSessionsQuery,
} from "@/services";

interface Goal {
  category: string;
  categoryColor: string;
  goal: string;
  metric: string;
  progress: number;
  progressColor: string;
  targetDate: string;
}

interface Session {
  day: string;
  date: string;
  time: string;
  duration: string;
  therapist: string;
  room: string;
  status: "confirmed" | "cancelled";
}

const GoalsAndSessions = ({ sessionsData, formateGoalsData }: any) => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-white rounded-2xl border border-border-primary box_shadow_primary p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-content-heading">
            Current Goals & Progress
          </h2>
          {formateGoalsData?.length > 0 && (
            <Button
              variant="ghost"
              className="bg-parent-primary! text-white rounded-lg cursor-pointer! font-dm font-medium text-sm px-3 py-1.5"
              leftIcon={Eye}
              onClick={() => {
                navigate("/parent/progress");
              }}
            >
              View All
            </Button>
          )}
        </div>

        {formateGoalsData?.length > 0 ? (
          <div className="space-y-3">
            {formateGoalsData?.map((goal: any, index: number) => (
              <div
                key={index}
                className=" rounded-2xl p-4 border border-border-primary box_shadow_primary"
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${goal?.categoryColor}`}
                  >
                    {goal?.category}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-content-heading">
                  {goal?.goal}
                </h3>
                <div className="flex items-center text-sm justify-between gap-2 mb-2">
                  <span className="text-content-body">Progress</span>
                  <span className="text-sm text-content-heading">
                    {goal?.progress}%
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-full bg-border-primary rounded-full h-2">
                      <div
                        className={`${goal.progressColor} h-2 rounded-full transition-all`}
                        style={{ width: `${goal?.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-xs text-content-body-light">
                    Target: {goal?.targetDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center flex-col justify-center h-[60vh]">
            <p className="text-md text-gray-500">Goals not found</p>
          </div>
        )}
      </div>

      {/* Right Panel: Upcoming Sessions */}
      <div className="bg-white rounded-2xl border border-border-primary box_shadow_primary p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-content-heading">
            Upcoming Sessions
          </h2>
          {sessionsData?.length > 0 && (
            <Button
              variant="ghost"
              className="bg-parent-primary! text-white! rounded-lg font-dm cursor-pointer! font-medium text-sm px-3 py-1.5"
              leftIcon={Eye}
              onClick={() => {
                navigate("/parent/schedule");
              }}
            >
              View Calendar
            </Button>
          )}
        </div>
        {sessionsData?.length > 0 ? (
          <div className="space-y-3">
            {sessionsData?.map((session: any, index: number) => (
              <div key={index} className="bg-bg-light rounded-2xl p-4 ">
                <div className="flex items-start gap-3">
                  <div
                    className={`shrink-0 ${
                      session.status === "confirmed"
                        ? "text-green bg-icon-secondary rounded-md p-1"
                        : "text-red-600 bg-icon-quinary rounded-md p-1"
                    }`}
                  >
                    <Clock size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-base font-semibold text-content-heading">
                          {session.date}
                        </p>
                        <p className="text-sm text-content-body-light">
                          {session.time} • {session.duration} {"minutes"}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          session.status === "confirmed"
                            ? "bg-icon-secondary text-green border border-[#B0EEDE]"
                            : session?.status === "pending"
                              ? "bg-blue-50 text-blue-500 border border-blue-500"
                              : session?.status === "completed"
                                ? "bg-blue-50 text-blue-500 border border-blue-500"
                                : "bg-icon-quinary text-red-600 border border-orange-500"
                        }`}
                      >
                        {session.status === "confirmed"
                          ? "Confirmed"
                          : session.status === "pending"
                            ? "Pending"
                            : session?.status === "completed"
                              ? "Completed"
                              : "Cancelled"}
                      </span>
                    </div>
                    <p className="text-sm text-content-body-light">
                      with {session.therapist}
                    </p>
                    <p className="text-sm text-content-body-light">
                      {session.room}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center flex-col justify-center h-[60vh]">
            <p className="text-md text-gray-500">Sessions not found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalsAndSessions;
