import React from "react";
import { Play, CalendarDays, ClockIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components";
import { useNavigate } from "react-router-dom";
import { useGetTherapistSessionListQuery } from "@/services/therapistServices";
import { formatDate } from "date-fns";

type ScheduleItem = {
  id: number;
  name: string;
  time: string;
  duration: string;
  room: string;
  status: "Confirmed" | "Pending";
  color: string;
};

export default function TodaysSchedule() {
  const navigate = useNavigate();
  const { data: todayScheduleList } = useGetTherapistSessionListQuery({
    page: 1,
    limit: 5,
    search: "",
    status: "",
    date_filter: "today",
  });

  const newData = todayScheduleList?.payload?.records?.map(
    (val: any, index: number) => {
      const formattedTime = formatDate(val?.start_date, "hh:mm");
      const colors = [
        "bg-pink-100 text-pink-600",
        "bg-orange-100 text-orange-600",
        "bg-green-100 text-green-600",
        "bg-purple-100 text-purple-600",
        "bg-blue-100 text-blue-600",
      ];
      return {
        id: val?.id,
        name: val?.child?.kid_name,
        time: formattedTime,
        duration: Math.round(val?.duration),
        room: val?.location,
        status:
          val?.status === "ACCEPTED"
            ? "Confirmed"
            : val?.status === "COMPLETED"
              ? "Completed"
              : val?.status,
        color: colors[index % colors.length],
      };
    },
  );

  return (
    <div className="bg-white rounded-2xl shadow p-5 w-full  font-dm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-content-heading">
          Today&apos;s Schedule
        </h2>
        {newData?.length > 0 && (
          <Button
            className="bg-therapist-primary! text-white font-dm text-sm font-medium px-4 py-2 rounded-lg"
            leftIcon={CalendarDays}
            onClick={() => navigate("/therapist/schedule")}
          >
            View Calendar
          </Button>
        )}
      </div>

      {newData?.length > 0 ? (
        <div className="space-y-3">
          {newData?.map((item: any) => (
            <div
              key={item.id}
              className="border border-border-primary box_shadow_primary rounded-xl p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}
                >
                  <span className="text-sm font-semibold">
                    <ClockIcon width="16" height="16" />
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-content-heading truncate">
                    {item.name}
                  </p>
                  <p className="text-sm text-content-body">
                    {item.time} • {item.duration} {"minutes"}
                  </p>
                  <p className="text-sm text-content-body-light">{item.room}</p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${item?.status === "Completed" ? "bg-green-50 text-green-600 border border-green-300" : item?.status === "Confirmed" ? "bg-blue-50 text-blue-600 border border-blue-300" : ""} `}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[60vh]">
          <p className="font-medium text-lg text-gray-400">No schedule found</p>
        </div>
      )}
    </div>
  );
}
