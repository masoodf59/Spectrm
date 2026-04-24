import { NotificationIcon } from "@/assets/svgIcons";
import {
  useGetAllNotificationsQuery,
  useReadAllNotificationsMutation,
  useReadSingleNotificationsMutation,
} from "@/services";
import { CircleX, Settings } from "lucide-react";
import { useState } from "react";
import { useToastContext } from "../toast";
import { useLocation, useNavigate } from "react-router-dom";

type Tab = "all" | "unread";

export default function Notifications({ setOpenNotification }: any) {
  const [tab, setTab] = useState<Tab>("all");
  const navigate = useNavigate();
  const toast = useToastContext();
  const { data, refetch } = useGetAllNotificationsQuery();
  const [readAllNotifications] = useReadAllNotificationsMutation();
  const [readSingleNotifications] = useReadSingleNotificationsMutation();

  const isParentRoute = location.pathname.startsWith("/parent");
  const isTherapistRoute = location.pathname.startsWith("/therapist");
  const unreadCount = data?.payload?.filter((n: any) => !n.read)?.length || 0;

  const filteredNotifications =
    tab === "unread"
      ? data?.payload?.filter((n: any) => !n.read)
      : data?.payload;

  const markAllAsRead = async () => {
    try {
      const getUnReadNotificationsId = data?.payload?.map(
        (val: any) => val?.id,
      );
      const payload = {
        notification_ids: getUnReadNotificationsId,
      };
      const res = await readAllNotifications({ data: payload }).unwrap();
      if (res?.success === true) {
        toast.success("Mark all as read notification successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const handleMarkSingleRead = async (id: any) => {
    try {
      const res = await readSingleNotifications({ id: id }).unwrap();
      if (res?.success === true) {
        toast.success("Notification read notification successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const renderGroup = (group: "Today" | "Yesterday") => {
    const groupItems = filteredNotifications?.filter(
      (n: any) => n.dateGroup === group,
    );
    if (!groupItems?.length) return null;

    return (
      <div className="mt-1">
        <div className="flex justify-between items-center  text-sm text-gray-500 my-2">
          <span className="text-xs font-bold">{group}</span>
          {group === "Today" && (
            <button
              onClick={markAllAsRead}
              className={` ${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-600" : "text-blue-600"} text-xs font-bold `}
            >
              Mark All As Read
            </button>
          )}
        </div>

        <div className="space-y-2">
          {groupItems.map((n: any) => (
            <div
              key={n.id}
              className={`relative ${!n.read ? "bg-blue-50" : ""}  border border-blue-200 rounded-lg p-3 hover:shadow`}
              onClick={() => handleMarkSingleRead(n?.id)}
            >
              {!n.read && (
                <span
                  className={`absolute right-2 top-4 h-2 w-2 rounded-full  ${isParentRoute ? "bg-parent-primary" : isTherapistRoute ? "bg-therapist-primary" : "bg-primary"}`}
                />
              )}

              <div className="font-semibold text-gray-900 text-sm ">
                {n.title}
              </div>
              <div className="text-xs text-[#626262] mt-1">{n.message}</div>
              <div className="text-xs text-[#626262] mt-1">{n.time}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-md">
      <div
        className={`${isParentRoute ? "bg-parent-primary" : isTherapistRoute ? "bg-therapist-primary" : "bg-primary"}   p-3 rounded-t-lg`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="font-semibold flex items-center gap-2 text-md text-white">
            <NotificationIcon className="w-5 h-5 cursor-pointer text-white" />{" "}
            Notifications
            {unreadCount === 0 && (
              <span
                className={` text-sm bg-white  ${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-600" : "text-blue-600"} px-2 py-0.5 rounded-md`}
              >
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex gap-2 text-gray-500">
            <button>
              <Settings className="text-white" size={20} />
            </button>
            <button onMouseDown={() => setOpenNotification(false)}>
              <CircleX className="text-white" size={20} />
            </button>
          </div>
        </div>

        <div
          className={`flex ${isParentRoute ? "bg-purple-300" : isTherapistRoute ? "bg-green-200" : "bg-blue-300"}  rounded-full p-1 mb-4`}
        >
          <button
            onClick={() => setTab("all")}
            className={`flex-1 text-sm py-1.5 rounded-full transition ${
              tab === "all"
                ? `bg-white ${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-600" : "text-blue-600"}    shadow`
                : "text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTab("unread")}
            className={`flex-1 text-sm py-1.5 rounded-full transition ${
              tab === "unread"
                ? `bg-white ${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-600" : "text-blue-600"}    shadow`
                : "text-white"
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {data?.payload?.length > 0 ? (
        <div className="p-3 h-[50vh] overflow-y-scroll scrollbar-hide">
          {renderGroup("Today")}
          {renderGroup("Yesterday")}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[35vh]">
          <p className="text-md text-gray-500">Notifications not found</p>
        </div>
      )}

      {data?.payload?.length > 0 && (
        <div className="py-4 border-t-2 border-gray-200 bg-[#F9FAFB] text-center rounded-b-lg">
          <button
            className={`${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-600" : "text-blue-600"} text-sm font-semibold`}
            onClick={() =>
              navigate(
                isParentRoute
                  ? "/parent/all-notifications"
                  : isTherapistRoute
                    ? "/therapist/all-notifications"
                    : "/admin/all-notifications",
              )
            }
          >
            View All Notifications
          </button>
        </div>
      )}
    </div>
  );
}
