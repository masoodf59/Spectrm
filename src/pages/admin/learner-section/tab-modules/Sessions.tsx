import React from "react";
import {
  Calendar,
  Clock,
  Download,
  Dot,
  CircleCheck,
  CircleAlert,
  CircleX,
} from "lucide-react";
import { DownloadIcon } from "@/assets/svgIcons";
import { formatDate } from "date-fns";
import { useGetTherapistSessionListQuery } from "@/services/therapistServices";

export default function Sessions({ data }: any) {
  const { data: therapistScheduleList, refetch: learnerScheduleList } =
    useGetTherapistSessionListQuery({
      page: 1,
      limit: 5,
      search: "",
      status: "",
      date_filter: "",
      learner_id: data?.id,
    });
  return (
    <>
      {therapistScheduleList?.payload?.records?.length > 0 ? (
        <div className="space-y-4">
          {therapistScheduleList?.payload?.records?.map((val: any) => {
            return (
              <>
                <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
                  {/* Session Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                        <Clock size={18} className="text-blue-500" />
                      </div>
                      <span className="font-semibold text-lg text-content-heading">
                        {formatDate(new Date(val?.start_date), "MMM dd, yyyy")}
                      </span>
                      <span className="text-sm text-content-body-light px-3 py-1 rounded-full border border-gray-300 bg-gray-50">
                        {val?.duration?.toFixed(0)} min
                      </span>
                    </div>
                  </div>

                  {/* Target Progress */}
                  <div className="mb-4">
                    <p className="font-semibold text-content-heading mb-3">
                      Target Progress:
                    </p>
                    <div>
                      {val?.sessionData?.sessionTasks?.map((val: any) => {
                        return (
                          <>
                            <div
                              className={`p-3 border flex items-center justify-between border-gray-200 ${val?.status === "COMPLETED" ? "bg-[#9820A71A]" : "bg-[#FFCC231A]"}  rounded-lg mt-3`}
                            >
                              <div className="flex items-center gap-2">
                                {val?.goal_status === "COMPLETED" ? (
                                  <CircleCheck
                                    size={18}
                                    className={`text-purple-600`}
                                  />
                                ) : (
                                  <CircleAlert
                                    size={18}
                                    className={`text-yellow-600`}
                                  />
                                )}
                                <p>{val?.goal_name}</p>
                              </div>
                              <div className="flex items-center gap-3">
                                <p className="text-sm text-gray-500">
                                  {val?.goal_correct}/{val?.goal_trials} trials
                                </p>
                                {val?.goal_status && (
                                  <p
                                    className={`px-2 pb-.5 border border-gray-300 w-fit text-sm rounded-full ${val?.goal_status === "COMPLETED" ? "bg-[#9820A71A] text-purple-900" : "bg-[#FFCC231A] text-yellow-700"}`}
                                  >
                                    {val?.goal_status?.toLowerCase()}
                                  </p>
                                )}
                              </div>
                            </div>
                          </>
                        );
                      })}
                    </div>
                  </div>

                  {/* Session Notes */}
                  <div className="mb-4">
                    <p className="font-semibold text-content-heading mb-2">
                      Session Notes:
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg text-sm text-content-body-light">
                      {val?.sessionData?.sessions_notes}
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[30vh]">
          <p className="text-md  text-gray-500">Sessions not found</p>
        </div>
      )}
    </>
  );
}
