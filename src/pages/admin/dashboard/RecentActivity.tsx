import React from "react";
import { XCircle, CircleCheck, Receipt, MessageSquareText } from "lucide-react";
import { TeacherIcon } from "@/assets/svgIcons";
import { useGetDashboardRecentActivitiesQuery } from "@/services";
import { formatDate } from "@/utils/dateUtils";

const icons = [
  {
    icon: <CircleCheck className="text-green-500 w-4  h-4" />,
  },
  {
    icon: <TeacherIcon className="text-[#00A4FF] w-5  h-5" />,
  },
  {
    icon: <MessageSquareText className="text-purple-700 w-5  h-5" />,
  },
  {
    icon: <Receipt className="text-green-700 w-5  h-5" />,
  },
  {
    icon: <XCircle className="text-red-500 w-5  h-5" />,
  },
];

const RecentActivity: React.FC = () => {
  const limit = 5;
  const page = 1;

  const { data, isLoading } = useGetDashboardRecentActivitiesQuery({
    limit: limit,
    page: page,
  });

  const formatText = (text: string) =>
    text
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/^\w/, (c) => c.toUpperCase());
  return (
    <div className="max-w-3xl mx-auto h-full p-6 bg-white rounded-xl shadow">
      <h2 className="text-[20px] font-semibold text-[#1F1F1F]">
        Recent Activity
      </h2>
      <p className="text-sm text-[#626262]">Live Updates</p>
      {isLoading ? (
        <>
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center mt-5 justify-between border border-gray-200 rounded-xl p-4 shadow-sm"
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
          ))}
        </>
      ) : (
        <>
          {data?.payload?.records
            ?.slice(0, 4)
            ?.map((activity: any, index: number) => {
              const allIcon = icons[index % icons?.length];
              const activityIcon = allIcon.icon;
              return (
                <>
                  <div key={activity?.action} className="mt-5">
                    <div className="flex space-x-3 py-2 px-2 bg-[#E8E8E833] rounded-lg">
                      <span
                        style={{ backgroundColor: "#E6FAF5" }}
                        className="w-7 h-7 rounded-md  flex items-center justify-center"
                      >
                        {activityIcon}
                      </span>
                      <div>
                        <p className="font-semibold text-md text-[#1F1F1F]">
                          {formatText(activity?.action)}
                        </p>
                        <p className="text-[#626262] text-sm ">
                          {activity?.details}
                        </p>
                        <p className="text-[#626262] text-sm">
                          {formatDate(activity?.created_at)}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              );
            })}
        </>
      )}
      {data?.payload?.records?.length === 0 && isLoading === false && (
        <div>
          <p className="text-md  text-gray-500 text-center h-[40vh]  flex justify-center flex-col">
            No recent activity
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
