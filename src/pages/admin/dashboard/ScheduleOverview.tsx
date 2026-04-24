import { useGetAllSessionsQuery } from "@/services";
import { formattedTime } from "@/utils/helpers";
import { formatDate } from "date-fns";
// import { formatDate } from "@/utils/dateUtils";
import { formatInTimeZone } from "date-fns-tz";
import { Clock, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ScheduleOverview() {
  const navigate = useNavigate();
  const limit = 4;
  const page = 1;

  const { data, isLoading } = useGetAllSessionsQuery({
    limit,
    page,
    stats: "ADMIN_DASHBOARD",
  });

  return (
    <div className="bg-white shadow rounded-xl h-full pb-9 pt-6 px-6">
      {/* Header */}
      <div className="flex items-center flex-wrap gap-2 justify-between mb-4">
        {isLoading ? (
          <div className="space-y-2">
            <div className="h-5 w-48 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-64 bg-gray-200 rounded animate-pulse" />
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold">Schedule Overview</h2>
            <p className="text-sm text-gray-500">Today’s therapy sessions</p>
          </div>
        )}

        {isLoading ? (
          <div className="h-9 w-40 bg-gray-200 rounded-lg animate-pulse" />
        ) : (
          <button
            className="flex items-center gap-2 bg-[#00A4FF] text-white text-sm font-semibold p-4 h-[36px] rounded-lg transition"
            onClick={() => navigate("/admin/schedule")}
          >
            <Eye size={16} />
            View Full Schedule
          </button>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3">
        {isLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between border border-gray-200 rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-start gap-3 w-full">
                  <div className="w-6 h-6 bg-gray-200 rounded-md animate-pulse" />

                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-56 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>

                <div className="h-6 w-20 bg-gray-200 rounded-full animate-pulse" />
              </div>
            ))
          : data?.payload?.records?.map((item: any, idx: number) => (
              <div
                key={idx}
                className="flex items-start justify-between bg-white border border-[#B5B5B5] rounded-[8px] py-4 px-2.5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 flex items-center justify-center rounded-md bg-[#E9F5FE66]">
                    <Clock
                      size={16}
                      className={
                        item?.status === "confirmed"
                          ? "text-[#00A4FF]"
                          : "text-[#FFB020]"
                      }
                    />
                  </div>

                  <div>
                    <h4 className="text-md font-semibold text-[#1F1F1F]">
                      {item?.child?.kid_name}
                    </h4>

                    <p className="text-sm text-[#626262]">
                      {formattedTime({ isoTime: item?.start_time })} -{" "}
                      {formattedTime({ isoTime: item?.end_time })}
                    </p>

                    <p className="text-sm text-[#626262] mt-1">
                      {`${item?.therapist?.name} • Therapist • ${item?.location}`}
                    </p>
                  </div>
                </div>

                <div>
                  {item.status?.toLowerCase() === "completed" ? (
                    <span className="text-xs font-medium text-green-700 bg-[#E6FAF5] border border-[#B0EEDE] px-2 py-.5 rounded-full">
                      Completed
                    </span>
                  ) : item?.status?.toLowerCase() === "confirmed" ? (
                    <span className="text-xs font-medium text-[#00841D] bg-[#E6FAF5] border border-[#B0EEDE] px-3 py-.5 rounded-full">
                      Confirmed
                    </span>
                  ) : item?.status?.toLowerCase() === "rejected" ? (
                    <span className="text-xs font-medium text-red-700 bg-red-100 px-3 py-1 rounded-full">
                      Rejected
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#FFB020] bg-[#FFF7E9] border border-[#FFE7BA] px-2 py-.5 rounded-full">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            ))}
        {data?.payload?.records?.length === 0 && isLoading === false && (
          <div>
            <p className="text-md  text-gray-500 text-center h-[40vh]  flex justify-center flex-col">
              No session schedule
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
