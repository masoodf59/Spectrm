import React, { useState, useMemo } from "react";
import { Calendar, Clock, User, MapPin } from "lucide-react";

type FilterTab = "all" | "Confirmed" | "Cancelled" | "pending" | "completed";

interface Session {
  id: string;
  date: string;
  day: string;
  time: string;
  duration: string;
  therapist: string;
  location: string;
  status: "Confirmed" | "Cancelled" | "pending" | "completed";
  sessionType: "upcoming" | "past";
}

const ScheduleList = ({ scheduleDataList }: any) => {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  // Filter sessions based on active tab
  const filteredSessions = useMemo(() => {
    if (activeTab === "all") {
      return scheduleDataList ?? [];
    }

    return (
      scheduleDataList?.filter(
        (session: Session) => session.status === activeTab,
      ) ?? []
    );
  }, [activeTab, scheduleDataList]);

  // Get border color based on status
  const getBorderColor = (status: Session["status"]) => {
    switch (status) {
      case "Confirmed":
        return "border-l-green-500 border-green-500";
      case "pending":
        return "border-l-yellow-500 border-yellow-500";
      case "completed":
        return "border-l-blue-500 border-blue-500";
      case "Cancelled":
        return "border-l-red-600 border-red-500";
      default:
        return "border-l-gray-500 border-gray-500";
    }
  };

  // Get status badge style
  const getStatusBadgeStyle = (status: Session["status"]) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-50 text-green-500 border border-green-500";
      case "pending":
        return "bg-yellow-50 text-yellow-500 border border-yellow-500";
      case "completed":
        return "bg-blue-50 text-blue-500 border border-blue-500";
      case "Cancelled":
        return "bg-red-50 text-red-600 border border-red-500";
      default:
        return "bg-gray-50 text-gray-500 border border-gray-500";
    }
  };

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "Confirmed", label: "Confirmed" },
    { key: "Cancelled", label: "Cancelled" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="box_shadow_primary bg-white rounded-xl p-5 border border-border-primary">
      {/* Header with Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-lg font-semibold text-content-heading">Schedule</h2>
        <div className="flex gap-2 bg-[#ECECF0] p-2 rounded-md mb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 min-w-[100px] rounded-md text-sm font-medium transition ${
                activeTab === tab.key
                  ? "bg-white text-gray-900 shadow"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredSessions?.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
            <p className="text-md text-gray-500">No sessions found</p>
          </div>
        ) : (
          filteredSessions?.map((session: any) => (
            <div
              key={session.id}
              className={`bg-white rounded-xl p-3 border-l-4 ${getBorderColor(
                session.status,
              )} border border-gray-200 shadow-sm`}
            >
              <div className="space-y-1.5">
                {/* Date and Status Badges */}
                <div className="flex items-center  flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gray-500" />
                    <span className="text-sm font-semibold text-content-heading">
                      {session.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeStyle(
                        session.status,
                      )}`}
                    >
                      {session.status.charAt(0).toUpperCase() +
                        session.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-gray-500" />
                  <span className="text-sm font-semibold text-content-heading">
                    {session.time} ({session.duration})
                  </span>
                </div>

                {/* Participants */}
                <div className="flex items-center gap-2">
                  <User size={18} className="text-gray-500" />
                  <span className="text-sm  text-content-heading">
                    {session?.child_name} with {session.therapist}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-gray-500" />
                  <span className="text-sm text-content-heading">
                    {session.location}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ScheduleList;
